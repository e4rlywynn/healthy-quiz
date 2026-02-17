import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { 
  ArrowRight, CheckCircle2, Star, Shield, Award,
  TrendingDown, TrendingUp, Quote, Zap, Leaf, Heart
} from 'lucide-react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import { useRegion } from '@/hooks/useRegion';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props { onContinue?: () => void; }

export default function CongelumMinimalist({ onContinue }: Props) {
  const { t, i18n } = useTranslation();
  const { doctor } = useRegion();

  const keyPoints = [
    { icon: Zap, text: t('congelum.minimalist.point1', 'Облегчение боли с первого применения') },
    { icon: Leaf, text: t('congelum.minimalist.point2', '100% натуральный состав без побочных эффектов') },
    { icon: Shield, text: t('congelum.minimalist.point3', 'Клинически доказано: -91% боли за 30 дней') },
    { icon: Heart, text: t('congelum.minimalist.point4', '97% пациентов рекомендуют своим близким') },
    { icon: Award, text: t('congelum.minimalist.point5', 'GMP и ISO 9001 сертификация качества') },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24 items-center justify-start">
      {/* Clean hero */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm space-y-5 pt-2">
        {/* Product */}
        <div className="flex justify-center">
          <img src={congelumBoxTube} alt="Congelum" className="h-44 object-contain" />
        </div>

        {/* Title */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground tracking-tight">CONGELUM</h1>
          <p className="text-muted-foreground text-sm mt-1">{t('congelum.minimalist.tagline', 'Профессиональное средство для здоровья суставов')}</p>
        </div>

        {/* Key metrics — clean and minimal */}
        <motion.div className="flex justify-center gap-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">-91%</p>
            <p className="text-[10px] text-muted-foreground">{t('congelum.minimalist.painLabel', 'боли')}</p>
          </div>
          <div className="w-px bg-border" />
          <div className="text-center">
            <p className="text-2xl font-bold text-emerald-600">97%</p>
            <p className="text-[10px] text-muted-foreground">{t('congelum.minimalist.effectLabel', 'эффективность')}</p>
          </div>
          <div className="w-px bg-border" />
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">50K+</p>
            <p className="text-[10px] text-muted-foreground">{t('congelum.minimalist.clientsLabel', 'клиентов')}</p>
          </div>
        </motion.div>

        {/* Key points */}
        <div className="space-y-2.5">
          {keyPoints.map((point, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08 }} className="flex items-center gap-3">
              <point.icon className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground">{point.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Doctor mini card */}
        <motion.div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          <img src={doctor.image} alt="" className="w-10 h-10 rounded-lg object-cover border border-primary/20" />
          <div className="flex-1">
            <p className="text-xs font-bold text-foreground">{doctor.name}</p>
            <p className="text-[10px] text-muted-foreground italic">«{t('congelum.minimalist.doctorQuote', 'Единственное средство, которое я рекомендую без колебаний')}»</p>
          </div>
          <div className="flex gap-0.5">{[...Array(5)].map((_, j) => <Star key={j} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}</div>
        </motion.div>

        {/* Single testimonial */}
        <motion.div className="rounded-xl bg-card border border-border p-3.5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          <p className="text-sm text-foreground italic mb-2">"{t('congelum.minimalist.testimonial', 'Результат через неделю — боль ушла, подвижность вернулась. Простое и эффективное средство.')}"</p>
          <div className="flex items-center gap-2">
            <Avatar className="w-6 h-6"><AvatarImage src={getTestimonialAvatar(i18n.language, 0)} /></Avatar>
            <span className="text-xs text-muted-foreground">{t('congelum.minimalist.testimonialAuthor', 'Андрей, 48 лет')}</span>
            <div className="flex gap-0.5 ml-auto">{[...Array(5)].map((_, j) => <Star key={j} className="w-2 h-2 fill-amber-400 text-amber-400" />)}</div>
          </div>
        </motion.div>

        {/* Trust badges inline */}
        <motion.div className="flex justify-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          {['ISO 9001', 'GMP', 'FDA'].map((text, i) => (
            <span key={i} className="text-[10px] text-muted-foreground font-medium px-2 py-1 rounded bg-muted/50 border border-border">{text}</span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl">
          <span className="flex items-center gap-2">{t('congelum.minimalist.cta', 'Узнать больше')} <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
