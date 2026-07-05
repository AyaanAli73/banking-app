import { KYCStatus } from '@prisma/client';
export declare class KycService {
    uploadDocument(customerId: string, documentType: string, fileUrl: string): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.KYCStatus;
        customerId: string;
        updatedAt: Date;
        documentType: string;
        fileUrl: string;
        rejectionReason: string | null;
        uploadedAt: Date;
        reviewedById: string | null;
    }>;
    getPendingDocuments(): Promise<({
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
    })[]>;
    reviewDocument(documentId: string, status: KYCStatus, reviewedById: string, rejectionReason?: string): Promise<{
        id: string;
        status: import(".prisma/client").$Enums.KYCStatus;
        customerId: string;
        updatedAt: Date;
        documentType: string;
        fileUrl: string;
        rejectionReason: string | null;
        uploadedAt: Date;
        reviewedById: string | null;
    }>;
}
