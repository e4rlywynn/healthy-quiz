// Regional doctor photos - unique per locale, separate from all other avatars
import ruM1 from '@/assets/doctors-regional/ru-m1.jpg';
import ruM2 from '@/assets/doctors-regional/ru-m2.jpg';
import ruM3 from '@/assets/doctors-regional/ru-m3.jpg';
import ruF1 from '@/assets/doctors-regional/ru-f1.jpg';
import ruF2 from '@/assets/doctors-regional/ru-f2.jpg';

import enM1 from '@/assets/doctors-regional/en-m1.jpg';
import enM2 from '@/assets/doctors-regional/en-m2.jpg';
import enM3 from '@/assets/doctors-regional/en-m3.jpg';
import enF1 from '@/assets/doctors-regional/en-f1.jpg';
import enF2 from '@/assets/doctors-regional/en-f2.jpg';

import esM1 from '@/assets/doctors-regional/es-m1.jpg';
import esM2 from '@/assets/doctors-regional/es-m2.jpg';
import esM3 from '@/assets/doctors-regional/es-m3.jpg';
import esF1 from '@/assets/doctors-regional/es-f1.jpg';
import esF2 from '@/assets/doctors-regional/es-f2.jpg';

import deM1 from '@/assets/doctors-regional/de-m1.jpg';
import deM2 from '@/assets/doctors-regional/de-m2.jpg';
import deM3 from '@/assets/doctors-regional/de-m3.jpg';
import deF1 from '@/assets/doctors-regional/de-f1.jpg';
import deF2 from '@/assets/doctors-regional/de-f2.jpg';

import frM1 from '@/assets/doctors-regional/fr-m1.jpg';
import frM2 from '@/assets/doctors-regional/fr-m2.jpg';
import frM3 from '@/assets/doctors-regional/fr-m3.jpg';
import frF1 from '@/assets/doctors-regional/fr-f1.jpg';
import frF2 from '@/assets/doctors-regional/fr-f2.jpg';

import ptM1 from '@/assets/doctors-regional/pt-m1.jpg';
import ptM2 from '@/assets/doctors-regional/pt-m2.jpg';
import ptM3 from '@/assets/doctors-regional/pt-m3.jpg';
import ptF1 from '@/assets/doctors-regional/pt-f1.jpg';
import ptF2 from '@/assets/doctors-regional/pt-f2.jpg';

import type { RegionCode } from '@/hooks/useRegion';

const photosByLocale: Record<string, { male: string[]; female: string[] }> = {
  ru: { male: [ruM1, ruM2, ruM3], female: [ruF1, ruF2] },
  en: { male: [enM1, enM2, enM3], female: [enF1, enF2] },
  es: { male: [esM1, esM2, esM3], female: [esF1, esF2] },
  de: { male: [deM1, deM2, deM3], female: [deF1, deF2] },
  fr: { male: [frM1, frM2, frM3], female: [frF1, frF2] },
  pt: { male: [ptM1, ptM2, ptM3], female: [ptF1, ptF2] },
};

const regionToLocale: Record<RegionCode, string> = {
  ru: 'ru', en: 'en', es: 'es', br: 'pt', mx: 'es', pt: 'pt', de: 'de', fr: 'fr', asia: 'en',
};

export const getRegionalDoctorPhoto = (
  region: RegionCode,
  isFemale: boolean,
  index: number
): string => {
  const locale = regionToLocale[region] || 'en';
  const photos = photosByLocale[locale] || photosByLocale.en;
  const genderPhotos = isFemale ? photos.female : photos.male;
  return genderPhotos[index % genderPhotos.length];
};
