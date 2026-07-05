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
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatementsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let StatementsService = class StatementsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAccountStatement(userId, userRole, dto) {
        const account = await this.prisma.account.findUnique({
            where: { id: dto.accountId },
            include: { customer: true },
        });
        if (!account) {
            throw new common_1.NotFoundException('Account not found.');
        }
        if (userRole === 'CUSTOMER' && account.customer.userId !== userId) {
            throw new common_1.ForbiddenException('You do not have permission to view statements for this account.');
        }
        const dateFilter = {};
        if (dto.startDate) {
            dateFilter.gte = new Date(dto.startDate);
        }
        if (dto.endDate) {
            const end = new Date(dto.endDate);
            end.setUTCHours(23, 59, 59, 999);
            dateFilter.lte = end;
        }
        const transactions = await this.prisma.transaction.findMany({
            where: {
                accountId: dto.accountId,
                ...(Object.keys(dateFilter).length > 0 && { transactedAt: dateFilter }),
            },
            orderBy: { transactedAt: 'asc' },
            include: {
                referenceTransaction: {
                    select: { id: true, type: true },
                }
            }
        });
        const formattedData = {
            accountDetails: {
                accountNumber: account.accountNumber,
                accountType: account.type,
                currency: account.currency,
                currentBalance: account.balance.toFixed(2),
                customerName: `${account.customer.firstName} ${account.customer.lastName}`,
            },
            statementPeriod: {
                from: dto.startDate || 'Account Opening',
                to: dto.endDate || new Date().toISOString().split('T')[0],
            },
            transactions: transactions.map((tx) => ({
                transactionId: tx.id,
                date: tx.transactedAt.toISOString(),
                type: tx.type,
                description: tx.description || '',
                amount: tx.type === 'DEPOSIT' || tx.type === 'TRANSFER' || tx.type === 'LOAN_CREDIT'
                    ? tx.amount.toFixed(2)
                    : `-${tx.amount.toFixed(2)}`,
                balanceAfter: tx.balanceAfter ? tx.balanceAfter.toFixed(2) : 'PENDING',
                status: tx.status,
                counterparty: tx.counterpartyAccountId || 'N/A',
            })),
            summary: {
                totalCredits: transactions
                    .filter(t => ['DEPOSIT', 'LOAN_CREDIT'].includes(t.type) || (t.type === 'TRANSFER' && t.counterpartyAccountId !== t.accountId))
                    .reduce((acc, t) => acc + Number(t.amount), 0).toFixed(2),
                totalDebits: transactions
                    .filter(t => ['WITHDRAWAL', 'EMI_DEBIT', 'FEE'].includes(t.type))
                    .reduce((acc, t) => acc + Number(t.amount), 0).toFixed(2),
                transactionCount: transactions.length,
            }
        };
        return formattedData;
    }
};
exports.StatementsService = StatementsService;
exports.StatementsService = StatementsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], StatementsService);
//# sourceMappingURL=statements.service.js.map