import { BillsService } from './bills.service';
export declare class BillsController {
    private readonly billsService;
    constructor(billsService: BillsService);
    getBillers(): Promise<{
        status: string;
        data: {
            id: string;
            createdAt: Date;
            name: string;
            isActive: boolean;
            category: string;
        }[];
    }>;
    payBill(body: {
        accountId: string;
        billerId: string;
        amount: number;
    }): Promise<{
        status: string;
        data: {
            amount: import("@prisma/client/runtime/library").Decimal;
            id: string;
            accountId: string;
            status: import(".prisma/client").$Enums.TransactionStatus;
            paymentDate: Date;
            billerId: string;
        };
    }>;
}
