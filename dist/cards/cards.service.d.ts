import { CardStatus } from '@prisma/client';
export declare class CardsService {
    issueCard(data: {
        customerId: string;
        accountId?: string;
        type: any;
        dailyLimit?: number;
    }): Promise<{
        id: string;
        accountId: string | null;
        type: import(".prisma/client").$Enums.CardType;
        status: import(".prisma/client").$Enums.CardStatus;
        createdAt: Date;
        customerId: string;
        updatedAt: Date;
        cardNumber: string;
        cvv: string;
        expiryMonth: number;
        expiryYear: number;
        dailyLimit: import("@prisma/client/runtime/library").Decimal;
        issuedAt: Date;
    }>;
    getCustomerCards(customerId: string): Promise<({
        account: {
            id: string;
            type: import(".prisma/client").$Enums.AccountType;
            status: import(".prisma/client").$Enums.AccountStatus;
            currency: string;
            createdAt: Date;
            accountNumber: string;
            customerId: string;
            branchId: string;
            balance: import("@prisma/client/runtime/library").Decimal;
            interestRate: import("@prisma/client/runtime/library").Decimal;
            openedAt: Date;
            closedAt: Date | null;
            updatedAt: Date;
        } | null;
    } & {
        id: string;
        accountId: string | null;
        type: import(".prisma/client").$Enums.CardType;
        status: import(".prisma/client").$Enums.CardStatus;
        createdAt: Date;
        customerId: string;
        updatedAt: Date;
        cardNumber: string;
        cvv: string;
        expiryMonth: number;
        expiryYear: number;
        dailyLimit: import("@prisma/client/runtime/library").Decimal;
        issuedAt: Date;
    })[]>;
    updateCardStatus(cardId: string, status: CardStatus): Promise<{
        id: string;
        accountId: string | null;
        type: import(".prisma/client").$Enums.CardType;
        status: import(".prisma/client").$Enums.CardStatus;
        createdAt: Date;
        customerId: string;
        updatedAt: Date;
        cardNumber: string;
        cvv: string;
        expiryMonth: number;
        expiryYear: number;
        dailyLimit: import("@prisma/client/runtime/library").Decimal;
        issuedAt: Date;
    }>;
}
