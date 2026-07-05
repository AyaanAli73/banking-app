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
exports.StatementsController = void 0;
const common_1 = require("@nestjs/common");
const statements_service_1 = require("./statements.service");
const get_statements_dto_1 = require("./dto/get-statements.dto");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
let StatementsController = class StatementsController {
    statementsService;
    constructor(statementsService) {
        this.statementsService = statementsService;
    }
    async getStatement(user, dto) {
        const statement = await this.statementsService.getAccountStatement(user.userId, user.role, dto);
        return { success: true, data: statement };
    }
};
exports.StatementsController = StatementsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, get_statements_dto_1.GetStatementsDto]),
    __metadata("design:returntype", Promise)
], StatementsController.prototype, "getStatement", null);
exports.StatementsController = StatementsController = __decorate([
    (0, common_1.Controller)('statements'),
    __metadata("design:paramtypes", [statements_service_1.StatementsService])
], StatementsController);
//# sourceMappingURL=statements.controller.js.map