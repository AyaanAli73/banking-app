import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { TransferService, TransferResult } from './transfer.service';
import { CreateTransferDto } from './dto/create-transfer.dto';

/**
 * REST controller for internal fund transfers.
 *
 * In production, this endpoint would be protected by:
 *   - JWT / session-based authentication guard
 *   - RBAC authorization guard (only EMPLOYEE, MANAGER, ADMIN, or the
 *     account-owning CUSTOMER can initiate transfers)
 *   - Rate limiting to prevent abuse
 *
 * Those concerns are intentionally omitted here to keep the focus on
 * the transfer logic itself.
 */
@Controller('transfers')
export class TransferController {
  private readonly logger = new Logger(TransferController.name);

  constructor(private readonly transferService: TransferService) {}

  /**
   * POST /api/v1/transfers
   *
   * Initiates an internal fund transfer.
   *
   * @param dto - Validated transfer payload.
   * @returns   The completed transfer details with both transaction IDs.
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createTransfer(
    @Body() dto: CreateTransferDto,
  ): Promise<{ success: true; data: TransferResult }> {
    this.logger.log(
      `Transfer request: ${dto.senderAccountId} → ${dto.receiverAccountId} | Amount: ${dto.amount}`,
    );

    const result = await this.transferService.executeTransfer(dto);

    return { success: true, data: result };
  }
}
