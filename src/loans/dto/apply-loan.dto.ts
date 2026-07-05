import { IsNotEmpty, IsNumber, IsPositive, IsString, IsUUID, Max, Min } from 'class-validator';

export class ApplyLoanDto {
  /** UUID of the account where funds should be disbursed if approved. */
  @IsUUID()
  @IsNotEmpty()
  accountId!: string;

  /** Type of loan (e.g., PERSONAL, HOME, VEHICLE) */
  @IsString()
  @IsNotEmpty()
  loanType!: string;

  /** Requested principal amount */
  @IsNumber({ maxDecimalPlaces: 4 })
  @IsPositive()
  principalAmount!: number;

  /** Annualized interest rate (e.g., 8.5 for 8.5%) */
  @IsNumber({ maxDecimalPlaces: 4 })
  @IsPositive()
  @Min(0.1)
  @Max(100)
  interestRate!: number;

  /** Loan tenure in months */
  @IsNumber()
  @IsPositive()
  @Min(1)
  @Max(360) // Max 30 years
  tenureMonths!: number;
}
