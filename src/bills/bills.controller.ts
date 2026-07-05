import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { BillsService } from './bills.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('bills')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BillsController {
  constructor(private readonly billsService: BillsService) {}

  @Get('billers')
  async getBillers() {
    return {
      status: 'success',
      data: await this.billsService.getBillers(),
    };
  }

  @Post('pay')
  @Roles('CUSTOMER')
  async payBill(@Body() body: { accountId: string; billerId: string; amount: number }) {
    return {
      status: 'success',
      data: await this.billsService.payBill(body),
    };
  }
}
