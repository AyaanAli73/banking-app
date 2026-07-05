import { RiskService } from './risk.service';
export declare class RiskController {
    private readonly riskService;
    constructor(riskService: RiskService);
    evaluateCustomer(customerId: string): Promise<{
        status: string;
        data: {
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
    }>;
    getAlerts(): Promise<{
        status: string;
        data: {
            id: string;
            firstName: string;
            lastName: string;
            creditScore: number;
            overdraftLimit: import("@prisma/client/runtime/library").Decimal;
        }[];
    }>;
}
