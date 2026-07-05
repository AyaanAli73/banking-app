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
export declare class AuditService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    logEvent(payload: AuditLogPayload): Promise<{
        description: string | null;
        id: string;
        action: import(".prisma/client").$Enums.AuditAction;
        entityType: string;
        entityId: string;
        oldValue: Prisma.JsonValue | null;
        newValue: Prisma.JsonValue | null;
        ipAddress: string | null;
        userAgent: string | null;
        performedAt: Date;
        userId: string | null;
    }>;
    getLogs(limit?: number, offset?: number): Promise<({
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
        oldValue: Prisma.JsonValue | null;
        newValue: Prisma.JsonValue | null;
        ipAddress: string | null;
        userAgent: string | null;
        performedAt: Date;
        userId: string | null;
    })[]>;
}
