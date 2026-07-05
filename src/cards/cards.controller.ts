import { Controller, Post, Get, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { CardsService } from './cards.service';
import { IssueCardDto } from './dto/issue-card.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CardStatus } from '@prisma/client';

@Controller('cards')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Post('issue')
  @Roles('EMPLOYEE', 'MANAGER', 'ADMIN')
  async issueCard(@Body() issueCardDto: IssueCardDto) {
    return {
      status: 'success',
      data: await this.cardsService.issueCard(issueCardDto),
    };
  }

  @Get('my-cards')
  @Roles('CUSTOMER')
  async getMyCards(@Request() req: any) {
    // Note: Assuming JWT payload contains the customer UUID mapped to user
    // For this example, we mock the retrieval
    const customerId = req.user.customerId; 
    return {
      status: 'success',
      data: await this.cardsService.getCustomerCards(customerId),
    };
  }

  @Patch(':id/status')
  @Roles('CUSTOMER', 'EMPLOYEE', 'MANAGER')
  async updateStatus(@Param('id') id: string, @Body('status') status: CardStatus) {
    return {
      status: 'success',
      data: await this.cardsService.updateCardStatus(id, status),
    };
  }
}
