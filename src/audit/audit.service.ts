import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditAction, Prisma } from '@prisma/client';

export interface AuditLogPayload {
  userId?: string;
  action: AuditAction;
  entityType: string;
  entityId: string;
  oldValue?: any;
  newValue?: any;
  description?: string;
  ipAddress?: string;
  userAgent?: string;
}

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Logs an event into the immutable audit_logs table.
   * Note: For highly critical financial operations (like transfers),
   * this logging is typically done inside a Prisma `$transaction` 
   * in the domain service to guarantee ACID atomicity. This method is 
   * provided for non-transactional or generic interceptor-based logging.
   */
  async logEvent(payload: AuditLogPayload) {
    try {
      const log = await this.prisma.auditLog.create({
        data: {
          userId: payload.userId,
          action: payload.action,
          entityType: payload.entityType,
          entityId: payload.entityId,
          oldValue: payload.oldValue ?? Prisma.DbNull,
          newValue: payload.newValue ?? Prisma.DbNull,
          description: payload.description,
          ipAddress: payload.ipAddress,
          userAgent: payload.userAgent,
        },
      });
      return log;
    } catch (error) {
      // In a real banking app, failing to write an audit log might require shutting down the service or sending a PagerDuty alert.
      this.logger.error('Failed to write to audit log', error);
      throw error; // Bubble up
    }
  }

  /**
   * Retrieves audit logs. Strictly for ADMIN use.
   */
  async getLogs(limit: number = 100, offset: number = 0) {
    return this.prisma.auditLog.findMany({
      take: limit,
      skip: offset,
      orderBy: { performedAt: 'desc' },
      include: {
        user: {
          select: { email: true, role: true }
        }
      }
    });
  }
}
