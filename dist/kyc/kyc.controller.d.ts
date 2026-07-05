import { KycService } from './kyc.service';
import { KYCStatus } from '@prisma/client';
export declare class KycController {
    private readonly kycService;
    constructor(kycService: KycService);
    uploadDocument(req: any, documentType: string, file: Express.Multer.File): Promise<{
        status: string;
        data: {
            id: string;
            status: import(".prisma/client").$Enums.KYCStatus;
            customerId: string;
            updatedAt: Date;
            documentType: string;
            fileUrl: string;
            rejectionReason: string | null;
            uploadedAt: Date;
            reviewedById: string | null;
        };
    }>;
    getPending(): Promise<{
        status: string;
        data: ({
            customer: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                userId: string;
                firstName: string;
                lastName: string;
                phone: string;
                isActive: boolean;
                dateOfBirth: Date;
                address: string;
                city: string;
                state: string;
                postalCode: string;
                country: string;
                identityNumber: string;
                identityType: string;
                kycVerified: boolean;
                creditScore: number;
                overdraftLimit: import("@prisma/client/runtime/library").Decimal;
            };
        } & {
            id: string;
            status: import(".prisma/client").$Enums.KYCStatus;
            customerId: string;
            updatedAt: Date;
            documentType: string;
            fileUrl: string;
            rejectionReason: string | null;
            uploadedAt: Date;
            reviewedById: string | null;
        })[];
    }>;
    review(id: string, status: KYCStatus, rejectionReason: string, req: any): Promise<{
        status: string;
        data: {
            id: string;
            status: import(".prisma/client").$Enums.KYCStatus;
            customerId: string;
            updatedAt: Date;
            documentType: string;
            fileUrl: string;
            rejectionReason: string | null;
            uploadedAt: Date;
            reviewedById: string | null;
        };
    }>;
}
