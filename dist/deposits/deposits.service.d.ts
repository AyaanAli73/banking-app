export declare class DepositsService {
    openFixedDeposit(data: {
        accountId: string;
        principalAmount: number;
        tenureMonths: number;
    }): Promise<{
        id: string;
        accountId: string;
        status: import(".prisma/client").$Enums.AccountStatus;
        createdAt: Date;
        interestRate: import("@prisma/client/runtime/library").Decimal;
        updatedAt: Date;
        principalAmount: import("@prisma/client/runtime/library").Decimal;
        maturityDate: Date;
    }>;
    getMyDeposits(accountId: string): Promise<{
        id: string;
        accountId: string;
        status: import(".prisma/client").$Enums.AccountStatus;
        createdAt: Date;
        interestRate: import("@prisma/client/runtime/library").Decimal;
        updatedAt: Date;
        principalAmount: import("@prisma/client/runtime/library").Decimal;
        maturityDate: Date;
    }[]>;
}
