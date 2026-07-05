import { IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { LoanStatus } from '@prisma/client';

export class ReviewLoanDto {
  /** The decision: APPROVED or REJECTED */
  @IsEnum([LoanStatus.APPROVED, LoanStatus.REJECTED])
  @IsNotEmpty()
  status!: typeof LoanStatus.APPROVED | typeof LoanStatus.REJECTED;

  /** Optional reason for the decision, useful for rejections */
  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}
