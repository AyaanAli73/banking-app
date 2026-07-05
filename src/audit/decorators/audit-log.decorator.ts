import { SetMetadata } from '@nestjs/common';
import { AuditAction } from '@prisma/client';

export const AUDIT_LOG_KEY = 'audit_log';

export interface AuditLogOptions {
  action: AuditAction;
  entityType: string;
  descriptionTemplate?: string;
}

/**
 * Decorator to automatically log successful requests to the Audit_Logs table via the AuditInterceptor.
 */
export const AuditLog = (options: AuditLogOptions) => SetMetadata(AUDIT_LOG_KEY, options);
