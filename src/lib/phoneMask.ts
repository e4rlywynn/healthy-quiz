import type { RegionCode } from '@/hooks/useRegion';

interface PhoneMaskConfig {
  code: string;
  placeholder: string;
  format: (digits: string) => string;
  maxDigits: number;
  minDigits: number;
}

const phoneMasks: Record<string, PhoneMaskConfig> = {
  mx: {
    code: '52',
    placeholder: '+52 (55) 1234-5678',
    maxDigits: 12, // 52 + 10 digits
    minDigits: 12,
    format: (digits: string) => {
      // +52 (XX) XXXX-XXXX
      if (digits.length <= 2) return `+52 `;
      if (digits.length <= 4) return `+52 (${digits.slice(2)}`;
      if (digits.length <= 8) return `+52 (${digits.slice(2, 4)}) ${digits.slice(4)}`;
      return `+52 (${digits.slice(2, 4)}) ${digits.slice(4, 8)}-${digits.slice(8, 12)}`;
    },
  },
  es: {
    code: '34',
    placeholder: '+34 612 345 678',
    maxDigits: 11, // 34 + 9 digits
    minDigits: 11,
    format: (digits: string) => {
      // +34 XXX XXX XXX
      if (digits.length <= 2) return `+34 `;
      if (digits.length <= 5) return `+34 ${digits.slice(2)}`;
      if (digits.length <= 8) return `+34 ${digits.slice(2, 5)} ${digits.slice(5)}`;
      return `+34 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 11)}`;
    },
  },
  ru: {
    code: '7',
    placeholder: '+7 (999) 123-45-67',
    maxDigits: 11, // 7 + 10 digits
    minDigits: 11,
    format: (digits: string) => {
      // +7 (XXX) XXX-XX-XX
      if (digits.length <= 1) return `+7 `;
      if (digits.length <= 4) return `+7 (${digits.slice(1)}`;
      if (digits.length <= 7) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4)}`;
      if (digits.length <= 9) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
      return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
    },
  },
  br: {
    code: '55',
    placeholder: '+55 (11) 91234-5678',
    maxDigits: 13, // 55 + 11 digits
    minDigits: 13,
    format: (digits: string) => {
      // +55 (XX) XXXXX-XXXX
      if (digits.length <= 2) return `+55 `;
      if (digits.length <= 4) return `+55 (${digits.slice(2)}`;
      if (digits.length <= 9) return `+55 (${digits.slice(2, 4)}) ${digits.slice(4)}`;
      return `+55 (${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9, 13)}`;
    },
  },
  de: {
    code: '49',
    placeholder: '+49 151 1234 5678',
    maxDigits: 13,
    minDigits: 12,
    format: (digits: string) => {
      if (digits.length <= 2) return `+49 `;
      if (digits.length <= 5) return `+49 ${digits.slice(2)}`;
      if (digits.length <= 9) return `+49 ${digits.slice(2, 5)} ${digits.slice(5)}`;
      return `+49 ${digits.slice(2, 5)} ${digits.slice(5, 9)} ${digits.slice(9, 13)}`;
    },
  },
  fr: {
    code: '33',
    placeholder: '+33 6 12 34 56 78',
    maxDigits: 11,
    minDigits: 11,
    format: (digits: string) => {
      if (digits.length <= 2) return `+33 `;
      if (digits.length <= 3) return `+33 ${digits.slice(2)}`;
      if (digits.length <= 5) return `+33 ${digits.slice(2, 3)} ${digits.slice(3)}`;
      if (digits.length <= 7) return `+33 ${digits.slice(2, 3)} ${digits.slice(3, 5)} ${digits.slice(5)}`;
      if (digits.length <= 9) return `+33 ${digits.slice(2, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`;
      return `+33 ${digits.slice(2, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7, 9)} ${digits.slice(9, 11)}`;
    },
  },
  pt: {
    code: '351',
    placeholder: '+351 912 345 678',
    maxDigits: 12,
    minDigits: 12,
    format: (digits: string) => {
      if (digits.length <= 3) return `+351 `;
      if (digits.length <= 6) return `+351 ${digits.slice(3)}`;
      if (digits.length <= 9) return `+351 ${digits.slice(3, 6)} ${digits.slice(6)}`;
      return `+351 ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9, 12)}`;
    },
  },
  en: {
    code: '1',
    placeholder: '+1 (555) 123-4567',
    maxDigits: 11,
    minDigits: 11,
    format: (digits: string) => {
      if (digits.length <= 1) return `+1 `;
      if (digits.length <= 4) return `+1 (${digits.slice(1)}`;
      if (digits.length <= 7) return `+1 (${digits.slice(1, 4)}) ${digits.slice(4)}`;
      return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 11)}`;
    },
  },
  asia: {
    code: '81',
    placeholder: '+81 90 1234 5678',
    maxDigits: 13,
    minDigits: 12,
    format: (digits: string) => {
      if (digits.length <= 2) return `+81 `;
      if (digits.length <= 4) return `+81 ${digits.slice(2)}`;
      if (digits.length <= 8) return `+81 ${digits.slice(2, 4)} ${digits.slice(4)}`;
      return `+81 ${digits.slice(2, 4)} ${digits.slice(4, 8)} ${digits.slice(8, 12)}`;
    },
  },
};

export function getPhoneMask(region: RegionCode): PhoneMaskConfig {
  return phoneMasks[region] || phoneMasks.en;
}

export function formatPhoneByRegion(value: string, region: RegionCode): string {
  const mask = getPhoneMask(region);
  let digits = value.replace(/\D/g, '');
  
  // Auto-prepend country code if user starts typing without it
  if (digits.length === 0) return `+${mask.code} `;
  
  // If doesn't start with the country code, prepend it
  if (!digits.startsWith(mask.code)) {
    // Handle Russian 8 → 7 conversion
    if (region === 'ru' && digits[0] === '8') {
      digits = '7' + digits.slice(1);
    } else {
      digits = mask.code + digits;
    }
  }
  
  digits = digits.slice(0, mask.maxDigits);
  return mask.format(digits);
}

export function isPhoneValid(value: string, region: RegionCode): boolean {
  const mask = getPhoneMask(region);
  const digits = value.replace(/\D/g, '');
  return digits.length >= mask.minDigits;
}
