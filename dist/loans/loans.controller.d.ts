import { LoansService } from './loans.service';
import { ApplyLoanDto } from './dto/apply-loan.dto';
import { ReviewLoanDto } from './dto/review-loan.dto';
export declare class LoansController {
    private readonly loansService;
    constructor(loansService: LoansService);
    applyLoan(user: any, dto: ApplyLoanDto): Promise<{
        success: boolean;
        data: {
            id: string;
            accountId: string;
            status: import(".prisma/client").$Enums.LoanStatus;
            createdAt: Date;
            customerId: string;
            interestRate: import("@prisma/client/runtime/library").Decimal;
            closedAt: Date | null;
            updatedAt: Date;
            loanType: string;
            principalAmount: import("@prisma/client/runtime/library").Decimal;
            tenureMonths: number;
            emiAmount: import("@prisma/client/runtime/library").Decimal;
            disbursedAmount: import("@prisma/client/runtime/library").Decimal | null;
            outstandingBalance: import("@prisma/client/runtime/library").Decimal;
            appliedAt: Date;
            approvedAt: Date | null;
            disbursedAt: Date | null;
            approvedById: string | null;
        };
    }>;
    reviewLoan(id: string, user: any, dto: ReviewLoanDto): Promise<{
        success: boolean;
        data: {
            id: string;
            accountId: string;
            status: import(".prisma/client").$Enums.LoanStatus;
            createdAt: Date;
            customerId: string;
            interestRate: import("@prisma/client/runtime/library").Decimal;
            closedAt: Date | null;
            updatedAt: Date;
            loanType: string;
            principalAmount: import("@prisma/client/runtime/library").Decimal;
            tenureMonths: number;
            emiAmount: import("@prisma/client/runtime/library").Decimal;
            disbursedAmount: import("@prisma/client/runtime/library").Decimal | null;
            outstandingBalance: import("@prisma/client/runtime/library").Decimal;
            appliedAt: Date;
            approvedAt: Date | null;
            disbursedAt: Date | null;
            approvedById: string | null;
        };
    }>;
}
