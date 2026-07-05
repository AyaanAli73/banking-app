"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FxService = void 0;
const common_1 = require("@nestjs/common");
let FxService = class FxService {
    rates = {
        USD: 1.0,
        EUR: 0.94,
        GBP: 0.79,
        INR: 83.5,
        JPY: 153.2,
    };
    async getExchangeRates() {
        return this.rates;
    }
    async calculateConversion(amount, fromCurrency, toCurrency) {
        if (!this.rates[fromCurrency] || !this.rates[toCurrency]) {
            throw new common_1.BadRequestException('Unsupported currency pair');
        }
        const amountInUsd = amount / this.rates[fromCurrency];
        const convertedAmount = amountInUsd * this.rates[toCurrency];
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
};
exports.FxService = FxService;
exports.FxService = FxService = __decorate([
    (0, common_1.Injectable)()
], FxService);
//# sourceMappingURL=fx.service.js.map