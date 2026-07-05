"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var TransferService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransferService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const transfer_exceptions_1 = require("./exceptions/transfer.exceptions");
let TransferService = TransferService_1 = class TransferService {
    prisma;
    logger = new common_1.Logger(TransferService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async executeTransfer(dto) {
        const { senderAccountId, receiverAccountId, amount, description } = dto;
        if (senderAccountId === receiverAccountId) {
            throw new transfer_exceptions_1.SameAccountTransferException();
        }
        const transferAmount = new client_1.Prisma.Decimal(amount);
        if (transferAmount.lte(0)) {
            throw new transfer_exceptions_1.InsufficientFundsException(senderAccountId, '—', amount.toString());
        }
        if (dto.idempotencyKey) {
            const existing = await this.prisma.transaction.findUnique({
                where: { idempotencyKey: dto.idempotencyKey },
                select: { id: true },
            });
            if (existing) {
                throw new transfer_exceptions_1.DuplicateTransferException(dto.idempotencyKey);
            }
        }
        const settledAt = new Date();
        return this.prisma.$transaction(async (tx) => {
            const [firstId, secondId] = senderAccountId < receiverAccountId
                ? [senderAccountId, receiverAccountId]
                : [receiverAccountId, senderAccountId];
            const lockedRows = await tx.$queryRaw `
          SELECT id, account_number, balance, status, currency, customer_id
          FROM accounts
          WHERE id IN (${client_1.Prisma.raw(`'${firstId}'::uuid, '${secondId}'::uuid`)})
          ORDER BY id ASC
          FOR UPDATE
        `;
            const senderRow = lockedRows.find((r) => r.id === senderAccountId);
            const receiverRow = lockedRows.find((r) => r.id === receiverAccountId);
            if (!senderRow)
                throw new transfer_exceptions_1.AccountNotFoundException(senderAccountId);
            if (!receiverRow)
                throw new transfer_exceptions_1.AccountNotFoundException(receiverAccountId);
            if (senderRow.status !== 'ACTIVE') {
                throw new transfer_exceptions_1.AccountNotActiveException(senderAccountId, senderRow.status);
            }
            if (receiverRow.status !== 'ACTIVE') {
                throw new transfer_exceptions_1.AccountNotActiveException(receiverAccountId, receiverRow.status);
            }
            if (senderRow.currency !== receiverRow.currency) {
                throw new transfer_exceptions_1.CurrencyMismatchException(senderRow.currency, receiverRow.currency);
            }
            const senderBalance = new client_1.Prisma.Decimal(senderRow.balance);
            if (senderBalance.lt(transferAmount)) {
                throw new transfer_exceptions_1.InsufficientFundsException(senderAccountId, senderBalance.toFixed(4), transferAmount.toFixed(4));
            }
            const receiverBalance = new client_1.Prisma.Decimal(receiverRow.balance);
            const newSenderBalance = senderBalance.minus(transferAmount);
            const newReceiverBalance = receiverBalance.plus(transferAmount);
            const debitTransaction = await tx.transaction.create({
                data: {
                    accountId: senderAccountId,
                    type: client_1.TransactionType.TRANSFER,
                    status: client_1.TransactionStatus.COMPLETED,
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
                    type: client_1.TransactionType.TRANSFER,
                    status: client_1.TransactionStatus.COMPLETED,
                    amount: transferAmount,
                    balanceAfter: newReceiverBalance,
                    currency: receiverRow.currency,
                    description: description ?? `Transfer from account ${senderRow.account_number}`,
                    counterpartyAccountId: senderAccountId,
                    transactedAt: settledAt,
                    settledAt,
                },
            });
            await tx.account.update({
                where: { id: senderAccountId },
                data: { balance: newSenderBalance },
            });
            await tx.account.update({
                where: { id: receiverAccountId },
                data: { balance: newReceiverBalance },
            });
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
            this.logger.log(`Transfer completed: ${senderRow.account_number} → ${receiverRow.account_number} | ` +
                `${senderRow.currency} ${transferAmount.toFixed(2)} | ` +
                `Debit TX: ${debitTransaction.id} | Credit TX: ${creditTransaction.id}`);
            return {
                debitTransactionId: debitTransaction.id,
                creditTransactionId: creditTransaction.id,
                amount: transferAmount.toFixed(4),
                currency: senderRow.currency,
                senderBalanceAfter: newSenderBalance.toFixed(4),
                receiverBalanceAfter: newReceiverBalance.toFixed(4),
                settledAt,
            };
        }, {
            isolationLevel: client_1.Prisma.TransactionIsolationLevel.Serializable,
            maxWait: 5_000,
            timeout: 10_000,
        });
    }
};
exports.TransferService = TransferService;
exports.TransferService = TransferService = TransferService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TransferService);
//# sourceMappingURL=transfer.service.js.map