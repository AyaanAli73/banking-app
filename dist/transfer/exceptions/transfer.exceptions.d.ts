import { HttpException } from '@nestjs/common';
export declare class InsufficientFundsException extends HttpException {
    constructor(accountId: string, available: string, requested: string);
}
export declare class AccountNotActiveException extends HttpException {
    constructor(accountId: string, status: string);
}
export declare class AccountNotFoundException extends HttpException {
    constructor(accountId: string);
}
export declare class SameAccountTransferException extends HttpException {
    constructor();
}
export declare class CurrencyMismatchException extends HttpException {
    constructor(senderCurrency: string, receiverCurrency: string);
}
export declare class DuplicateTransferException extends HttpException {
    constructor(idempotencyKey: string);
}
