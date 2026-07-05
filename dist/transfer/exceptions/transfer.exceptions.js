"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DuplicateTransferException = exports.CurrencyMismatchException = exports.SameAccountTransferException = exports.AccountNotFoundException = exports.AccountNotActiveException = exports.InsufficientFundsException = void 0;
const common_1 = require("@nestjs/common");
class InsufficientFundsException extends common_1.HttpException {
    constructor(accountId, available, requested) {
        super({
            code: 'INSUFFICIENT_FUNDS',
            message: `Account ${accountId} has insufficient funds. Available: ${available}, Requested: ${requested}.`,
        }, common_1.HttpStatus.UNPROCESSABLE_ENTITY);
    }
}
exports.InsufficientFundsException = InsufficientFundsException;
class AccountNotActiveException extends common_1.HttpException {
    constructor(accountId, status) {
        super({
            code: 'ACCOUNT_NOT_ACTIVE',
            message: `Account ${accountId} is not active. Current status: ${status}.`,
        }, common_1.HttpStatus.UNPROCESSABLE_ENTITY);
    }
}
exports.AccountNotActiveException = AccountNotActiveException;
class AccountNotFoundException extends common_1.HttpException {
    constructor(accountId) {
        super({
            code: 'ACCOUNT_NOT_FOUND',
            message: `Account ${accountId} does not exist.`,
        }, common_1.HttpStatus.NOT_FOUND);
    }
}
exports.AccountNotFoundException = AccountNotFoundException;
class SameAccountTransferException extends common_1.HttpException {
    constructor() {
        super({
            code: 'SAME_ACCOUNT_TRANSFER',
            message: 'Sender and receiver accounts must be different.',
        }, common_1.HttpStatus.BAD_REQUEST);
    }
}
exports.SameAccountTransferException = SameAccountTransferException;
class CurrencyMismatchException extends common_1.HttpException {
    constructor(senderCurrency, receiverCurrency) {
        super({
            code: 'CURRENCY_MISMATCH',
            message: `Currency mismatch: sender account uses ${senderCurrency}, receiver uses ${receiverCurrency}. Cross-currency transfers are not supported.`,
        }, common_1.HttpStatus.UNPROCESSABLE_ENTITY);
    }
}
exports.CurrencyMismatchException = CurrencyMismatchException;
class DuplicateTransferException extends common_1.HttpException {
    constructor(idempotencyKey) {
        super({
            code: 'DUPLICATE_TRANSFER',
            message: `A transfer with idempotency key "${idempotencyKey}" has already been processed.`,
        }, common_1.HttpStatus.CONFLICT);
    }
}
exports.DuplicateTransferException = DuplicateTransferException;
//# sourceMappingURL=transfer.exceptions.js.map