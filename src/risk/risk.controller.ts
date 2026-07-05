import { Controller, Get, Post, Param, UseGuards } from '@nestjs/common';
import { RiskService } from './risk.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('risk')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RiskController {
  constructor(private readonly riskService: RiskService) {}

  @Post('evaluate/:customerId')
  @Roles('MANAGER', 'ADMIN')
  async evaluateCustomer(@Param('customerId') customerId: string) {
    return {
      status: 'success',
      data: await this.riskService.evaluateCustomerRisk(customerId),
    };
  }

  @Get('alerts')
  @Roles('EMPLOYEE', 'MANAGER', 'ADMIN')
  async getAlerts() {
    return {
      status: 'success',
      data: await this.riskService.getSystemRiskAlerts(),
    };
  }
}
