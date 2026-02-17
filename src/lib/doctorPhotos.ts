// Regional doctor photos - unique per locale, separate from all other avatars
import ruM1 from '@/assets/doctors-regional/ru-m1.jpg';
import ruM2 from '@/assets/doctors-regional/ru-m2.jpg';
import ruM3 from '@/assets/doctors-regional/ru-m3.jpg';
import ruM4 from '@/assets/doctors-regional/ru-m4.jpg';
import ruM5 from '@/assets/doctors-regional/ru-m5.jpg';
import ruF1 from '@/assets/doctors-regional/ru-f1.jpg';
import ruF2 from '@/assets/doctors-regional/ru-f2.jpg';
import ruF3 from '@/assets/doctors-regional/ru-f3.jpg';
import ruF4 from '@/assets/doctors-regional/ru-f4.jpg';
import ruF5 from '@/assets/doctors-regional/ru-f5.jpg';

import enM1 from '@/assets/doctors-regional/en-m1.jpg';
import enM2 from '@/assets/doctors-regional/en-m2.jpg';
import enM3 from '@/assets/doctors-regional/en-m3.jpg';
import enM4 from '@/assets/doctors-regional/en-m4.jpg';
import enM5 from '@/assets/doctors-regional/en-m5.jpg';
import enF1 from '@/assets/doctors-regional/en-f1.jpg';
import enF2 from '@/assets/doctors-regional/en-f2.jpg';
import enF3 from '@/assets/doctors-regional/en-f3.jpg';
import enF4 from '@/assets/doctors-regional/en-f4.jpg';
import enF5 from '@/assets/doctors-regional/en-f5.jpg';

import esM1 from '@/assets/doctors-regional/es-m1.jpg';
import esM2 from '@/assets/doctors-regional/es-m2.jpg';
import esM3 from '@/assets/doctors-regional/es-m3.jpg';
import esM4 from '@/assets/doctors-regional/es-m4.jpg';
import esM5 from '@/assets/doctors-regional/es-m5.jpg';
import esF1 from '@/assets/doctors-regional/es-f1.jpg';
import esF2 from '@/assets/doctors-regional/es-f2.jpg';
import esF3 from '@/assets/doctors-regional/es-f3.jpg';
import esF4 from '@/assets/doctors-regional/es-f4.jpg';
import esF5 from '@/assets/doctors-regional/es-f5.jpg';

import deM1 from '@/assets/doctors-regional/de-m1.jpg';
import deM2 from '@/assets/doctors-regional/de-m2.jpg';
import deM3 from '@/assets/doctors-regional/de-m3.jpg';
import deM4 from '@/assets/doctors-regional/de-m4.jpg';
import deM5 from '@/assets/doctors-regional/de-m5.jpg';
import deF1 from '@/assets/doctors-regional/de-f1.jpg';
import deF2 from '@/assets/doctors-regional/de-f2.jpg';
import deF3 from '@/assets/doctors-regional/de-f3.jpg';
import deF4 from '@/assets/doctors-regional/de-f4.jpg';
import deF5 from '@/assets/doctors-regional/de-f5.jpg';

import frM1 from '@/assets/doctors-regional/fr-m1.jpg';
import frM2 from '@/assets/doctors-regional/fr-m2.jpg';
import frM3 from '@/assets/doctors-regional/fr-m3.jpg';
import frM4 from '@/assets/doctors-regional/fr-m4.jpg';
import frM5 from '@/assets/doctors-regional/fr-m5.jpg';
import frF1 from '@/assets/doctors-regional/fr-f1.jpg';
import frF2 from '@/assets/doctors-regional/fr-f2.jpg';
import frF3 from '@/assets/doctors-regional/fr-f3.jpg';
import frF4 from '@/assets/doctors-regional/fr-f4.jpg';
import frF5 from '@/assets/doctors-regional/fr-f5.jpg';

import ptM1 from '@/assets/doctors-regional/pt-m1.jpg';
import ptM2 from '@/assets/doctors-regional/pt-m2.jpg';
import ptM3 from '@/assets/doctors-regional/pt-m3.jpg';
import ptM4 from '@/assets/doctors-regional/pt-m4.jpg';
import ptM5 from '@/assets/doctors-regional/pt-m5.jpg';
import ptF1 from '@/assets/doctors-regional/pt-f1.jpg';
import ptF2 from '@/assets/doctors-regional/pt-f2.jpg';
import ptF3 from '@/assets/doctors-regional/pt-f3.jpg';
import ptF4 from '@/assets/doctors-regional/pt-f4.jpg';
import ptF5 from '@/assets/doctors-regional/pt-f5.jpg';

import type { RegionCode } from '@/hooks/useRegion';

const photosByLocale: Record<string, { male: string[]; female: string[] }> = {
  ru: { male: [ruM1, ruM2, ruM3, ruM4, ruM5], female: [ruF1, ruF2, ruF3, ruF4, ruF5] },
  en: { male: [enM1, enM2, enM3, enM4, enM5], female: [enF1, enF2, enF3, enF4, enF5] },
  es: { male: [esM1, esM2, esM3, esM4, esM5], female: [esF1, esF2, esF3, esF4, esF5] },
  de: { male: [deM1, deM2, deM3, deM4, deM5], female: [deF1, deF2, deF3, deF4, deF5] },
  fr: { male: [frM1, frM2, frM3, frM4, frM5], female: [frF1, frF2, frF3, frF4, frF5] },
  pt: { male: [ptM1, ptM2, ptM3, ptM4, ptM5], female: [ptF1, ptF2, ptF3, ptF4, ptF5] },
};

const regionToLocale: Record<RegionCode, string> = {
  ru: 'ru', en: 'en', es: 'es', br: 'pt', mx: 'es', pt: 'pt', de: 'de', fr: 'fr', asia: 'en',
};

// Simple string hash to get a stable, unique index per doctor name
const hashName = (name: string): number => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash) + name.charCodeAt(i);
    hash |= 0; // Convert to 32-bit int
  }
  return Math.abs(hash);
};

export const getRegionalDoctorPhoto = (
  region: RegionCode,
  isFemale: boolean,
  index: number,
  doctorName?: string
): string => {
  const locale = regionToLocale[region] || 'en';
  const photos = photosByLocale[locale] || photosByLocale.en;
  const genderPhotos = isFemale ? photos.female : photos.male;
  // Use name hash if available for unique mapping, fallback to index
  const photoIndex = doctorName ? hashName(doctorName) : index;
  return genderPhotos[photoIndex % genderPhotos.length];
};
