// Testimonial avatar imports organized by locale
import ru1 from '@/assets/testimonials/ru-1.jpg';
import ru2 from '@/assets/testimonials/ru-2.jpg';
import ru3 from '@/assets/testimonials/ru-3.jpg';
import ru4 from '@/assets/testimonials/ru-4.jpg';

import en1 from '@/assets/testimonials/en-1.jpg';
import en2 from '@/assets/testimonials/en-2.jpg';
import en3 from '@/assets/testimonials/en-3.jpg';
import en4 from '@/assets/testimonials/en-4.jpg';

import es1 from '@/assets/testimonials/es-1.jpg';
import es2 from '@/assets/testimonials/es-2.jpg';
import es3 from '@/assets/testimonials/es-3.jpg';
import es4 from '@/assets/testimonials/es-4.jpg';

import de1 from '@/assets/testimonials/de-1.jpg';
import de2 from '@/assets/testimonials/de-2.jpg';
import de3 from '@/assets/testimonials/de-3.jpg';
import de4 from '@/assets/testimonials/de-4.jpg';

import fr1 from '@/assets/testimonials/fr-1.jpg';
import fr2 from '@/assets/testimonials/fr-2.jpg';
import fr3 from '@/assets/testimonials/fr-3.jpg';
import fr4 from '@/assets/testimonials/fr-4.jpg';

import pt1 from '@/assets/testimonials/pt-1.jpg';
import pt2 from '@/assets/testimonials/pt-2.jpg';
import pt3 from '@/assets/testimonials/pt-3.jpg';
import pt4 from '@/assets/testimonials/pt-4.jpg';

const avatarsByLocale: Record<string, string[]> = {
  ru: [ru1, ru2, ru3, ru4],
  en: [en1, en2, en3, en4],
  es: [es1, es2, es3, es4],
  de: [de1, de2, de3, de4],
  fr: [fr1, fr2, fr3, fr4],
  pt: [pt1, pt2, pt3, pt4],
};

export const getTestimonialAvatar = (locale: string, index: number): string => {
  const lang = locale.split('-')[0];
  const avatars = avatarsByLocale[lang] || avatarsByLocale.en;
  return avatars[index] || avatars[0];
};
