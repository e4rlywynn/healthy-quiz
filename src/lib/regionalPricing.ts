import type { RegionCode } from '@/hooks/useRegion';

export interface RegionalPricing {
  currency: string;
  currencySymbol: string;
  monthly: {
    price: number;
    originalPrice: number;
    perDay: string;
  };
  yearly: {
    price: number;
    originalPrice: number;
    perDay: string;
    savings: number;
  };
  discount: {
    monthlyPrice: number;
    percent: number;
  };
}

// Base: Mexico 299 MXN/month, discount 249 MXN
// Prices adapted by purchasing power parity
const regionalPricing: Record<RegionCode, RegionalPricing> = {
  mx: {
    currency: 'MXN',
    currencySymbol: '$',
    monthly: { price: 299, originalPrice: 499, perDay: '$10/día' },
    yearly: { price: 1990, originalPrice: 3588, perDay: '$5.5/día', savings: 1598 },
    discount: { monthlyPrice: 249, percent: 17 },
  },
  es: {
    currency: 'EUR',
    currencySymbol: '€',
    monthly: { price: 9.99, originalPrice: 14.99, perDay: '0.33€/día' },
    yearly: { price: 59.99, originalPrice: 119.88, perDay: '0.16€/día', savings: 59.89 },
    discount: { monthlyPrice: 7.99, percent: 20 },
  },
  ru: {
    currency: 'RUB',
    currencySymbol: '₽',
    monthly: { price: 499, originalPrice: 799, perDay: '17₽/день' },
    yearly: { price: 2990, originalPrice: 5988, perDay: '8₽/день', savings: 2998 },
    discount: { monthlyPrice: 399, percent: 20 },
  },
  br: {
    currency: 'BRL',
    currencySymbol: 'R$',
    monthly: { price: 39.90, originalPrice: 59.90, perDay: 'R$1.33/dia' },
    yearly: { price: 239.90, originalPrice: 478.80, perDay: 'R$0.66/dia', savings: 238.90 },
    discount: { monthlyPrice: 29.90, percent: 25 },
  },
  pt: {
    currency: 'EUR',
    currencySymbol: '€',
    monthly: { price: 8.99, originalPrice: 13.99, perDay: '0.30€/dia' },
    yearly: { price: 54.99, originalPrice: 107.88, perDay: '0.15€/dia', savings: 52.89 },
    discount: { monthlyPrice: 6.99, percent: 22 },
  },
  de: {
    currency: 'EUR',
    currencySymbol: '€',
    monthly: { price: 12.99, originalPrice: 19.99, perDay: '0.43€/Tag' },
    yearly: { price: 79.99, originalPrice: 155.88, perDay: '0.22€/Tag', savings: 75.89 },
    discount: { monthlyPrice: 9.99, percent: 23 },
  },
  fr: {
    currency: 'EUR',
    currencySymbol: '€',
    monthly: { price: 11.99, originalPrice: 17.99, perDay: '0.40€/jour' },
    yearly: { price: 71.99, originalPrice: 143.88, perDay: '0.20€/jour', savings: 71.89 },
    discount: { monthlyPrice: 8.99, percent: 25 },
  },
  en: {
    currency: 'USD',
    currencySymbol: '$',
    monthly: { price: 12.99, originalPrice: 19.99, perDay: '$0.43/day' },
    yearly: { price: 79.99, originalPrice: 155.88, perDay: '$0.22/day', savings: 75.89 },
    discount: { monthlyPrice: 9.99, percent: 23 },
  },
  asia: {
    currency: 'USD',
    currencySymbol: '$',
    monthly: { price: 9.99, originalPrice: 14.99, perDay: '$0.33/day' },
    yearly: { price: 59.99, originalPrice: 119.88, perDay: '$0.16/day', savings: 59.89 },
    discount: { monthlyPrice: 7.99, percent: 20 },
  },
};

export function getRegionalPricing(region: RegionCode): RegionalPricing {
  return regionalPricing[region] || regionalPricing.en;
}

export function formatPrice(value: number, symbol: string, currency: string): string {
  // For currencies that typically show symbol before number
  if (['$', '€', '£'].includes(symbol)) {
    if (currency === 'BRL') return `R$${value.toFixed(2).replace('.', ',')}`;
    if (currency === 'EUR') return `${value.toFixed(2).replace('.', ',')}€`;
    return `${symbol}${value % 1 === 0 ? value : value.toFixed(2)}`;
  }
  // For currencies that show symbol after (RUB, etc.)
  return `${value % 1 === 0 ? value : value.toFixed(2)}${symbol}`;
}
