import { Injectable, Logger } from '@nestjs/common';
import { Prisma, TransactionStatus, TransactionType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransferDto } from './dto/create-transfer.dto';
import {
  AccountNotActiveException,
  AccountNotFoundException,
  CurrencyMismatchException,
  DuplicateTransferException,
  InsufficientFundsException,
  SameAccountTransferException,
} from './exceptions/transfer.exceptions';

// ────────────────────────────────────────────────────────────────────────────
// Type returned to the controller on a successful transfer.
// ────────────────────────────────────────────────────────────────────────────

export interface TransferResult {
  /** UUID of the debit transaction (sender side). */
  debitTransactionId: string;
  /** UUID of the credit transaction (receiver side). */
  creditTransactionId: string;
  /** Amount transferred. */
  amount: string;
  /** Currency of the transfer. */
  currency: string;
  /** Sender's balance after the transfer. */
  senderBalanceAfter: string;
  /** Receiver's balance after the transfer. */
  receiverBalanceAfter: string;
  /** ISO-8601 timestamp of settlement. */
  settledAt: Date;
}

// ────────────────────────────────────────────────────────────────────────────
// Raw row shape returned by the pessimistic-lock query.
// Prisma's $queryRaw returns unknown[], so we cast through this interface.
// ────────────────────────────────────────────────────────────────────────────

interface LockedAccountRow {
  id: string;
  account_number: string;
  balance: Prisma.Decimal;
  status: string;
  currency: string;
  customer_id: string;
}

/**
 * ## TransferService
 *
 * Processes internal fund transfers between two bank accounts using a
 * **double-entry accounting** pattern wrapped in a Prisma **interactive
 * transaction** with **Serializable isolation** and **pessimistic row
 * locking** (`SELECT … FOR UPDATE`).
 *
 * ### ACID Guarantees
 *
 * | Property      | Mechanism                                                 |
 * |---------------|-----------------------------------------------------------|
 * | Atomicity     | Prisma `$transaction` — all-or-nothing commit/rollback.   |
 * | Consistency   | Business-rule validation inside the txn boundary.         |
 * | Isolation     | `Serializable` isolation + `FOR UPDATE` row locks.        |
 * | Durability    | PostgreSQL WAL — committed data survives crashes.         |
 *
 * ### Race-Condition Prevention
 *
 * Two concurrent transfers from the same account could both read the same
 * balance and both succeed, causing an overdraft. We prevent this with:
 *
 * 1. **Pessimistic locking** — `SELECT … FOR UPDATE` acquires an exclusive
 *    row-level lock on both accounts *before* reading balances. A second
 *    concurrent transaction blocks until the first commits or rolls back.
 *
 * 2. **Deterministic lock ordering** — accounts are always locked in UUID
 *    ascending order to prevent **deadlocks** (two transactions locking
 *    accounts A→B and B→A simultaneously).
 *
 * 3. **Serializable isolation** — belt-and-suspenders defence against any
 *    phantom reads that might slip through.
 */
