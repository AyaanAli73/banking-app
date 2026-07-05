"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoansController = void 0;
const common_1 = require("@nestjs/common");
const loans_service_1 = require("./loans.service");
const apply_loan_dto_1 = require("./dto/apply-loan.dto");
const review_loan_dto_1 = require("./dto/review-loan.dto");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const client_1 = require("@prisma/client");
let LoansController = class LoansController {
    loansService;
    constructor(loansService) {
        this.loansService = loansService;
    }
    async applyLoan(user, dto) {
        const loan = await this.loansService.applyLoan(user.userId, dto);
        return { success: true, data: loan };
    }
    async reviewLoan(id, user, dto) {
        const loan = await this.loansService.reviewLoan(id, user.userId, dto);
        return { success: true, data: loan };
    }
};
exports.LoansController = LoansController;
__decorate([
    (0, common_1.Post)('loans/apply'),
    (0, roles_decorator_1.Roles)(client_1.Role.CUSTOMER),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, apply_loan_dto_1.ApplyLoanDto]),
    __metadata("design:returntype", Promise)
], LoansController.prototype, "applyLoan", null);
__decorate([
    (0, common_1.Patch)('admin/loans/:id/review'),
    (0, roles_decorator_1.Roles)(client_1.Role.MANAGER, client_1.Role.ADMIN),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, review_loan_dto_1.ReviewLoanDto]),
    __metadata("design:returntype", Promise)
], LoansController.prototype, "reviewLoan", null);
exports.LoansController = LoansController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [loans_service_1.LoansService])
], LoansController);
//# sourceMappingURL=loans.controller.js.map