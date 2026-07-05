import { CardType } from '@prisma/client';
export declare class IssueCardDto {
    customerId: string;
    accountId?: string;
    type: CardType;
    dailyLimit?: number;
}
