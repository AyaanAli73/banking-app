import { AuditService } from './audit.service';
export declare class AuditController {
    private readonly auditService;
    constructor(auditService: AuditService);
    getLogs(limit: string, offset: string): Promise<{
        success: boolean;
        data: ({
            user: {
                email: string;
                role: import(".prisma/client").$Enums.Role;
            } | null;
        } & {
            description: string | null;
            id: string;
            action: import(".prisma/client").$Enums.AuditAction;
            entityType: string;
            entityId: string;
            oldValue: import("@prisma/client/runtime/library").JsonValue | null;
            newValue: import("@prisma/client/runtime/library").JsonValue | null;
            ipAddress: string | null;
            userAgent: string | null;
            performedAt: Date;
            userId: string | null;
        })[];
    }>;
}
