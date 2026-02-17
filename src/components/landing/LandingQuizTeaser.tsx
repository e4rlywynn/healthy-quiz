import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, ClipboardList, Clock, BarChart3, UserCheck, Video, Star, CheckCircle2, Shield, Users, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/AppLogo';
import { useRegion } from '@/hooks/useRegion';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';

const steps = [
  { icon: ClipboardList, titleKey: 'Ответьте на вопросы о здоровье', descKey: 'Пол, возраст, проблемные зоны, симптомы, образ жизни' },
  { icon: BarChart3, titleKey: 'Получите экспертный анализ', descKey: 'Персональные рекомендации от специалиста по вашей ситуации' },
  { icon: UserCheck, titleKey: 'Следуйте персональному плану', descKey: 'Упражнения, питание, контроль прогресса — всё в одном приложении' },
];

const LandingQuizTeaser = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { doctor } = useRegion();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between max-w-md mx-auto w-full">
        <AppLogo size="md" />
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto flex-1 flex flex-col justify-center space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-3">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center relative">
            <ClipboardList className="w-10 h-10 text-primary" />
            <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">{t('landing.quizTeaser.free', 'FREE')}</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">{t('landing.quizTeaser.title', 'Пройдите тест здоровья суставов')}</h1>
          <p className="text-muted-foreground">{t('landing.quizTeaser.desc', 'Узнайте состояние ваших суставов и получите персональные рекомендации от эксперта')}</p>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {t('landing.quizTeaser.time', '2 минуты')}</span>
            <span className="flex items-center gap-1"><Video className="w-4 h-4" /> {t('landing.quizTeaser.video', 'Экспертный анализ')}</span>
          </div>
        </motion.div>

        {/* Expert card */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-card rounded-2xl border border-border p-4 flex items-center gap-3">
          <img src={doctor.image} alt="" className="w-14 h-14 rounded-xl object-cover border-2 border-primary/20" />
          <div className="flex-1">
            <p className="text-sm font-bold text-foreground">{doctor.name}</p>
            <p className="text-xs text-muted-foreground">{doctor.title}</p>
            <div className="flex items-center gap-1 mt-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
              <span className="text-[10px] text-muted-foreground ml-1">47K+ клиентов</span>
            </div>
          </div>
        </motion.div>

        <div className="space-y-4">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.12 }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 relative">
                <s.icon className="w-5 h-5 text-primary" />
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">{i + 1}</span>
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{t(`landing.quizTeaser.stepTitle${i + 1}`, s.titleKey)}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{t(`landing.quizTeaser.stepDesc${i + 1}`, s.descKey)}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* What the test covers */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="bg-muted/50 rounded-xl border border-border p-4">
          <h3 className="text-sm font-bold text-foreground mb-2">{t('landing.quizTeaser.coversTitle', 'Тест оценит:')}</h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              t('landing.quizTeaser.covers1', 'Состояние суставов'),
              t('landing.quizTeaser.covers2', 'Уровень боли'),
              t('landing.quizTeaser.covers3', 'Подвижность'),
              t('landing.quizTeaser.covers4', 'Образ жизни'),
              t('landing.quizTeaser.covers5', 'Факторы риска'),
              t('landing.quizTeaser.covers6', 'План лечения'),
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span className="text-xs text-foreground">{text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Mini testimonial */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="flex items-center gap-3 px-1">
          <img src={getTestimonialAvatar(i18n.language, 2)} alt="" className="w-8 h-8 rounded-full object-cover" />
          <p className="text-xs text-muted-foreground italic flex-1">"{t('landing.quizTeaser.miniTestimonial', 'Тест занял 2 минуты, а экспертный анализ открыл глаза на проблему')}"</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.quizTeaser.cta', 'Начать бесплатный тест')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3 flex items-center justify-center gap-2">
            <Shield className="w-3 h-3" /> {t('landing.quizTeaser.ctaHint', 'Бесплатно • Анонимно • Без регистрации')}
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-primary" /></span>
          <Users className="w-3 h-3" /> {t('landing.quizTeaser.online', '312 человек проходят тест прямо сейчас')}
        </motion.div>
      </div>
    </div>
  );
};

export default LandingQuizTeaser;