@Injectable()
export class TransferService {
  private readonly logger = new Logger(TransferService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Execute an internal fund transfer between two accounts.
   *
   * @param dto - Validated transfer payload from the controller.
   * @returns   A `TransferResult` with both transaction IDs and final balances.
   * @throws    Domain-specific exceptions for every known failure mode.
   */
  async executeTransfer(dto: CreateTransferDto): Promise<TransferResult> {
    const { senderAccountId, receiverAccountId, amount, description } = dto;

    // ── Pre-transaction validations (cheap, no DB locks held) ──

    if (senderAccountId === receiverAccountId) {
      throw new SameAccountTransferException();
    }

    const transferAmount = new Prisma.Decimal(amount);

    if (transferAmount.lte(0)) {
      // Should never happen after DTO validation, but defence-in-depth.
      throw new InsufficientFundsException(senderAccountId, '—', amount.toString());
    }

    // ── Check idempotency before entering the heavy transaction ──

    if (dto.idempotencyKey) {
      const existing = await this.prisma.transaction.findUnique({
        where: { idempotencyKey: dto.idempotencyKey },
        select: { id: true },
      });

      if (existing) {
        throw new DuplicateTransferException(dto.idempotencyKey);
      }
    }

    // ── Begin the atomic transaction ──

    const settledAt = new Date();

    return this.prisma.$transaction(
      async (tx) => {
        // ────────────────────────────────────────────────────────────
        // STEP 1 — Pessimistic lock: acquire exclusive row locks on
        //          both accounts in deterministic (UUID-ascending)
        //          order to prevent deadlocks.
        // ────────────────────────────────────────────────────────────

        const [firstId, secondId] =
          senderAccountId < receiverAccountId
            ? [senderAccountId, receiverAccountId]
            : [receiverAccountId, senderAccountId];

        const lockedRows = await tx.$queryRaw<LockedAccountRow[]>`
          SELECT id, account_number, balance, status, currency, customer_id
          FROM accounts
          WHERE id IN (${Prisma.raw(`'${firstId}'::uuid, '${secondId}'::uuid`)})
          ORDER BY id ASC
          FOR UPDATE
        `;

        // ────────────────────────────────────────────────────────────
        // STEP 2 — Resolve locked rows back to sender / receiver.
        // ────────────────────────────────────────────────────────────

        const senderRow = lockedRows.find((r) => r.id === senderAccountId);
        const receiverRow = lockedRows.find((r) => r.id === receiverAccountId);

        if (!senderRow) throw new AccountNotFoundException(senderAccountId);
        if (!receiverRow) throw new AccountNotFoundException(receiverAccountId);

        // ────────────────────────────────────────────────────────────
        // STEP 3 — Business-rule validation (inside the lock).
        // ────────────────────────────────────────────────────────────

        if (senderRow.status !== 'ACTIVE') {
          throw new AccountNotActiveException(senderAccountId, senderRow.status);
        }

        if (receiverRow.status !== 'ACTIVE') {
          throw new AccountNotActiveException(receiverAccountId, receiverRow.status);
        }

        if (senderRow.currency !== receiverRow.currency) {
          throw new CurrencyMismatchException(senderRow.currency, receiverRow.currency);
        }

        const senderBalance = new Prisma.Decimal(senderRow.balance);

        if (senderBalance.lt(transferAmount)) {
          throw new InsufficientFundsException(
            senderAccountId,
            senderBalance.toFixed(4),
            transferAmount.toFixed(4),
          );
        }

        // ────────────────────────────────────────────────────────────
        // STEP 4 — Compute new balances.
        // ────────────────────────────────────────────────────────────

        const receiverBalance = new Prisma.Decimal(receiverRow.balance);
        const newSenderBalance = senderBalance.minus(transferAmount);
        const newReceiverBalance = receiverBalance.plus(transferAmount);

        // ────────────────────────────────────────────────────────────
        // STEP 5 — Double-entry ledger: create paired transactions.
        //
        //   Debit  → sender's account   (TRANSFER out)
        //   Credit → receiver's account  (TRANSFER in)
        //
        // Both entries reference each other via counterpartyAccountId
        // for full traceability.
        // ────────────────────────────────────────────────────────────

        const debitTransaction = await tx.transaction.create({
          data: {
            accountId: senderAccountId,
            type: TransactionType.TRANSFER,
            status: TransactionStatus.COMPLETED,
            amount: transferAmount,
            balanceAfter: newSenderBalance,
            currency: senderRow.currency,
            description: description ?? `Transfer to account ${receiverRow.account_number}`,
            counterpartyAccountId: receiverAccountId,
            idempotencyKey: dto.idempotencyKey ?? undefined,
            transactedAt: settledAt,
            settledAt,
          },
        });

        const creditTransaction = await tx.transaction.create({
          data: {
            accountId: receiverAccountId,
            type: TransactionType.TRANSFER,
            status: TransactionStatus.COMPLETED,
            amount: transferAmount,
            balanceAfter: newReceiverBalance,
            currency: receiverRow.currency,
            description: description ?? `Transfer from account ${senderRow.account_number}`,
            counterpartyAccountId: senderAccountId,
            // Idempotency key only on the debit leg to avoid unique-constraint
            // collision; the debit leg is the canonical "initiating" entry.
            transactedAt: settledAt,
            settledAt,
          },
        });

        // ────────────────────────────────────────────────────────────
        // STEP 6 — Update account balances atomically.
        //
        // We use direct SET (not increment/decrement) because we
        // computed the exact new balance from the locked snapshot.
        // This avoids any drift if Prisma's increment were to read
        // a stale value (belt-and-suspenders with FOR UPDATE).
        // ────────────────────────────────────────────────────────────

        await tx.account.update({
          where: { id: senderAccountId },
          data: { balance: newSenderBalance },
        });

        await tx.account.update({
          where: { id: receiverAccountId },
          data: { balance: newReceiverBalance },
        });

        // ────────────────────────────────────────────────────────────
        // STEP 7 — Audit trail.
        // ────────────────────────────────────────────────────────────

        await tx.auditLog.create({
          data: {
            action: 'TRANSFER',
            entityType: 'transactions',
            entityId: debitTransaction.id,
            newValue: {
              debitTransactionId: debitTransaction.id,
              creditTransactionId: creditTransaction.id,
              senderAccountId,
              receiverAccountId,
              amount: transferAmount.toFixed(4),
              currency: senderRow.currency,
              senderBalanceBefore: senderBalance.toFixed(4),
              senderBalanceAfter: newSenderBalance.toFixed(4),
              receiverBalanceBefore: receiverBalance.toFixed(4),
              receiverBalanceAfter: newReceiverBalance.toFixed(4),
            },
            description: `Internal transfer of ${senderRow.currency} ${transferAmount.toFixed(2)} from ${senderRow.account_number} to ${receiverRow.account_number}`,
          },
        });

        this.logger.log(
          `Transfer completed: ${senderRow.account_number} → ${receiverRow.account_number} | ` +
            `${senderRow.currency} ${transferAmount.toFixed(2)} | ` +
            `Debit TX: ${debitTransaction.id} | Credit TX: ${creditTransaction.id}`,
        );

        return {
          debitTransactionId: debitTransaction.id,
          creditTransactionId: creditTransaction.id,
          amount: transferAmount.toFixed(4),
          currency: senderRow.currency,
          senderBalanceAfter: newSenderBalance.toFixed(4),
          receiverBalanceAfter: newReceiverBalance.toFixed(4),
          settledAt,
        };
      },
      {
        // ── Transaction options ──
        // Serializable: strongest isolation; prevents phantom reads.
        // maxWait:      max time to wait to acquire a connection from the pool.
        // timeout:      max execution time for the entire transaction body.
        isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
        maxWait: 5_000,
        timeout: 10_000,
      },
    );
  }
}
