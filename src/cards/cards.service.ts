import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaClient, CardStatus } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class CardsService {
  
  async issueCard(data: { customerId: string; accountId?: string; type: any; dailyLimit?: number }) {
    // Basic validation
    const customer = await prisma.customer.findUnique({ where: { id: data.customerId } });
    if (!customer) throw new NotFoundException('Customer not found');

    if (data.accountId) {
      const account = await prisma.account.findUnique({ where: { id: data.accountId } });
      if (!account || account.customerId !== data.customerId) {
        throw new BadRequestException('Invalid account provided for this customer');
      }
    }

    // Generate Mock Card Details
    const cardNumber = Math.floor(Math.random() * 9000000000000000 + 1000000000000000).toString();
    const cvv = Math.floor(Math.random() * 900 + 100).toString(); // 3 digit
    const now = new Date();
    const expiryMonth = now.getMonth() + 1;
    const expiryYear = now.getFullYear() + 4; // Valid for 4 years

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

  async getCustomerCards(customerId: string) {
    return prisma.card.findMany({
      where: { customerId },
      include: { account: true },
    });
  }

  async updateCardStatus(cardId: string, status: CardStatus) {
    return prisma.card.update({
      where: { id: cardId },
      data: { status },
    });
  }
}
