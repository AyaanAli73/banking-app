import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class FxService {
  // Mock live exchange rates against base USD for demonstration
  private rates: Record<string, number> = {
    USD: 1.0,
    EUR: 0.94,
    GBP: 0.79,
    INR: 83.5,
    JPY: 153.2,
  };

  async getExchangeRates() {
    return this.rates;
  }

  async calculateConversion(amount: number, fromCurrency: string, toCurrency: string) {
    if (!this.rates[fromCurrency] || !this.rates[toCurrency]) {
      throw new BadRequestException('Unsupported currency pair');
    }

    // Convert to base (USD), then to target
    const amountInUsd = amount / this.rates[fromCurrency];
    const convertedAmount = amountInUsd * this.rates[toCurrency];
    
    // Simulating a 0.5% bank FX spread fee
    const bankFee = convertedAmount * 0.005;
    const finalAmount = convertedAmount - bankFee;

    return {
      originalAmount: amount,
      fromCurrency,
      toCurrency,
      exchangeRate: this.rates[toCurrency] / this.rates[fromCurrency],
      bankFee,
      finalAmount,
    };
  }
}
