import { Controller, Post, Get, Body, Param, UseGuards } from '@nestjs/common';
import { DepositsService } from './deposits.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('deposits')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DepositsController {
  constructor(private readonly depositsService: DepositsService) {}

  @Post('open')
  @Roles('CUSTOMER')
  async openDeposit(@Body() body: { accountId: string; principalAmount: number; tenureMonths: number }) {
    return {
      status: 'success',
      data: await this.depositsService.openFixedDeposit(body),
    };
  }

  @Get(':accountId')
  @Roles('CUSTOMER')
  async getMyDeposits(@Param('accountId') accountId: string) {
    return {
      status: 'success',
      data: await this.depositsService.getMyDeposits(accountId),
    };
  }
}
