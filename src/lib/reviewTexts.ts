import { getConsultationAvatar, getConsultationReviewerName } from '@/lib/consultationAvatars';
import type { RegionCode } from '@/hooks/useRegion';

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  helpful: number;
}

const regionToLocale: Record<RegionCode, string> = {
  ru: 'ru', en: 'en', es: 'es', br: 'pt', mx: 'es', pt: 'pt', de: 'de', fr: 'fr', asia: 'en',
};

const reviewTexts: Record<RegionCode, Record<string, { text: string; date: string; rating: number; helpful: number }[]>> = {
  ru: {
    cardiology: [
      { text: 'После обследования выявили проблему с давлением, которую не замечали другие врачи. Назначенное лечение помогло уже через неделю.', date: '3 дня назад', rating: 5, helpful: 18 },
      { text: 'Очень внимательный кардиолог. Прошёл полное обследование сердца, все объяснили понятным языком.', date: '1 неделю назад', rating: 5, helpful: 14 },
      { text: 'Хороший специалист, помогла разобраться с аритмией. Единственное — долго ждала результаты ЭКГ.', date: '2 недели назад', rating: 4, helpful: 7 },
    ],
    neurology: [
      { text: 'Мучилась мигренями годами, этот невролог наконец-то поставил правильный диагноз и подобрал лечение!', date: '2 дня назад', rating: 5, helpful: 25 },
      { text: 'Обратился с болями в шее. Врач нашёл защемление нерва и назначил эффективную терапию.', date: '5 дней назад', rating: 5, helpful: 16 },
    ],
    general: [
      { text: 'Замечательный врач! Очень внимательно выслушала, назначила все необходимые анализы.', date: '1 день назад', rating: 5, helpful: 14 },
      { text: 'Обратился с простудой, врач назначил эффективное лечение. Уже через 3 дня чувствовал себя отлично!', date: '4 дня назад', rating: 5, helpful: 11 },
    ],
  },
  en: {
    cardiology: [
      { text: 'Found a blood pressure issue that other doctors missed. The treatment worked within a week.', date: '3 days ago', rating: 5, helpful: 18 },
      { text: 'Very attentive cardiologist. Complete heart exam, everything explained clearly.', date: '1 week ago', rating: 5, helpful: 14 },
    ],
    neurology: [
      { text: 'Suffered from migraines for years, this neurologist finally gave me the right diagnosis and treatment!', date: '2 days ago', rating: 5, helpful: 25 },
    ],
    general: [
      { text: 'Wonderful doctor! Very attentive, ordered all necessary tests.', date: '1 day ago', rating: 5, helpful: 14 },
    ],
  },
  es: {
    cardiology: [
      { text: 'Encontró un problema de presión que otros médicos no detectaron. El tratamiento funcionó en una semana.', date: 'hace 3 días', rating: 5, helpful: 18 },
      { text: 'Cardiólogo muy atento. Examen cardíaco completo, todo explicado claramente.', date: 'hace 1 semana', rating: 5, helpful: 14 },
    ],
    general: [
      { text: '¡Médico maravilloso! Muy atento, ordenó todas las pruebas necesarias.', date: 'hace 1 día', rating: 5, helpful: 14 },
    ],
  },
  br: {
    cardiology: [
      { text: 'Encontrou um problema de pressão que outros médicos não detectaram. O tratamento funcionou em uma semana.', date: 'há 3 dias', rating: 5, helpful: 18 },
    ],
    general: [
      { text: 'Médico maravilhoso! Muito atencioso, solicitou todos os exames necessários.', date: 'há 1 dia', rating: 5, helpful: 14 },
    ],
  },
  mx: {
    cardiology: [
      { text: 'Encontró un problema de presión que otros médicos no detectaron. ¡Excelente servicio!', date: 'hace 3 días', rating: 5, helpful: 18 },
    ],
    general: [
      { text: '¡Médico increíble! Muy profesional y amable.', date: 'hace 1 día', rating: 5, helpful: 14 },
    ],
  },
  pt: {
    cardiology: [
      { text: 'Encontrou um problema de pressão que outros médicos não detectaram. Excelente serviço!', date: 'há 3 dias', rating: 5, helpful: 18 },
    ],
    general: [
      { text: 'Médico maravilhoso! Muito profissional e atencioso.', date: 'há 1 dia', rating: 5, helpful: 14 },
    ],
  },
  de: {
    cardiology: [
      { text: 'Ein Blutdruckproblem gefunden, das andere Ärzte übersehen haben. Exzellenter Service!', date: 'vor 3 Tagen', rating: 5, helpful: 18 },
    ],
    general: [
      { text: 'Wunderbarer Arzt! Sehr professionell und aufmerksam.', date: 'vor 1 Tag', rating: 5, helpful: 14 },
    ],
  },
  fr: {
    cardiology: [
      { text: 'A trouvé un problème de tension que d\'autres médecins avaient manqué. Excellent service!', date: 'il y a 3 jours', rating: 5, helpful: 18 },
    ],
    general: [
      { text: 'Médecin merveilleux! Très professionnel et attentif.', date: 'il y a 1 jour', rating: 5, helpful: 14 },
    ],
  },
  asia: {
    cardiology: [
      { text: 'Found a blood pressure issue that other doctors missed. Excellent service!', date: '3 days ago', rating: 5, helpful: 18 },
    ],
    general: [
      { text: 'Wonderful doctor! Very professional and attentive.', date: '1 day ago', rating: 5, helpful: 14 },
    ],
  },
};

export const getRegionalReviews = (region: RegionCode, category: string): Review[] => {
  const texts = reviewTexts[region] || reviewTexts.en;
  const categoryTexts = texts[category] || texts.general || [];
  const locale = regionToLocale[region] || 'en';

  return categoryTexts.map((t, i) => ({
    id: String(i + 1),
    author: getConsultationReviewerName(locale, i),
    avatar: getConsultationAvatar(locale, i),
    rating: t.rating,
    date: t.date,
    text: t.text,
    helpful: t.helpful,
  }));
};

export const getReviewsForDoctor = (specName: string, region: RegionCode): Review[] => {
  const name = specName.toLowerCase();
  if (name.includes('кардио') || name.includes('cardio')) return getRegionalReviews(region, 'cardiology');
  if (name.includes('невро') || name.includes('neuro')) return getRegionalReviews(region, 'neurology');
  return getRegionalReviews(region, 'general');
};
