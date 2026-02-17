import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, MoveRight, Star, CheckCircle2, Users, Sparkles, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/AppLogo';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';

const comparisons = [
  { before: '😣', after: '😊', beforeKey: 'Постоянная боль в суставах', afterKey: 'Свобода движения без боли' },
  { before: '😴', after: '⚡', beforeKey: 'Скованность по утрам', afterKey: 'Бодрое пробуждение без дискомфорта' },
  { before: '🛋️', after: '🏃', beforeKey: 'Сидячий образ жизни', afterKey: 'Активные прогулки и спорт' },
  { before: '💊', after: '🌿', beforeKey: 'Зависимость от обезболивающих', afterKey: 'Естественное восстановление' },
];

const LandingBeforeAfter = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <header className="px-6 py-4 flex items-center justify-between max-w-md mx-auto">
        <AppLogo size="md" />
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-3">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            {t('landing.beforeAfter.badge', 'Результаты 47 000+ клиентов')}
          </motion.div>
          <h1 className="text-3xl font-bold text-foreground">{t('landing.beforeAfter.title', 'Ваша жизнь до и после программы')}</h1>
          <p className="text-muted-foreground">{t('landing.beforeAfter.subtitle', 'Реальные изменения за 30 дней по персональному плану')}</p>
        </motion.div>

        <div className="space-y-3">
          {comparisons.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.12 }}
              className="flex items-center gap-3 bg-card rounded-2xl border border-border p-4"
            >
              <div className="flex-1 text-center">
                <span className="text-2xl block mb-1">{c.before}</span>
                <p className="text-[11px] text-destructive/80 font-medium leading-tight">{t(`landing.beforeAfter.b${i}`, c.beforeKey)}</p>
              </div>
              <MoveRight className="w-6 h-6 text-primary flex-shrink-0" />
              <div className="flex-1 text-center">
                <span className="text-2xl block mb-1">{c.after}</span>
                <p className="text-[11px] text-primary font-medium leading-tight">{t(`landing.beforeAfter.a${i}`, c.afterKey)}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="grid grid-cols-3 gap-2">
          {[
            { value: '-91%', label: t('landing.beforeAfter.statPain', 'снижение боли') },
            { value: '+533%', label: t('landing.beforeAfter.statMobility', 'мобильность') },
            { value: '94%', label: t('landing.beforeAfter.statSatisfied', 'довольны') },
          ].map((s, i) => (
            <div key={i} className="bg-primary/10 rounded-xl border border-primary/20 p-3 text-center">
              <p className="text-xl font-bold text-primary">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Testimonial */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
          </div>
          <p className="text-sm text-foreground italic mb-2">"{t('landing.beforeAfter.testimonialText', 'Не верила, что за месяц что-то изменится. Но боли в спине практически исчезли. Теперь прохожу 5 км каждый день без дискомфорта!')}"</p>
          <div className="flex items-center gap-2">
            <img src={getTestimonialAvatar(i18n.language, 1)} alt="" className="w-8 h-8 rounded-full object-cover" />
            <div>
              <p className="text-xs font-semibold text-foreground">{t('landing.beforeAfter.testimonialName', 'Ольга, 58 лет')}</p>
              <span className="text-[10px] text-primary/70 flex items-center gap-1"><CheckCircle2 className="w-2.5 h-2.5" /> {t('landing.verifiedBuyer', 'Verified')}</span>
            </div>
          </div>
        </motion.div>

        {/* What you get */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="space-y-2">
          <h3 className="text-sm font-bold text-foreground">{t('landing.beforeAfter.whatYouGet', 'Что вы получите:')}</h3>
          {[
            t('landing.beforeAfter.get1', 'Персональный видео-анализ от эксперта с 15+ лет опыта'),
            t('landing.beforeAfter.get2', 'Индивидуальный план упражнений и питания'),
            t('landing.beforeAfter.get3', 'Ежедневные задания с отслеживанием прогресса'),
            t('landing.beforeAfter.get4', 'Консультации с врачами-специалистами'),
          ].map((text, i) => (
            <div key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-sm text-foreground">{text}</span>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.beforeAfter.cta', 'Начать трансформацию')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2 flex items-center justify-center gap-1"><Clock className="w-3 h-3" /> {t('landing.beforeAfter.ctaHint', 'Бесплатный тест за 2 минуты')}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingBeforeAfter;