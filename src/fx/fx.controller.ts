import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { FxService } from './fx.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller('fx')
@UseGuards(JwtAuthGuard, RolesGuard)
export class FxController {
  constructor(private readonly fxService: FxService) {}

  @Get('rates')
  async getRates() {
    return {
      status: 'success',
      data: await this.fxService.getExchangeRates(),
    };
  }

  @Post('convert')
  async convert(@Body() body: { amount: number; fromCurrency: string; toCurrency: string }) {
    return {
      status: 'success',
      data: await this.fxService.calculateConversion(body.amount, body.fromCurrency, body.toCurrency),
    };
  }
}
