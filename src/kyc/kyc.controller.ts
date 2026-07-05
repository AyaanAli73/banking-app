import { Controller, Post, Get, Patch, Body, Param, UseGuards, UseInterceptors, UploadedFile, Request } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { KycService } from './kyc.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { KYCStatus } from '@prisma/client';

@Controller('kyc')
@UseGuards(JwtAuthGuard, RolesGuard)
export class KycController {
  constructor(private readonly kycService: KycService) {}

  @Post('upload')
  @Roles('CUSTOMER')
  @UseInterceptors(FileInterceptor('file'))
  async uploadDocument(@Request() req: any, @Body('documentType') documentType: string, @UploadedFile() file: Express.Multer.File) {
    // In a real app, 'file' would be uploaded to S3 here. We simulate by saving the original name as the URL.
    const fileUrl = `/uploads/${file.originalname}`;
    return {
      status: 'success',
      data: await this.kycService.uploadDocument(req.user.customerId, documentType, fileUrl),
    };
  }

  @Get('pending')
  @Roles('EMPLOYEE', 'MANAGER', 'ADMIN')
  async getPending() {
    return {
      status: 'success',
      data: await this.kycService.getPendingDocuments(),
    };
  }

  @Patch(':id/review')
  @Roles('EMPLOYEE', 'MANAGER', 'ADMIN')
  async review(
    @Param('id') id: string,
    @Body('status') status: KYCStatus,
    @Body('rejectionReason') rejectionReason: string,
    @Request() req: any
  ) {
    // req.user.id is the User UUID of the employee
    return {
      status: 'success',
      data: await this.kycService.reviewDocument(id, status, req.user.id, rejectionReason),
    };
  }
}
