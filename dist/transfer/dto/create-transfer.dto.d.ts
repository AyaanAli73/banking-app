export declare class CreateTransferDto {
    senderAccountId: string;
    receiverAccountId: string;
    amount: number;
    description?: string;
    idempotencyKey?: string;
}
