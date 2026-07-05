"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CardsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
let CardsService = class CardsService {
    async issueCard(data) {
        const customer = await prisma.customer.findUnique({ where: { id: data.customerId } });
        if (!customer)
            throw new common_1.NotFoundException('Customer not found');
        if (data.accountId) {
            const account = await prisma.account.findUnique({ where: { id: data.accountId } });
            if (!account || account.customerId !== data.customerId) {
                throw new common_1.BadRequestException('Invalid account provided for this customer');
            }
        }
        const cardNumber = Math.floor(Math.random() * 9000000000000000 + 1000000000000000).toString();
        const cvv = Math.floor(Math.random() * 900 + 100).toString();
        const now = new Date();
        const expiryMonth = now.getMonth() + 1;
        const expiryYear = now.getFullYear() + 4;
        return prisma.card.create({
            data: {
                customerId: data.customerId,
                accountId: data.accountId,
                type: data.type,
                cardNumber,
                cvv,
                expiryMonth,
                expiryYear,
                dailyLimit: data.dailyLimit || 1000,
            },
        });
    }
    async getCustomerCards(customerId) {
        return prisma.card.findMany({
            where: { customerId },
            include: { account: true },
        });
    }
    async updateCardStatus(cardId, status) {
        return prisma.card.update({
            where: { id: cardId },
            data: { status },
        });
    }
};
exports.CardsService = CardsService;
exports.CardsService = CardsService = __decorate([
    (0, common_1.Injectable)()
], CardsService);
//# sourceMappingURL=cards.service.js.map