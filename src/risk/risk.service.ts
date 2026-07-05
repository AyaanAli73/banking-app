import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class RiskService {
  
  /**
   * Evaluates a customer's transaction history to dynamically adjust their credit score and overdraft limit.
   */
  async evaluateCustomerRisk(customerId: string) {
    const customer = await prisma.customer.findUnique({
      where: { id: customerId },
      include: { accounts: true },
    });

    if (!customer) throw new NotFoundException('Customer not found');

    // 1. Fetch recent transactions across all customer accounts
    const accountIds = customer.accounts.map(a => a.id);
    const recentTransactions = await prisma.transaction.findMany({
      where: {
        accountId: { in: accountIds },
        transactedAt: { gte: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) } // Last 90 days
      }
    });

    // 2. Risk Algorithm (Simplified)
    // Positive factors: High deposit volume, consistent balance.
    // Negative factors: Frequent overdrafts (simulated by low balances), failed transactions.
    
    let scoreModifier = 0;
    let depositVolume = 0;

    for (const tx of recentTransactions) {
      if (tx.type === 'DEPOSIT' || (tx.type === 'TRANSFER' && Number(tx.amount) > 0) /* Assuming credit logic */) {
        depositVolume += Number(tx.amount);
      }
      if (tx.status === 'FAILED') {
        scoreModifier -= 15;
      }
    }

    if (depositVolume > 10000) scoreModifier += 50;
    else if (depositVolume > 5000) scoreModifier += 20;

    // Base score is 600. Apply modifier, cap between 300 and 850.
    const newScore = Math.max(300, Math.min(850, 600 + scoreModifier));

    // 3. Assign Overdraft Limit based on tier
    let overdraftLimit = 0;
    if (newScore > 750) overdraftLimit = 5000;
    else if (newScore > 650) overdraftLimit = 1000;
    else if (newScore > 600) overdraftLimit = 250;

    // 4. Update Customer Profile
    return prisma.customer.update({
      where: { id: customerId },
      data: {
        creditScore: newScore,
        overdraftLimit: overdraftLimit,
      }
    });
  }

  async getSystemRiskAlerts() {
    // Finds customers with high default probability (Credit Score < 500)
    return prisma.customer.findMany({
      where: { creditScore: { lt: 500, gt: 0 } },
      select: { id: true, firstName: true, lastName: true, creditScore: true, overdraftLimit: true }
    });
  }
}
