"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KycService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
let KycService = class KycService {
    async uploadDocument(customerId, documentType, fileUrl) {
        return prisma.kYCDocument.create({
            data: {
                customerId,
                documentType,
                fileUrl,
                status: client_1.KYCStatus.PENDING,
            },
        });
    }
    async getPendingDocuments() {
        return prisma.kYCDocument.findMany({
            where: { status: client_1.KYCStatus.PENDING },
            include: { customer: true },
        });
    }
    async reviewDocument(documentId, status, reviewedById, rejectionReason) {
        const document = await prisma.kYCDocument.update({
            where: { id: documentId },
            data: {
                status,
                reviewedById,
                rejectionReason,
            },
        });
        if (status === client_1.KYCStatus.APPROVED) {
            await prisma.customer.update({
                where: { id: document.customerId },
                data: { kycVerified: true },
            });
        }
        return document;
    }
};
exports.KycService = KycService;
exports.KycService = KycService = __decorate([
    (0, common_1.Injectable)()
], KycService);
//# sourceMappingURL=kyc.service.js.map