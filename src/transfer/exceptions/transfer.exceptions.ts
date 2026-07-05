import { HttpException, HttpStatus } from '@nestjs/common';

// ────────────────────────────────────────────────────────────────────────────
// Domain-specific exceptions for the Transfer service.
//
// Each exception maps to a distinct HTTP status code and carries a
// machine-readable `code` field so API consumers can programmatically
// handle errors without parsing human-readable messages.
// ────────────────────────────────────────────────────────────────────────────

export class InsufficientFundsException extends HttpException {
  constructor(accountId: string, available: string, requested: string) {
    super(
      {
        code: 'INSUFFICIENT_FUNDS',
        message: `Account ${accountId} has insufficient funds. Available: ${available}, Requested: ${requested}.`,
      },
      HttpStatus.UNPROCESSABLE_ENTITY,
    );
  }
}

export class AccountNotActiveException extends HttpException {
  constructor(accountId: string, status: string) {
    super(
      {
        code: 'ACCOUNT_NOT_ACTIVE',
        message: `Account ${accountId} is not active. Current status: ${status}.`,
      },
      HttpStatus.UNPROCESSABLE_ENTITY,
    );
  }
}

export class AccountNotFoundException extends HttpException {
  constructor(accountId: string) {
    super(
      {
        code: 'ACCOUNT_NOT_FOUND',
        message: `Account ${accountId} does not exist.`,
      },
      HttpStatus.NOT_FOUND,
    );
  }
}

export class SameAccountTransferException extends HttpException {
  constructor() {
    super(
      {
        code: 'SAME_ACCOUNT_TRANSFER',
        message: 'Sender and receiver accounts must be different.',
      },
      HttpStatus.BAD_REQUEST,
    );
  }
}

export class CurrencyMismatchException extends HttpException {
  constructor(senderCurrency: string, receiverCurrency: string) {
    super(
      {
        code: 'CURRENCY_MISMATCH',
        message: `Currency mismatch: sender account uses ${senderCurrency}, receiver uses ${receiverCurrency}. Cross-currency transfers are not supported.`,
      },
      HttpStatus.UNPROCESSABLE_ENTITY,
    );
  }
}

export class DuplicateTransferException extends HttpException {
  constructor(idempotencyKey: string) {
    super(
      {
        code: 'DUPLICATE_TRANSFER',
        message: `A transfer with idempotency key "${idempotencyKey}" has already been processed.`,
      },
      HttpStatus.CONFLICT,
    );
  }
}
