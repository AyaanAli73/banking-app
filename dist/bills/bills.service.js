"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const uuid_1 = require("uuid");
const prisma = new client_1.PrismaClient();
let BillsService = class BillsService {
    async getBillers() {
        return prisma.biller.findMany({
            where: { isActive: true },
        });
    }
    async payBill(data) {
        const biller = await prisma.biller.findUnique({ where: { id: data.billerId } });
        if (!biller || !biller.isActive)
            throw new common_1.NotFoundException('Biller not found or inactive');
        return prisma.$transaction(async (tx) => {
            const account = await tx.account.findUnique({
                where: { id: data.accountId },
            });
            if (!account)
                throw new common_1.NotFoundException('Account not found');
            if (Number(account.balance) < data.amount)
                throw new common_1.BadRequestException('Insufficient funds');
            const updatedAccount = await tx.account.update({
                where: { id: account.id },
                data: { balance: { decrement: data.amount } },
            });
            const billPayment = await tx.billPayment.create({
                data: {
                    billerId: data.billerId,
                    accountId: data.accountId,
                    amount: data.amount,
                    status: client_1.TransactionStatus.COMPLETED,
                }
            });
            await tx.transaction.create({
                data: {
                    accountId: account.id,
                    type: client_1.TransactionType.FEE,
                    status: client_1.TransactionStatus.COMPLETED,
                    amount: data.amount,
                    balanceAfter: updatedAccount.balance,
                    description: `Bill Payment to ${biller.name}`,
                    idempotencyKey: (0, uuid_1.v4)(),
                }
            });
            return billPayment;
        });
    }
};
exports.BillsService = BillsService;
exports.BillsService = BillsService = __decorate([
    (0, common_1.Injectable)()
], BillsService);
//# sourceMappingURL=bills.service.js.map