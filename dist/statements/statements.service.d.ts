import { PrismaService } from '../prisma/prisma.service';
import { GetStatementsDto } from './dto/get-statements.dto';
export declare class StatementsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getAccountStatement(userId: string, userRole: string, dto: GetStatementsDto): Promise<{
        accountDetails: {
            accountNumber: string;
            accountType: import(".prisma/client").$Enums.AccountType;
            currency: string;
            currentBalance: string;
            customerName: string;
        };
        statementPeriod: {
            from: string;
            to: string;
        };
        transactions: {
            transactionId: string;
            date: string;
            type: import(".prisma/client").$Enums.TransactionType;
            description: string;
            amount: any;
            balanceAfter: any;
            status: import(".prisma/client").$Enums.TransactionStatus;
            counterparty: string;
        }[];
        summary: {
            totalCredits: string;
            totalDebits: string;
            transactionCount: number;
        };
    }>;
}
