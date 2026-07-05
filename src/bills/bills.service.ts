import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaClient, TransactionStatus, TransactionType } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

@Injectable()
export class BillsService {
  async getBillers() {
    return prisma.biller.findMany({
      where: { isActive: true },
    });
  }

  async payBill(data: { accountId: string; billerId: string; amount: number }) {
    // Basic validations
    const biller = await prisma.biller.findUnique({ where: { id: data.billerId } });
    if (!biller || !biller.isActive) throw new NotFoundException('Biller not found or inactive');

    // Pay Bill Transaction Simulation
    // In reality this hooks into a payment gateway. Here we log it as an ACID transfer/fee simulation.
    return prisma.$transaction(async (tx) => {
      const account = await tx.account.findUnique({
        where: { id: data.accountId },
      });

      if (!account) throw new NotFoundException('Account not found');
      if (Number(account.balance) < data.amount) throw new BadRequestException('Insufficient funds');

      // Deduct from account
      const updatedAccount = await tx.account.update({
        where: { id: account.id },
        data: { balance: { decrement: data.amount } },
      });

      // Record Bill Payment
      const billPayment = await tx.billPayment.create({
        data: {
          billerId: data.billerId,
          accountId: data.accountId,
          amount: data.amount,
          status: TransactionStatus.COMPLETED,
        }
      });

      // Record Transaction
      await tx.transaction.create({
        data: {
          accountId: account.id,
          type: TransactionType.FEE, // OR a dedicated BILL_PAYMENT type if added to schema
          status: TransactionStatus.COMPLETED,
          amount: data.amount,
          balanceAfter: updatedAccount.balance,
          description: `Bill Payment to ${biller.name}`,
          idempotencyKey: uuidv4(),
        }
      });

      return billPayment;
    });
  }
}
