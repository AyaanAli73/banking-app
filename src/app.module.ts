import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { TransferModule } from './transfer/transfer.module';
import { AuthModule } from './auth/auth.module';
import { LoansModule } from './loans/loans.module';
import { StatementsModule } from './statements/statements.module';
import { AuditModule } from './audit/audit.module';
import { CardsModule } from './cards/cards.module';
import { FxModule } from './fx/fx.module';
import { DepositsModule } from './deposits/deposits.module';
import { BillsModule } from './bills/bills.module';
import { KycModule } from './kyc/kyc.module';
import { RiskModule } from './risk/risk.module';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { AuditInterceptor } from './audit/audit.interceptor';

@Module({
  imports: [
    PrismaModule,
    TransferModule,
    AuthModule,
    LoansModule,
    StatementsModule,
    AuditModule,
    CardsModule,
    FxModule,
    DepositsModule,
    BillsModule,
    KycModule,
    RiskModule,
    // Rate limiting: max 100 requests per 60 seconds
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 100,
    }]),
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard, // Globally apply rate limiting
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: AuditInterceptor, // Globally apply audit interceptor
    },
  ],
})
export class AppModule {}
