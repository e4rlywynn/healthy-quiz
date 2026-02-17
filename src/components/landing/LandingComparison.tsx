import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, Check, X, Star, Clock, Users, Shield, Video, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/AppLogo';
import { useRegion } from '@/hooks/useRegion';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';

const rows = [
  { feature: 'Персональный план восстановления', us: true, them: false },
  { feature: 'Видео-анализ от эксперта', us: true, them: false },
  { feature: 'Онлайн-консультации врачей', us: true, them: false },
  { feature: 'Контроль лекарств и напоминания', us: true, them: false },
  { feature: 'Упражнения с видео-инструкциями', us: true, them: 'partial' },
  { feature: 'Аналитика прогресса здоровья', us: true, them: false },
  { feature: 'Рекомендации по питанию', us: true, them: false },
  { feature: 'Сообщество поддержки', us: true, them: 'partial' },
];

const LandingComparison = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { doctor } = useRegion();

  return (
    <div className="min-h-screen bg-background">
      <header className="px-6 py-4 flex items-center justify-between max-w-md mx-auto">
        <AppLogo size="md" />
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">{t('landing.comparison.title', 'Почему выбирают нас?')}</h1>
          <p className="text-muted-foreground">{t('landing.comparison.subtitle', 'Комплексный подход vs разрозненные решения')}</p>
        </motion.div>

        {/* Comparison table */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-border overflow-hidden">
          <div className="grid grid-cols-[1fr_80px_80px] bg-muted/50 p-3 text-center text-xs font-medium text-muted-foreground">
            <span></span>
            <span className="text-primary font-bold">{t('landing.comparison.us', 'Мы')}</span>
            <span>{t('landing.comparison.others', 'Другие')}</span>
          </div>
          {rows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.06 }}
              className="grid grid-cols-[1fr_80px_80px] p-3 border-t border-border items-center"
            >
              <span className="text-xs text-foreground">{t(`landing.comparison.row${i + 1}`, row.feature)}</span>
              <div className="flex justify-center">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <div className="flex justify-center">
                {row.them === 'partial' ? <span className="text-xs text-muted-foreground">~</span> : <X className="w-5 h-5 text-muted-foreground/25" />}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Expert card */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="bg-card rounded-xl border border-border p-4 flex items-center gap-3">
          <img src={doctor.image} alt="" className="w-12 h-12 rounded-lg object-cover border-2 border-primary/20" />
          <div className="flex-1">
            <p className="text-sm font-bold text-foreground">{doctor.name}</p>
            <p className="text-xs text-muted-foreground">{doctor.title} • 15+ {t('landing.comparison.years', 'лет опыта')}</p>
            <div className="flex items-center gap-1 mt-0.5">
              {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
              <span className="text-[10px] text-muted-foreground ml-1">47K+</span>
            </div>
          </div>
        </motion.div>

        {/* Key advantages */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="bg-primary/5 rounded-xl border border-primary/20 p-4 space-y-2">
          <h3 className="text-sm font-bold text-foreground">{t('landing.comparison.advantagesTitle', 'Наши преимущества:')}</h3>
          {[
            { icon: Video, text: t('landing.comparison.adv1', 'Персональный видео-анализ от эксперта — не шаблонные рекомендации') },
            { icon: Shield, text: t('landing.comparison.adv2', 'Научно обоснованный подход без побочных эффектов') },
            { icon: Users, text: t('landing.comparison.adv3', 'Сообщество 47 000+ людей с аналогичными проблемами') },
          ].map((a, i) => (
            <div key={i} className="flex items-start gap-2">
              <a.icon className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-xs text-foreground">{a.text}</span>
            </div>
          ))}
        </motion.div>

        {/* Mini testimonial */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="flex items-center gap-3 px-1">
          <img src={getTestimonialAvatar(i18n.language, 3)} alt="" className="w-8 h-8 rounded-full object-cover" />
          <p className="text-xs text-muted-foreground italic flex-1">"{t('landing.comparison.testimonial', 'Перепробовала 5 приложений — только здесь получила реальный персональный подход и результат')}"</p>
          <div className="flex gap-0.5">{[...Array(5)].map((_, j) => <Star key={j} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}</div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.comparison.cta', 'Попробовать бесплатно')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2 flex items-center justify-center gap-1">
            <Clock className="w-3 h-3" /> {t('landing.comparison.ctaHint', '2 минуты • Бесплатно • Персональный видео-анализ')}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingComparison;