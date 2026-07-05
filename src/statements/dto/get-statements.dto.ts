import { IsDateString, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';

export class GetStatementsDto {
  /** The UUID of the account to fetch statements for. */
  @IsUUID()
  @IsNotEmpty()
  accountId!: string;

  /** Start date in ISO format (YYYY-MM-DD). */
  @IsDateString()
  @IsOptional()
  startDate?: string;

  /** End date in ISO format (YYYY-MM-DD). */
  @IsDateString()
  @IsOptional()
  endDate?: string;
}
