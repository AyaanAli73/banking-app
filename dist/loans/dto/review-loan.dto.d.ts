import { LoanStatus } from '@prisma/client';
export declare class ReviewLoanDto {
    status: typeof LoanStatus.APPROVED | typeof LoanStatus.REJECTED;
    reason?: string;
}
