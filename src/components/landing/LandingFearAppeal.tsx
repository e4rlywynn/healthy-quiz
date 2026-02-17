import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, AlertTriangle, Check, Clock, Users, Star, TrendingDown, Activity, Shield, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/AppLogo';
import { useRegion } from '@/hooks/useRegion';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';

const LandingFearAppeal = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { doctor } = useRegion();

  const risks = [
    { emoji: '⚠️', title: t('landing.fearAppeal.riskTitle1', 'Хроническое воспаление'), desc: t('landing.fearAppeal.riskDesc1', 'Без лечения боль в суставах переходит в хроническую стадию. Воспаление разрушает хрящевую ткань необратимо.') },
    { emoji: '📉', title: t('landing.fearAppeal.riskTitle2', 'Потеря подвижности'), desc: t('landing.fearAppeal.riskDesc2', 'Каждый месяц без лечения снижает объём движений на 3-5%. Через год простые действия становятся болезненными.') },
    { emoji: '💊', title: t('landing.fearAppeal.riskTitle3', 'Зависимость от обезболивающих'), desc: t('landing.fearAppeal.riskDesc3', 'НПВС маскируют боль, но не лечат. При длительном приёме разрушают ЖКТ и увеличивают нагрузку на печень.') },
    { emoji: '🔄', title: t('landing.fearAppeal.riskTitle4', 'Замкнутый круг'), desc: t('landing.fearAppeal.riskDesc4', 'Боль → малоподвижность → ослабление мышц → ещё больше боли. Чем дольше ждёте — тем сложнее восстановление.') },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-destructive/5 to-background">
      <header className="px-6 py-4 flex items-center justify-between max-w-md mx-auto">
        <AppLogo size="md" />
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-3">
          <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
          <h1 className="text-3xl font-bold text-foreground">{t('landing.fearAppeal.title', 'Не игнорируйте сигналы тела')}</h1>
          <p className="text-muted-foreground">{t('landing.fearAppeal.subtitle', 'Каждый день промедления усугубляет проблему. Начните восстановление сейчас.')}</p>
        </motion.div>

        {/* Warning stat */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="bg-destructive/10 border border-destructive/20 rounded-2xl p-4 text-center">
          <p className="text-3xl font-bold text-destructive">67%</p>
          <p className="text-sm text-muted-foreground">{t('landing.fearAppeal.warningStat', 'людей с болью в суставах ждут слишком долго, теряя шанс на полное восстановление')}</p>
        </motion.div>

        <div className="space-y-3">
          {risks.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="bg-destructive/5 rounded-xl border border-destructive/15 p-4"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{r.emoji}</span>
                <span className="text-sm font-bold text-foreground">{r.title}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pl-7">{r.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Solution */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} className="bg-primary/10 rounded-2xl border border-primary/20 p-5">
          <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
            <Check className="w-5 h-5 text-primary" /> {t('landing.fearAppeal.solutionTitle', 'Решение существует')}
          </h3>
          <p className="text-sm text-muted-foreground mb-3">{t('landing.fearAppeal.solution', 'Персональная программа восстановления суставов, разработанная экспертом с 15+ лет опыта. Без хирургии, без обезболивающих.')}</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: '-91%', label: t('landing.fearAppeal.solStat1', 'боли') },
              { value: '30', label: t('landing.fearAppeal.solStat2', 'дней') },
              { value: '94%', label: t('landing.fearAppeal.solStat3', 'довольны') },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-lg font-bold text-primary">{s.value}</p>
                <p className="text-[10px] text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Expert mini-card */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="flex items-center gap-3 bg-card rounded-xl border border-border p-3">
          <img src={doctor.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
          <div className="flex-1">
            <p className="text-sm font-bold text-foreground">{doctor.name}</p>
            <p className="text-xs text-muted-foreground">{t('landing.fearAppeal.expertHint', 'Проведёт бесплатный экспертный анализ вашего случая')}</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.fearAppeal.cta', 'Пройти бесплатную диагностику')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2 flex items-center justify-center gap-1">
            <Clock className="w-3 h-3" /> {t('landing.fearAppeal.ctaHint', '2 минуты • Бесплатно • Чем раньше начнёте — тем лучше результат')}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingFearAppeal;