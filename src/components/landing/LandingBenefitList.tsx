import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, Heart, Activity, Brain, Shield, Salad, Moon, CheckCircle2, Star, Users, Clock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/AppLogo';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';

const benefits = [
  { icon: Heart, color: 'text-rose-500 bg-rose-500/10', titleKey: 'painRelief', descKey: 'painReliefDesc' },
  { icon: Activity, color: 'text-emerald-500 bg-emerald-500/10', titleKey: 'mobility', descKey: 'mobilityDesc' },
  { icon: Brain, color: 'text-violet-500 bg-violet-500/10', titleKey: 'expertPlan', descKey: 'expertPlanDesc' },
  { icon: Shield, color: 'text-blue-500 bg-blue-500/10', titleKey: 'noSideEffects', descKey: 'noSideEffectsDesc' },
  { icon: Salad, color: 'text-amber-500 bg-amber-500/10', titleKey: 'nutrition', descKey: 'nutritionDesc' },
  { icon: Moon, color: 'text-indigo-500 bg-indigo-500/10', titleKey: 'sleepQuality', descKey: 'sleepQualityDesc' },
];

const LandingBenefitList = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <header className="px-6 py-4 flex items-center justify-between max-w-md mx-auto">
        <AppLogo size="md" />
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-3">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            {t('landing.freeBadge', 'Бесплатная диагностика')}
          </motion.div>
          <h1 className="text-3xl font-bold text-foreground">{t('landing.benefitList.title', '6 причин начать заботиться о суставах сегодня')}</h1>
          <p className="text-muted-foreground">{t('landing.benefitList.subtitle', 'Персональный план восстановления на основе экспертного анализа')}</p>
        </motion.div>

        {/* Stats bar */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="grid grid-cols-3 gap-2">
          {[
            { value: '47K+', label: t('landing.benefitList.statClients', 'клиентов') },
            { value: '94%', label: t('landing.benefitList.statResult', 'видят результат') },
            { value: '15+', label: t('landing.benefitList.statExperts', 'лет опыта') },
          ].map((s, i) => (
            <div key={i} className="bg-card rounded-xl border border-border p-2.5 text-center">
              <p className="text-lg font-bold text-foreground">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-2 gap-3">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="bg-card rounded-2xl border border-border p-4 space-y-2"
            >
              <div className={`w-12 h-12 rounded-xl ${b.color.split(' ')[1]} flex items-center justify-center mx-auto`}>
                <b.icon className={`w-6 h-6 ${b.color.split(' ')[0]}`} />
              </div>
              <p className="text-sm font-semibold text-foreground text-center">{t(`landing.benefitList.${b.titleKey}`, b.titleKey)}</p>
              <p className="text-[11px] text-muted-foreground text-center leading-tight">{t(`landing.benefitList.${b.descKey}`, b.descKey)}</p>
            </motion.div>
          ))}
        </div>

        {/* Mini testimonial */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-start gap-3">
            <img src={getTestimonialAvatar(i18n.language, 0)} alt="" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
            <div className="flex-1">
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-sm text-foreground italic">"{t('landing.benefitList.testimonial', 'За 2 недели боль в коленях уменьшилась на 80%. Наконец-то могу гулять без ограничений!')}"</p>
              <p className="text-xs text-muted-foreground mt-1">{t('landing.benefitList.testimonialAuthor', 'Елена, 54 года')}</p>
            </div>
          </div>
        </motion.div>

        {/* How it works */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="space-y-3">
          <h3 className="text-lg font-bold text-foreground text-center">{t('landing.benefitList.howTitle', 'Как это работает')}</h3>
          {[
            { step: '1', text: t('landing.benefitList.step1', 'Пройдите бесплатный тест здоровья — 2 минуты') },
            { step: '2', text: t('landing.benefitList.step2', 'Получите персональный анализ и видео от эксперта') },
            { step: '3', text: t('landing.benefitList.step3', 'Следуйте плану и отслеживайте прогресс') },
          ].map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">{s.step}</div>
              <p className="text-sm text-foreground">{s.text}</p>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.benefitList.cta', 'Получить персональный план')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3">{t('landing.benefitList.ctaHint', 'Бесплатно • 2 минуты • Видео-анализ от эксперта')}</p>
        </motion.div>

        {/* Online now */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-primary" /></span>
          <Users className="w-3 h-3" />
          {t('landing.benefitList.onlineNow', '247 человек проходят диагностику прямо сейчас')}
        </motion.div>
      </div>
    </div>
  );
};

export default LandingBenefitList;