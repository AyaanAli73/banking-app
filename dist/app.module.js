"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const prisma_module_1 = require("./prisma/prisma.module");
const transfer_module_1 = require("./transfer/transfer.module");
const auth_module_1 = require("./auth/auth.module");
const loans_module_1 = require("./loans/loans.module");
const statements_module_1 = require("./statements/statements.module");
const audit_module_1 = require("./audit/audit.module");
const cards_module_1 = require("./cards/cards.module");
const fx_module_1 = require("./fx/fx.module");
const deposits_module_1 = require("./deposits/deposits.module");
const bills_module_1 = require("./bills/bills.module");
const kyc_module_1 = require("./kyc/kyc.module");
const risk_module_1 = require("./risk/risk.module");
const throttler_1 = require("@nestjs/throttler");
const core_1 = require("@nestjs/core");
const audit_interceptor_1 = require("./audit/audit.interceptor");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            prisma_module_1.PrismaModule,
            transfer_module_1.TransferModule,
            auth_module_1.AuthModule,
            loans_module_1.LoansModule,
            statements_module_1.StatementsModule,
            audit_module_1.AuditModule,
            cards_module_1.CardsModule,
            fx_module_1.FxModule,
            deposits_module_1.DepositsModule,
            bills_module_1.BillsModule,
            kyc_module_1.KycModule,
            risk_module_1.RiskModule,
            throttler_1.ThrottlerModule.forRoot([{
                    ttl: 60000,
                    limit: 100,
                }]),
        ],
        providers: [
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_1.ThrottlerGuard,
            },
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: audit_interceptor_1.AuditInterceptor,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map