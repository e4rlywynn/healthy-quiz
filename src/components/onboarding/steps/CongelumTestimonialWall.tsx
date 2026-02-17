import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Star, Quote } from 'lucide-react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props { onContinue?: () => void; }

const testimonials = [
  { name: 'Наталья, 52', text: 'Через неделю боли почти ушли. Потрясающий эффект!' },
  { name: 'Андрей, 48', text: 'Колено перестало ныть. Наконец-то могу бегать!' },
  { name: 'Мария, 61', text: 'Лучшее средство за последние годы. Всем советую.' },
  { name: 'Виктор, 55', text: 'Результат на второй день. Не ожидал такого!' },
];

export default function CongelumTestimonialWall({ onContinue }: Props) {
  const { i18n } = useTranslation();

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Отзывы пациентов</h1>
        <div className="flex items-center justify-center gap-1 mt-1">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
          <span className="text-sm text-muted-foreground ml-1">4.9</span>
        </div>
      </motion.div>

      <motion.div className="flex justify-center mb-4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-32 object-contain" />
      </motion.div>

      <div className="space-y-3 mb-5">
        {testimonials.map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="bg-card rounded-xl border border-border p-4">
            <Quote className="w-4 h-4 text-primary/20 mb-2" />
            <p className="text-sm text-foreground italic mb-2">"{t.text}"</p>
            <div className="flex items-center gap-2">
              <Avatar className="w-7 h-7"><AvatarImage src={getTestimonialAvatar(i18n.language, i)} /></Avatar>
              <span className="text-xs font-medium text-muted-foreground">{t.name}</span>
              <div className="flex gap-0.5 ml-auto">{[...Array(5)].map((_, j) => <Star key={j} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl">
          <span className="flex items-center gap-2">Попробовать <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
