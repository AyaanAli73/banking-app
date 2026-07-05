"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DepositsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
let DepositsService = class DepositsService {
    async openFixedDeposit(data) {
        const interestRate = 7.5;
        const maturityDate = new Date();
        maturityDate.setMonth(maturityDate.getMonth() + data.tenureMonths);
        const interestEarned = data.principalAmount * (interestRate / 100) * (data.tenureMonths / 12);
        return prisma.fixedDeposit.create({
            data: {
                accountId: data.accountId,
                principalAmount: data.principalAmount,
                interestRate: interestRate,
                maturityDate: maturityDate,
                status: client_1.AccountStatus.ACTIVE,
            },
        });
    }
    async getMyDeposits(accountId) {
        return prisma.fixedDeposit.findMany({
            where: { accountId },
        });
    }
};
exports.DepositsService = DepositsService;
exports.DepositsService = DepositsService = __decorate([
    (0, common_1.Injectable)()
], DepositsService);
//# sourceMappingURL=deposits.service.js.map