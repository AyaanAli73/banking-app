import { Controller, Post, Patch, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { LoansService } from './loans.service';
import { ApplyLoanDto } from './dto/apply-loan.dto';
import { ReviewLoanDto } from './dto/review-loan.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller()
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  /**
   * POST /api/v1/loans/apply
   * Allows a verified CUSTOMER to apply for a loan.
   */
  @Post('loans/apply')
  @Roles(Role.CUSTOMER)
  @HttpCode(HttpStatus.CREATED)
  async applyLoan(
    @CurrentUser() user: any,
    @Body() dto: ApplyLoanDto,
  ) {
    const loan = await this.loansService.applyLoan(user.userId, dto);
    return { success: true, data: loan };
  }

  /**
   * PATCH /api/v1/admin/loans/:id/review
   * Allows MANAGER or ADMIN to approve/reject a loan application.
   */
  @Patch('admin/loans/:id/review')
  @Roles(Role.MANAGER, Role.ADMIN)
  @HttpCode(HttpStatus.OK)
  async reviewLoan(
    @Param('id') id: string,
    @CurrentUser() user: any,
    @Body() dto: ReviewLoanDto,
  ) {
    const loan = await this.loansService.reviewLoan(id, user.userId, dto);
    return { success: true, data: loan };
  }
}
