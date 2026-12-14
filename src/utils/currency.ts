export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR';

const CURRENCY_CONFIG: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  INR: { symbol: '₹', rate: 84 },
};

export function formatPrice(usdAmount: number, currency: CurrencyCode): string {
  const { symbol, rate } = CURRENCY_CONFIG[currency];
  const converted = Math.round(usdAmount * rate);
  return `${symbol}${converted.toLocaleString()}`;
}

/** Converts an amount typed in the given currency back to USD (catalog prices are stored in USD). */
export function toUsd(amount: number, currency: CurrencyCode): number {
  return amount / CURRENCY_CONFIG[currency].rate;
}
