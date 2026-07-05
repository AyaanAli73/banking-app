import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaClient, AccountStatus } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class DepositsService {
  async openFixedDeposit(data: { accountId: string; principalAmount: number; tenureMonths: number }) {
    // Note: Interest rate in a real system is driven by a pricing matrix (tenure vs amount).
    // Here we use a mock 7.5% annual rate.
    const interestRate = 7.5; 
    const maturityDate = new Date();
    maturityDate.setMonth(maturityDate.getMonth() + data.tenureMonths);

    // To prevent rounding issues, we simulate simple interest for the fixed term
    const interestEarned = data.principalAmount * (interestRate / 100) * (data.tenureMonths / 12);
    
    return prisma.fixedDeposit.create({
      data: {
        accountId: data.accountId,
        principalAmount: data.principalAmount,
        interestRate: interestRate,
        maturityDate: maturityDate,
        status: AccountStatus.ACTIVE,
      },
    });
  }

  async getMyDeposits(accountId: string) {
    return prisma.fixedDeposit.findMany({
      where: { accountId },
    });
  }
}
