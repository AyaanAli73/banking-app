import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ApplyLoanDto } from './dto/apply-loan.dto';
import { ReviewLoanDto } from './dto/review-loan.dto';
import { LoanStatus, EMIStatus, Prisma } from '@prisma/client';

@Injectable()
export class LoansService {
  private readonly logger = new Logger(LoansService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Applies for a new loan.
   * Ensures the customer and account exist and belong to the requester.
   */
  async applyLoan(userId: string, dto: ApplyLoanDto) {
    // Verify the customer exists for this user
    const customer = await this.prisma.customer.findUnique({
      where: { userId },
      select: { id: true, kycVerified: true },
    });

    if (!customer) {
      throw new ForbiddenException('User is not a registered customer.');
    }

    if (!customer.kycVerified) {
      throw new ForbiddenException('KYC must be verified to apply for a loan.');
    }

    // Verify the account belongs to the customer and is active
    const account = await this.prisma.account.findUnique({
      where: { id: dto.accountId },
    });

    if (!account || account.customerId !== customer.id) {
      throw new NotFoundException('Account not found or does not belong to you.');
    }
    if (account.status !== 'ACTIVE') {
      throw new BadRequestException('Disbursement account is not active.');
    }

    // Pre-calculate the EMI using exact decimal arithmetic
    const emiAmount = this.calculateEMI(
      dto.principalAmount,
      dto.interestRate,
      dto.tenureMonths,
    );

    const loan = await this.prisma.loan.create({
      data: {
        customerId: customer.id,
        accountId: dto.accountId,
        loanType: dto.loanType,
        status: LoanStatus.PENDING,
        principalAmount: dto.principalAmount,
        interestRate: dto.interestRate,
        tenureMonths: dto.tenureMonths,
        emiAmount,
        outstandingBalance: dto.principalAmount,
      },
    });

    this.logger.log(`Loan ${loan.id} applied successfully by customer ${customer.id}`);
    return loan;
  }

  /**
   * Reviews a loan (Admin/Manager).
   * If approved, generates the amortisation schedule atomically.
   */
  async reviewLoan(loanId: string, reviewerUserId: string, dto: ReviewLoanDto) {
    const loan = await this.prisma.loan.findUnique({
      where: { id: loanId },
    });

    if (!loan) {
      throw new NotFoundException('Loan not found.');
    }

    if (loan.status !== LoanStatus.PENDING) {
      throw new BadRequestException(`Loan cannot be reviewed. Current status: ${loan.status}`);
    }

    const reviewer = await this.prisma.employee.findUnique({
      where: { userId: reviewerUserId },
    });

    if (!reviewer) {
      throw new ForbiddenException('Only employees can review loans.');
    }

    return this.prisma.$transaction(async (tx) => {
      if (dto.status === LoanStatus.REJECTED) {
        const rejectedLoan = await tx.loan.update({
          where: { id: loanId },
          data: {
            status: LoanStatus.REJECTED,
            approvedById: reviewer.id,
            closedAt: new Date(),
          },
        });
        
        await tx.auditLog.create({
          data: {
            action: 'UPDATE',
            entityType: 'loans',
            entityId: loanId,
            userId: reviewerUserId,
            description: `Loan rejected. Reason: ${dto.reason || 'N/A'}`,
          },
        });

        return rejectedLoan;
      }

      // Handle APPROVED flow
      const approvedLoan = await tx.loan.update({
        where: { id: loanId },
        data: {
          status: LoanStatus.APPROVED,
          approvedById: reviewer.id,
          approvedAt: new Date(),
        },
      });

      // Generate the EMI Schedule
      const schedules = this.generateAmortizationSchedule(
        approvedLoan.id,
        Number(approvedLoan.principalAmount),
        Number(approvedLoan.interestRate),
        approvedLoan.tenureMonths,
        Number(approvedLoan.emiAmount),
      );

      await tx.eMISchedule.createMany({
        data: schedules,
      });

      await tx.auditLog.create({
        data: {
          action: 'LOAN_APPROVAL',
          entityType: 'loans',
          entityId: loanId,
          userId: reviewerUserId,
          description: `Loan approved and amortisation schedule generated.`,
        },
      });

      this.logger.log(`Loan ${loanId} approved by employee ${reviewer.id}. Generated ${schedules.length} EMI schedules.`);
      
      return approvedLoan;
    });
  }

  /**
   * Standard EMI Formula: EMI = [P x r x (1+r)^n] / [((1+r)^n) - 1]
   */
  private calculateEMI(principal: number, annualRate: number, tenureMonths: number): Prisma.Decimal {
    const P = new Prisma.Decimal(principal);
    const r = new Prisma.Decimal(annualRate).div(100).div(12);
    
    // If interest rate is 0, EMI is just Principal / Tenure
    if (r.isZero()) {
      return P.div(tenureMonths).toDecimalPlaces(4);
    }

    const n = tenureMonths;
    const onePlusRPowN = new Prisma.Decimal(1).plus(r).pow(n);
    
    const emi = P.times(r).times(onePlusRPowN).div(onePlusRPowN.minus(1));
    return emi.toDecimalPlaces(4);
  }

  /**
   * Generates the row-by-row amortisation schedule.
   */
  private generateAmortizationSchedule(
    loanId: string,
    principal: number,
    annualRate: number,
    tenureMonths: number,
    emiAmount: number,
  ) {
    const schedules = [];
    let outstandingBalance = new Prisma.Decimal(principal);
    const r = new Prisma.Decimal(annualRate).div(100).div(12);
    const emi = new Prisma.Decimal(emiAmount);
    
    const now = new Date();

    for (let i = 1; i <= tenureMonths; i++) {
      // Interest component = Outstanding Balance * r
      const interestComponent = outstandingBalance.times(r).toDecimalPlaces(4);
      
      // Principal component = EMI - Interest component
      let principalComponent = emi.minus(interestComponent).toDecimalPlaces(4);
      
      // Handle the final month rounding differences
      if (i === tenureMonths || principalComponent.greaterThan(outstandingBalance)) {
        principalComponent = outstandingBalance;
      }

      outstandingBalance = outstandingBalance.minus(principalComponent).toDecimalPlaces(4);
      
      // Ensure we don't end up with negative zero due to precision
      if (outstandingBalance.lessThan(0)) {
        outstandingBalance = new Prisma.Decimal(0);
      }

      const dueDate = new Date(now.getFullYear(), now.getMonth() + i, now.getDate());

      schedules.push({
        loanId,
        instalmentNumber: i,
        dueDate,
        emiAmount: emi,
        principalComponent,
        interestComponent,
        balanceAfter: outstandingBalance,
        status: EMIStatus.UPCOMING,
      });
    }

    return schedules;
  }
}
