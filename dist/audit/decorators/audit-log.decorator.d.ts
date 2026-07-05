import { AuditAction } from '@prisma/client';
export declare const AUDIT_LOG_KEY = "audit_log";
export interface AuditLogOptions {
    action: AuditAction;
    entityType: string;
    descriptionTemplate?: string;
}
export declare const AuditLog: (options: AuditLogOptions) => import("@nestjs/common").CustomDecorator<string>;
