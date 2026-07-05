import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsPositive,
  IsOptional,
  MaxLength,
  IsUUID,
} from 'class-validator';

/**
 * Inbound payload for initiating an internal fund transfer.
 *
 * Validation rules enforce business invariants at the API boundary
 * before any database work begins.
 */
export class CreateTransferDto {
  /** UUID of the sender's account. */
  @IsUUID()
  @IsNotEmpty()
  senderAccountId!: string;

  /** UUID of the receiver's account. */
  @IsUUID()
  @IsNotEmpty()
  receiverAccountId!: string;

  /**
   * Transfer amount. Must be a positive number.
   * The service layer validates against the sender's available balance.
   */
  @IsNumber({ maxDecimalPlaces: 4 })
  @IsPositive()
  amount!: number;

  /** Human-readable description / memo for the transfer. */
  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  /**
   * Client-provided idempotency key.
   * If the same key is sent twice, the second request is rejected,
   * preventing duplicate transfers from network retries.
   */
  @IsOptional()
  @IsString()
  @MaxLength(64)
  idempotencyKey?: string;
}
