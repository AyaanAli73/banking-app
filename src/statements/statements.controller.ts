import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { StatementsService } from './statements.service';
import { GetStatementsDto } from './dto/get-statements.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('statements')
export class StatementsController {
  constructor(private readonly statementsService: StatementsService) {}

  /**
   * GET /api/v1/statements?accountId=...&startDate=...&endDate=...
   * Fetches the formatted statement for an account.
   * Access control is handled within the service to allow both CUSTOMER and employees.
   */
  @Get()
  async getStatement(
    @CurrentUser() user: any,
    @Query() dto: GetStatementsDto,
  ) {
    const statement = await this.statementsService.getAccountStatement(user.userId, user.role, dto);
    return { success: true, data: statement };
  }
}
