import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GetStatementsDto } from './dto/get-statements.dto';

@Injectable()
export class StatementsService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Retrieves formatted transactions for statement generation.
   * Ensures the user owns the account or is a high-level employee.
   */
  async getAccountStatement(userId: string, userRole: string, dto: GetStatementsDto) {
    const account = await this.prisma.account.findUnique({
      where: { id: dto.accountId },
      include: { customer: true },
    });

    if (!account) {
      throw new NotFoundException('Account not found.');
    }

    // Role-based access control: only the account owner or admins/managers can view statements
    if (userRole === 'CUSTOMER' && account.customer.userId !== userId) {
      throw new ForbiddenException('You do not have permission to view statements for this account.');
    }

    // Build the date filter conditionally
    const dateFilter: any = {};
    if (dto.startDate) {
      dateFilter.gte = new Date(dto.startDate);
    }
    if (dto.endDate) {
      // Set end date to the end of the day
      const end = new Date(dto.endDate);
      end.setUTCHours(23, 59, 59, 999);
      dateFilter.lte = end;
    }

    // Fetch transactions
    const transactions = await this.prisma.transaction.findMany({
      where: {
        accountId: dto.accountId,
        ...(Object.keys(dateFilter).length > 0 && { transactedAt: dateFilter }),
      },
      orderBy: { transactedAt: 'asc' }, // Chronological order is standard for statements
      include: {
        referenceTransaction: {
          select: { id: true, type: true },
        }
      }
    });

    // Format the data neatly for PDF/CSV consumption
    const formattedData = {
      accountDetails: {
        accountNumber: account.accountNumber,
        accountType: account.type,
        currency: account.currency,
        currentBalance: account.balance.toFixed(2),
        customerName: `${account.customer.firstName} ${account.customer.lastName}`,
      },
      statementPeriod: {
        from: dto.startDate || 'Account Opening',
        to: dto.endDate || new Date().toISOString().split('T')[0],
      },
      transactions: transactions.map((tx) => ({
        transactionId: tx.id,
        date: tx.transactedAt.toISOString(),
        type: tx.type,
        description: tx.description || '',
        // Format amount: Deposits are positive, Withdrawals/Debits are negative mathematically for the statement
        amount: tx.type === 'DEPOSIT' || tx.type === 'TRANSFER' || tx.type === 'LOAN_CREDIT' 
                ? (tx.amount as any).toFixed(2) 
                : `-${(tx.amount as any).toFixed(2)}`,
        balanceAfter: tx.balanceAfter ? (tx.balanceAfter as any).toFixed(2) : 'PENDING',
        status: tx.status,
        counterparty: tx.counterpartyAccountId || 'N/A',
      })),
      summary: {
        totalCredits: transactions
          .filter(t => ['DEPOSIT', 'LOAN_CREDIT'].includes(t.type) || (t.type === 'TRANSFER' && t.counterpartyAccountId !== t.accountId)) // Naive check, assumes 'amount' reflects correctly. In double-entry, a TRANSFER credit is positive.
          .reduce((acc, t) => acc + Number(t.amount), 0).toFixed(2),
        totalDebits: transactions
          .filter(t => ['WITHDRAWAL', 'EMI_DEBIT', 'FEE'].includes(t.type))
          .reduce((acc, t) => acc + Number(t.amount), 0).toFixed(2),
        transactionCount: transactions.length,
      }
    };

    return formattedData;
  }
}
