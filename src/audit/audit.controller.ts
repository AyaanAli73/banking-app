import { Controller, Get, Query } from '@nestjs/common';
import { AuditService } from './audit.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('admin/audit-logs')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  /**
   * GET /api/v1/admin/audit-logs
   * Strictly read-only access for ADMIN users to view the immutable audit trail.
   */
  @Get()
  @Roles(Role.ADMIN)
  async getLogs(
    @Query('limit') limit: string,
    @Query('offset') offset: string,
  ) {
    const parsedLimit = limit ? parseInt(limit, 10) : 100;
    const parsedOffset = offset ? parseInt(offset, 10) : 0;
    
    const logs = await this.auditService.getLogs(parsedLimit, parsedOffset);
    return { success: true, data: logs };
  }
}
