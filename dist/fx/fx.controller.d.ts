import { FxService } from './fx.service';
export declare class FxController {
    private readonly fxService;
    constructor(fxService: FxService);
    getRates(): Promise<{
        status: string;
        data: Record<string, number>;
    }>;
    convert(body: {
        amount: number;
        fromCurrency: string;
        toCurrency: string;
    }): Promise<{
        status: string;
        data: {
            originalAmount: number;
            fromCurrency: string;
            toCurrency: string;
            exchangeRate: number;
            bankFee: number;
            finalAmount: number;
        };
    }>;
}
