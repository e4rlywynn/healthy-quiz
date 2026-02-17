import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { 
  ArrowRight, MoveRight, TrendingDown, TrendingUp, Star, Quote,
  CheckCircle2, Calendar, Users, Shield, Award
} from 'lucide-react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import { useRegion } from '@/hooks/useRegion';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';
import CongelumPersonalBadge from './CongelumPersonalBadge';

interface Props { onContinue?: () => void; }

export default function CongelumBeforeAfter({ onContinue }: Props) {
  const { t, i18n } = useTranslation();
  const { doctor } = useRegion();

  const comparisons = [
    { before: '😣 ' + t('congelum.beforeAfter.pain', 'Боль при движении'), after: '😊 ' + t('congelum.beforeAfter.freedom', 'Свобода движения') },
    { before: '😴 ' + t('congelum.beforeAfter.stiffness', 'Скованность по утрам'), after: '⚡ ' + t('congelum.beforeAfter.energy', 'Бодрое пробуждение') },
    { before: '🚶 ' + t('congelum.beforeAfter.limited', 'Ограниченная активность'), after: '🏃 ' + t('congelum.beforeAfter.full', 'Полная подвижность') },
    { before: '💊 ' + t('congelum.beforeAfter.pills', 'Зависимость от таблеток'), after: '🌿 ' + t('congelum.beforeAfter.natural', 'Натуральное решение') },
    { before: '😔 ' + t('congelum.beforeAfter.sleepless', 'Бессонные ночи от боли'), after: '😴 ' + t('congelum.beforeAfter.restful', 'Крепкий здоровый сон') },
  ];

  const timeline = [
    { day: t('congelum.beforeAfter.day3', 'День 3'), text: t('congelum.beforeAfter.day3Text', 'Первое облегчение, уменьшение отёка'), emoji: '🟡' },
    { day: t('congelum.beforeAfter.week1', 'Неделя 1'), text: t('congelum.beforeAfter.week1Text', 'Снижение боли на 40%, улучшение сна'), emoji: '🟢' },
    { day: t('congelum.beforeAfter.week2', 'Неделя 2'), text: t('congelum.beforeAfter.week2Text', 'Восстановление подвижности суставов'), emoji: '🟢' },
    { day: t('congelum.beforeAfter.day30', 'День 30'), text: t('congelum.beforeAfter.day30Text', 'Полное восстановление, -91% боли'), emoji: '🏆' },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <CongelumPersonalBadge variant="before_after" />

      <motion.div className="text-center mb-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground mb-1">{t('congelum.beforeAfter.title', 'Ваша жизнь до и после Congelum')}</h1>
        <p className="text-sm text-muted-foreground">{t('congelum.beforeAfter.subtitle', 'Реальные изменения, которые вы почувствуете')}</p>
      </motion.div>

      <motion.div className="rounded-2xl bg-gradient-to-br from-muted/50 to-accent/20 border border-border p-5 mb-5 flex justify-center" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-32 object-contain drop-shadow-lg" />
      </motion.div>

      {/* Before/After */}
      <div className="mb-5">
        <div className="grid grid-cols-[1fr_auto_1fr] gap-1 mb-2 px-1">
          <span className="text-[10px] font-semibold text-destructive/60 uppercase tracking-wider">{t('congelum.beforeAfter.beforeLabel', 'До')}</span>
          <span />
          <span className="text-[10px] font-semibold text-primary uppercase tracking-wider">{t('congelum.beforeAfter.afterLabel', 'После')}</span>
        </div>
        <div className="space-y-2">
          {comparisons.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.07 }} className="flex items-center gap-2 bg-card rounded-xl border border-border p-3">
              <span className="flex-1 text-sm text-destructive/70 line-through decoration-destructive/20">{c.before}</span>
              <MoveRight className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="flex-1 text-sm text-primary font-medium">{c.after}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <motion.div className="grid grid-cols-3 gap-2 mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
        <div className="bg-primary/10 rounded-xl border border-primary/20 p-3 text-center">
          <TrendingDown className="w-4 h-4 text-primary mx-auto mb-1" />
          <p className="text-lg font-bold text-primary">-91%</p>
          <p className="text-[9px] text-muted-foreground">{t('congelum.beforeAfter.painStat', 'боли')}</p>
        </div>
        <div className="bg-emerald-500/10 rounded-xl border border-emerald-500/20 p-3 text-center">
          <TrendingUp className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-emerald-600">+533%</p>
          <p className="text-[9px] text-muted-foreground">{t('congelum.beforeAfter.mobilityStat', 'подвижность')}</p>
        </div>
        <div className="bg-amber-500/10 rounded-xl border border-amber-500/20 p-3 text-center">
          <Users className="w-4 h-4 text-amber-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-amber-600">50K+</p>
          <p className="text-[9px] text-muted-foreground">{t('congelum.beforeAfter.clientsStat', 'довольных')}</p>
        </div>
      </motion.div>

      {/* Timeline */}
      <motion.div className="mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <h3 className="font-bold text-foreground mb-3 flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4 text-primary" />
          {t('congelum.beforeAfter.timelineTitle', 'Путь к результату')}
        </h3>
        <div className="relative pl-6 space-y-2.5">
          <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-amber-400 via-emerald-400 to-primary rounded" />
          {timeline.map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.08 }} className="relative">
              <span className="absolute -left-[18px] text-sm">{step.emoji}</span>
              <div className="bg-card rounded-xl border border-border p-3">
                <p className="text-xs font-bold text-primary">{step.day}</p>
                <p className="text-sm text-foreground">{step.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Doctor */}
      <motion.div className="rounded-2xl bg-primary/5 border border-primary/20 p-4 mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        <div className="flex items-center gap-3">
          <img src={doctor.image} alt="" className="w-11 h-11 rounded-xl object-cover border-2 border-primary/20" />
          <div className="flex-1">
            <p className="text-sm font-bold text-foreground">{doctor.name}</p>
            <p className="text-xs text-muted-foreground">{doctor.title}</p>
            <p className="text-xs text-foreground mt-1 italic">«{t('congelum.beforeAfter.doctorQuote', 'Мои пациенты отмечают улучшение уже на 3-й день применения Congelum.')}»</p>
          </div>
        </div>
      </motion.div>

      {/* Testimonial */}
      <motion.div className="rounded-2xl bg-card border border-border p-4 mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
        <Quote className="w-4 h-4 text-primary/20 mb-2" />
        <p className="text-sm text-foreground italic mb-2">"{t('congelum.beforeAfter.testimonial', 'Раньше не могла подняться по лестнице без боли. Через 2 недели с Congelum — бегаю с внуками!')}"</p>
        <div className="flex items-center gap-2">
          <Avatar className="w-7 h-7 border border-border"><AvatarImage src={getTestimonialAvatar(i18n.language, 2)} /></Avatar>
          <span className="text-xs font-medium text-muted-foreground">{t('congelum.beforeAfter.testimonialAuthor', 'Елена, 56 лет')}</span>
          <div className="flex gap-0.5 ml-auto">{[...Array(5)].map((_, j) => <Star key={j} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}</div>
        </div>
      </motion.div>

      {/* Trust */}
      <motion.div className="flex flex-wrap gap-2 justify-center mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
        {[{ icon: Shield, text: t('congelum.beforeAfter.guarantee', '30-дневная гарантия') }, { icon: Award, text: t('congelum.beforeAfter.certified', 'GMP сертификат') }].map((b, i) => (
          <div key={i} className="px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs font-medium text-muted-foreground flex items-center gap-1.5">
            <b.icon className="w-3.5 h-3.5 text-primary" /> {b.text}
          </div>
        ))}
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg">
          <span className="flex items-center gap-2">{t('congelum.beforeAfter.cta', 'Начать трансформацию')} <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
