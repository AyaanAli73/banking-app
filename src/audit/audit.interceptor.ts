import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuditService } from './audit.service';
import { AUDIT_LOG_KEY, AuditLogOptions } from './decorators/audit-log.decorator';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(
    private readonly reflector: Reflector,
    private readonly auditService: AuditService,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const options = this.reflector.get<AuditLogOptions>(
      AUDIT_LOG_KEY,
      context.getHandler(),
    );

    // If the route doesn't have the @AuditLog decorator, skip interception.
    if (!options) {
      return next.handle();
    }

    const req = context.switchToHttp().getRequest();
    const { user, ip, headers } = req;
    const userAgent = headers['user-agent'];

    return next.handle().pipe(
      tap(async (response) => {
        // Only log if the request was successful (tap only executes on 'next')
        
        // Try to extract an entityId from the response if possible, else default to route path or generic ID
        const entityId = response?.data?.id || req.params?.id || 'GENERIC';
        
        const description = options.descriptionTemplate 
            ? options.descriptionTemplate.replace('{id}', entityId) 
            : `User performed ${options.action} on ${options.entityType}`;

        // Fire and forget the audit log (or await it depending on strictness requirements)
        await this.auditService.logEvent({
          userId: user?.userId,
          action: options.action,
          entityType: options.entityType,
          entityId,
          newValue: response?.data || null,
          description,
          ipAddress: ip,
          userAgent,
        });
      }),
    );
  }
}
