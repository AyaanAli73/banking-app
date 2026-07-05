"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
let RiskService = class RiskService {
    async evaluateCustomerRisk(customerId) {
        const customer = await prisma.customer.findUnique({
            where: { id: customerId },
            include: { accounts: true },
        });
        if (!customer)
            throw new common_1.NotFoundException('Customer not found');
        const accountIds = customer.accounts.map(a => a.id);
        const recentTransactions = await prisma.transaction.findMany({
            where: {
                accountId: { in: accountIds },
                transactedAt: { gte: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) }
            }
        });
        let scoreModifier = 0;
        let depositVolume = 0;
        for (const tx of recentTransactions) {
            if (tx.type === 'DEPOSIT' || (tx.type === 'TRANSFER' && Number(tx.amount) > 0)) {
                depositVolume += Number(tx.amount);
            }
            if (tx.status === 'FAILED') {
                scoreModifier -= 15;
            }
        }
        if (depositVolume > 10000)
            scoreModifier += 50;
        else if (depositVolume > 5000)
            scoreModifier += 20;
        const newScore = Math.max(300, Math.min(850, 600 + scoreModifier));
        let overdraftLimit = 0;
        if (newScore > 750)
            overdraftLimit = 5000;
        else if (newScore > 650)
            overdraftLimit = 1000;
        else if (newScore > 600)
            overdraftLimit = 250;
        return prisma.customer.update({
            where: { id: customerId },
            data: {
                creditScore: newScore,
                overdraftLimit: overdraftLimit,
            }
        });
    }
    async getSystemRiskAlerts() {
        return prisma.customer.findMany({
            where: { creditScore: { lt: 500, gt: 0 } },
            select: { id: true, firstName: true, lastName: true, creditScore: true, overdraftLimit: true }
        });
    }
};
exports.RiskService = RiskService;
exports.RiskService = RiskService = __decorate([
    (0, common_1.Injectable)()
], RiskService);
//# sourceMappingURL=risk.service.js.map