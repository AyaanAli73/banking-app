export declare class BillsService {
    getBillers(): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        isActive: boolean;
        category: string;
    }[]>;
    payBill(data: {
        accountId: string;
        billerId: string;
        amount: number;
    }): Promise<{
        amount: import("@prisma/client/runtime/library").Decimal;
        id: string;
        accountId: string;
        status: import(".prisma/client").$Enums.TransactionStatus;
        paymentDate: Date;
        billerId: string;
    }>;
}
