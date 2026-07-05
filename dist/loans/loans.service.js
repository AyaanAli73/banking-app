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
var LoansService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoansService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let LoansService = LoansService_1 = class LoansService {
    prisma;
    logger = new common_1.Logger(LoansService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async applyLoan(userId, dto) {
        const customer = await this.prisma.customer.findUnique({
            where: { userId },
            select: { id: true, kycVerified: true },
        });
        if (!customer) {
            throw new common_1.ForbiddenException('User is not a registered customer.');
        }
        if (!customer.kycVerified) {
            throw new common_1.ForbiddenException('KYC must be verified to apply for a loan.');
        }
        const account = await this.prisma.account.findUnique({
            where: { id: dto.accountId },
        });
        if (!account || account.customerId !== customer.id) {
            throw new common_1.NotFoundException('Account not found or does not belong to you.');
        }
        if (account.status !== 'ACTIVE') {
            throw new common_1.BadRequestException('Disbursement account is not active.');
        }
        const emiAmount = this.calculateEMI(dto.principalAmount, dto.interestRate, dto.tenureMonths);
        const loan = await this.prisma.loan.create({
            data: {
                customerId: customer.id,
                accountId: dto.accountId,
                loanType: dto.loanType,
                status: client_1.LoanStatus.PENDING,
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
    async reviewLoan(loanId, reviewerUserId, dto) {
        const loan = await this.prisma.loan.findUnique({
            where: { id: loanId },
        });
        if (!loan) {
            throw new common_1.NotFoundException('Loan not found.');
        }
        if (loan.status !== client_1.LoanStatus.PENDING) {
            throw new common_1.BadRequestException(`Loan cannot be reviewed. Current status: ${loan.status}`);
        }
        const reviewer = await this.prisma.employee.findUnique({
            where: { userId: reviewerUserId },
        });
        if (!reviewer) {
            throw new common_1.ForbiddenException('Only employees can review loans.');
        }
        return this.prisma.$transaction(async (tx) => {
            if (dto.status === client_1.LoanStatus.REJECTED) {
                const rejectedLoan = await tx.loan.update({
                    where: { id: loanId },
                    data: {
                        status: client_1.LoanStatus.REJECTED,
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
            const approvedLoan = await tx.loan.update({
                where: { id: loanId },
                data: {
                    status: client_1.LoanStatus.APPROVED,
                    approvedById: reviewer.id,
                    approvedAt: new Date(),
                },
            });
            const schedules = this.generateAmortizationSchedule(approvedLoan.id, Number(approvedLoan.principalAmount), Number(approvedLoan.interestRate), approvedLoan.tenureMonths, Number(approvedLoan.emiAmount));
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
    calculateEMI(principal, annualRate, tenureMonths) {
        const P = new client_1.Prisma.Decimal(principal);
        const r = new client_1.Prisma.Decimal(annualRate).div(100).div(12);
        if (r.isZero()) {
            return P.div(tenureMonths).toDecimalPlaces(4);
        }
        const n = tenureMonths;
        const onePlusRPowN = new client_1.Prisma.Decimal(1).plus(r).pow(n);
        const emi = P.times(r).times(onePlusRPowN).div(onePlusRPowN.minus(1));
        return emi.toDecimalPlaces(4);
    }
    generateAmortizationSchedule(loanId, principal, annualRate, tenureMonths, emiAmount) {
        const schedules = [];
        let outstandingBalance = new client_1.Prisma.Decimal(principal);
        const r = new client_1.Prisma.Decimal(annualRate).div(100).div(12);
        const emi = new client_1.Prisma.Decimal(emiAmount);
        const now = new Date();
        for (let i = 1; i <= tenureMonths; i++) {
            const interestComponent = outstandingBalance.times(r).toDecimalPlaces(4);
            let principalComponent = emi.minus(interestComponent).toDecimalPlaces(4);
            if (i === tenureMonths || principalComponent.greaterThan(outstandingBalance)) {
                principalComponent = outstandingBalance;
            }
            outstandingBalance = outstandingBalance.minus(principalComponent).toDecimalPlaces(4);
            if (outstandingBalance.lessThan(0)) {
                outstandingBalance = new client_1.Prisma.Decimal(0);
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
                status: client_1.EMIStatus.UPCOMING,
            });
        }
        return schedules;
    }
};
exports.LoansService = LoansService;
exports.LoansService = LoansService = LoansService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LoansService);
//# sourceMappingURL=loans.service.js.map