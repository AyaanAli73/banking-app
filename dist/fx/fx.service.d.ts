export declare class FxService {
    private rates;
    getExchangeRates(): Promise<Record<string, number>>;
    calculateConversion(amount: number, fromCurrency: string, toCurrency: string): Promise<{
        originalAmount: number;
        fromCurrency: string;
        toCurrency: string;
        exchangeRate: number;
        bankFee: number;
        finalAmount: number;
    }>;
}
