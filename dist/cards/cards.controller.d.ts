import { CardsService } from './cards.service';
import { IssueCardDto } from './dto/issue-card.dto';
import { CardStatus } from '@prisma/client';
export declare class CardsController {
    private readonly cardsService;
    constructor(cardsService: CardsService);
    issueCard(issueCardDto: IssueCardDto): Promise<{
        status: string;
        data: {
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
        };
    }>;
    getMyCards(req: any): Promise<{
        status: string;
        data: ({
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
        })[];
    }>;
    updateStatus(id: string, status: CardStatus): Promise<{
        status: string;
        data: {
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
        };
    }>;
}
