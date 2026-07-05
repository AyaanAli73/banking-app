export declare class RiskService {
    evaluateCustomerRisk(customerId: string): Promise<{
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
    }>;
    getSystemRiskAlerts(): Promise<{
        id: string;
        firstName: string;
        lastName: string;
        creditScore: number;
        overdraftLimit: import("@prisma/client/runtime/library").Decimal;
    }[]>;
}
