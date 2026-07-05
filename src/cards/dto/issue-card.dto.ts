import { IsEnum, IsUUID, IsOptional, IsNumber } from 'class-validator';
import { CardType } from '@prisma/client';

export class IssueCardDto {
  @IsUUID()
  customerId: string;

  @IsOptional()
  @IsUUID()
  accountId?: string;

  @IsEnum(CardType)
  type: CardType;

  @IsOptional()
  @IsNumber()
  dailyLimit?: number;
}
