import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { 
  ArrowRight, Star, Quote, CheckCircle2, TrendingDown,
  Users, Shield, Award, BadgeCheck, Heart
} from 'lucide-react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import { useRegion } from '@/hooks/useRegion';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props { onContinue?: () => void; }

const testimonials = [
  { 
    nameKey: 'Наталья, 52 года', 
    textKey: 'Через неделю боли почти ушли. Колени перестали хрустеть, могу спокойно подниматься по лестнице. Потрясающий эффект!',
    tagKey: 'Артрит коленей',
    daysAgo: 3,
  },
  { 
    nameKey: 'Андрей, 48 лет', 
    textKey: 'Колено перестало ныть после первых 5 дней. Вернулся к утренним пробежкам — это невероятно! Жалею что не начал раньше.',
    tagKey: 'Спортивная травма',
    daysAgo: 5,
  },
  { 
    nameKey: 'Мария, 61 год', 
    textKey: 'Лучшее средство за последние годы. Пробовала всё — таблетки, мази, уколы. Congelum дал результат за 2 недели. Всем советую!',
    tagKey: 'Остеоартроз',
    daysAgo: 1,
  },
  { 
    nameKey: 'Виктор, 55 лет', 
    textKey: 'Результат на второй день. Нанёс на поясницу вечером — утром проснулся без скованности. Впервые за 3 года!',
    tagKey: 'Боль в пояснице',
    daysAgo: 7,
  },
  { 
    nameKey: 'Елена, 43 года', 
    textKey: 'Муж-хирург сначала скептически отнёсся. Через месяц сам начал рекомендовать своим пациентам. Говорит — наконец-то рабочее средство.',
    tagKey: 'Рекомендация врача',
    daysAgo: 2,
  },
];

export default function CongelumTestimonialWall({ onContinue }: Props) {
  const { t, i18n } = useTranslation();
  const { doctor } = useRegion();

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      {/* Header */}
      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">{t('congelum.testimonialWall.title', 'Истории реальных людей')}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t('congelum.testimonialWall.subtitle', 'Более 50,000 довольных клиентов по всему миру')}</p>
        <div className="flex items-center justify-center gap-1 mt-2">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
          <span className="text-sm font-bold text-foreground ml-1">4.9</span>
          <span className="text-xs text-muted-foreground ml-1">(12,847 {t('congelum.testimonialWall.reviews', 'отзывов')})</span>
        </div>
      </motion.div>

      {/* Product */}
      <motion.div className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border border-border p-4 mb-4 flex justify-center" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-32 object-contain" />
      </motion.div>

      {/* Overall stats */}
      <motion.div className="grid grid-cols-3 gap-2 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
        <div className="bg-primary/10 rounded-xl border border-primary/20 p-2.5 text-center">
          <p className="text-lg font-bold text-primary">97%</p>
          <p className="text-[9px] text-muted-foreground">{t('congelum.testimonialWall.recommend', 'рекомендуют')}</p>
        </div>
        <div className="bg-emerald-500/10 rounded-xl border border-emerald-500/20 p-2.5 text-center">
          <p className="text-lg font-bold text-emerald-600">-91%</p>
          <p className="text-[9px] text-muted-foreground">{t('congelum.testimonialWall.painReduction', 'боли')}</p>
        </div>
        <div className="bg-amber-500/10 rounded-xl border border-amber-500/20 p-2.5 text-center">
          <p className="text-lg font-bold text-amber-600">50K+</p>
          <p className="text-[9px] text-muted-foreground">{t('congelum.testimonialWall.clients', 'клиентов')}</p>
        </div>
      </motion.div>

      {/* Testimonials */}
      <div className="space-y-3 mb-4">
        {testimonials.map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.08 }} className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={getTestimonialAvatar(i18n.language, i % 4)} />
                </Avatar>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-foreground">{t(`congelum.testimonialWall.name${i}`, item.nameKey)}</span>
                    <BadgeCheck className="w-3.5 h-3.5 text-blue-500" />
                  </div>
                  <span className="text-[10px] text-muted-foreground">{item.daysAgo} {t('congelum.testimonialWall.daysAgo', 'дн. назад')} · {t(`congelum.testimonialWall.tag${i}`, item.tagKey)}</span>
                </div>
              </div>
              <div className="flex gap-0.5">{[...Array(5)].map((_, j) => <Star key={j} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}</div>
            </div>
            <p className="text-sm text-foreground leading-relaxed">"{t(`congelum.testimonialWall.text${i}`, item.textKey)}"</p>
          </motion.div>
        ))}
      </div>

      {/* Doctor endorsement */}
      <motion.div className="rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 p-4 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <div className="flex items-center gap-3 mb-2">
          <img src={doctor.image} alt="" className="w-12 h-12 rounded-xl object-cover border-2 border-primary/20" />
          <div>
            <p className="text-sm font-bold text-foreground">{doctor.name}</p>
            <p className="text-xs text-muted-foreground">{doctor.title}</p>
          </div>
        </div>
        <p className="text-sm text-foreground italic">«{t('congelum.testimonialWall.doctorQuote', 'Отзывы моих пациентов подтверждают клинические данные. 97% из них рекомендуют Congelum своим близким.')}»</p>
      </motion.div>

      {/* Trust badges */}
      <motion.div className="flex flex-wrap gap-2 justify-center mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        {[{ icon: Shield, text: t('congelum.testimonialWall.verified', 'Проверенные отзывы') }, { icon: Award, text: 'GMP Certified' }].map((b, i) => (
          <div key={i} className="px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs font-medium text-muted-foreground flex items-center gap-1.5">
            <b.icon className="w-3.5 h-3.5 text-primary" /> {b.text}
          </div>
        ))}
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl">
          <span className="flex items-center gap-2">{t('congelum.testimonialWall.cta', 'Присоединиться к 50,000+')} <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
