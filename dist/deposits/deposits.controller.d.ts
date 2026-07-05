import { DepositsService } from './deposits.service';
export declare class DepositsController {
    private readonly depositsService;
    constructor(depositsService: DepositsService);
    openDeposit(body: {
        accountId: string;
        principalAmount: number;
        tenureMonths: number;
    }): Promise<{
        status: string;
        data: {
            id: string;
            accountId: string;
            status: import(".prisma/client").$Enums.AccountStatus;
            createdAt: Date;
            interestRate: import("@prisma/client/runtime/library").Decimal;
            updatedAt: Date;
            principalAmount: import("@prisma/client/runtime/library").Decimal;
            maturityDate: Date;
        };
    }>;
    getMyDeposits(accountId: string): Promise<{
        status: string;
        data: {
            id: string;
            accountId: string;
            status: import(".prisma/client").$Enums.AccountStatus;
            createdAt: Date;
            interestRate: import("@prisma/client/runtime/library").Decimal;
            updatedAt: Date;
            principalAmount: import("@prisma/client/runtime/library").Decimal;
            maturityDate: Date;
        }[];
    }>;
}
