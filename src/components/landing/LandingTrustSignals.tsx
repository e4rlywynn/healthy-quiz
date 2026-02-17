import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, Shield, Award, Users, Star, CheckCircle2, Clock, Sparkles, Heart, Activity, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/AppLogo';
import { useRegion } from '@/hooks/useRegion';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';

const LandingTrustSignals = () => {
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
          <h1 className="text-3xl font-bold text-foreground">{t('landing.trustSignals.title', 'Нам доверяют 47 000+ человек')}</h1>
          <p className="text-muted-foreground">{t('landing.trustSignals.subtitle', 'Экспертный подход к здоровью суставов с доказанной эффективностью')}</p>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="grid grid-cols-3 gap-3">
          {[
            { value: '47K+', label: t('landing.trustSignals.stat1', 'пользователей'), icon: Users },
            { value: '4.9', label: t('landing.trustSignals.stat2', 'средний рейтинг'), icon: Star },
            { value: '15+', label: t('landing.trustSignals.stat3', 'лет практики'), icon: Award },
          ].map((s, i) => (
            <div key={i} className="bg-card rounded-xl border border-border p-3 text-center">
              <s.icon className="w-5 h-5 text-primary mx-auto mb-1" />
              <p className="text-xl font-bold text-foreground">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Expert endorsement */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-card rounded-2xl border border-border p-4">
          <div className="flex items-center gap-3 mb-3">
            <img src={doctor.image} alt="" className="w-14 h-14 rounded-xl object-cover border-2 border-primary/20" />
            <div>
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-bold text-foreground">{doctor.name}</p>
                <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-medium">Expert</span>
              </div>
              <p className="text-xs text-muted-foreground">{doctor.title}</p>
              <div className="flex gap-0.5 mt-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}</div>
            </div>
          </div>
          <p className="text-sm text-foreground italic">"{t('landing.trustSignals.expertQuote', 'Каждый план составлен индивидуально. За 15 лет практики я помог тысячам людей вернуть подвижность без хирургии и обезболивающих.')}"</p>
        </motion.div>

        {/* 5 stars */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex items-center justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-7 h-7 fill-amber-400 text-amber-400" />
          ))}
          <span className="ml-2 text-sm font-medium text-foreground">4.9 {t('landing.trustSignals.outOf', 'из')} 5</span>
        </motion.div>

        {/* Trust badges */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex flex-wrap justify-center gap-2">
          {[
            { icon: Shield, text: t('landing.trustSignals.badge1', 'Защита данных') },
            { icon: Award, text: t('landing.trustSignals.badge2', 'Сертифицировано') },
            { icon: CheckCircle2, text: t('landing.trustSignals.badge3', 'Проверено врачами') },
            { icon: Heart, text: t('landing.trustSignals.badge4', 'Без побочных эффектов') },
          ].map((b, i) => (
            <div key={i} className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-muted/50 border border-border text-xs font-medium text-muted-foreground">
              <b.icon className="w-3.5 h-3.5 text-primary" />
              {b.text}
            </div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="space-y-3">
          {[
            { text: t('landing.trustSignals.review1', 'Наконец-то приложение, которое реально помогает! За месяц боли в коленях ушли на 80%.'), name: t('landing.trustSignals.reviewName1', 'Анна К., 52'), days: 3 },
            { text: t('landing.trustSignals.review2', 'Видео от эксперта объяснило всё понятно. План упражнений подобран идеально под мои проблемы.'), name: t('landing.trustSignals.reviewName2', 'Дмитрий П., 48'), days: 7 },
          ].map((r, i) => (
            <div key={i} className="bg-card rounded-xl border border-border p-4">
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                <span className="text-[10px] text-muted-foreground ml-auto">{r.days}d ago</span>
              </div>
              <p className="text-sm text-foreground mb-2">"{r.text}"</p>
              <div className="flex items-center gap-2">
                <img src={getTestimonialAvatar(i18n.language, i)} alt="" className="w-7 h-7 rounded-full object-cover" />
                <span className="text-xs font-medium text-muted-foreground">{r.name}</span>
                <span className="text-[10px] text-primary/70 bg-primary/10 px-2 py-0.5 rounded-full flex items-center gap-1 ml-auto"><CheckCircle2 className="w-2.5 h-2.5" /> {t('landing.verifiedBuyer', 'Verified')}</span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* What's included */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} className="space-y-2">
          <h3 className="text-sm font-bold text-foreground">{t('landing.trustSignals.includedTitle', 'Что входит в бесплатную диагностику:')}</h3>
          {[
            { icon: Activity, text: t('landing.trustSignals.inc1', 'Полный анализ состояния суставов') },
            { icon: Video, text: t('landing.trustSignals.inc2', 'Персональное видео от эксперта') },
            { icon: Heart, text: t('landing.trustSignals.inc3', 'Индивидуальный план восстановления') },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <item.icon className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground">{item.text}</span>
            </div>
          ))}
        </motion.div>

        {/* Online now */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="bg-card rounded-xl border border-border p-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-primary" /></span>
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">{t('landing.trustSignals.online', 'Сейчас онлайн')}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">{t('landing.trustSignals.onlineCount', '247 человек проходят диагностику прямо сейчас')}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.trustSignals.cta', 'Начать бесплатно')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2 flex items-center justify-center gap-1">
            <Clock className="w-3 h-3" /> {t('landing.trustSignals.ctaHint', '2 минуты • Бесплатно • Экспертный анализ')}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingTrustSignals;