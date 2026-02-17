import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, Shield, Award, Users, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LandingTrustSignals = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const stats = [
    { value: '50K+', label: 'пользователей' },
    { value: '4.9', label: 'рейтинг' },
    { value: '15+', label: 'врачей' },
  ];

  const badges = [
    { icon: Shield, text: 'Защита данных' },
    { icon: Award, text: 'Сертифицировано' },
    { icon: CheckCircle2, text: 'Проверено врачами' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="px-6 py-4 flex items-center justify-end max-w-md mx-auto">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">{t('landing.trustSignals.title', 'Доверяют тысячи')}</h1>
          <p className="text-muted-foreground">{t('landing.trustSignals.subtitle', 'Проверенное качество')}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="grid grid-cols-3 gap-3">
          {stats.map((s, i) => (
            <div key={i} className="bg-card rounded-xl border border-border p-3 text-center">
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex items-center justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
          ))}
          <span className="ml-2 text-sm text-muted-foreground">4.9 из 5</span>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex flex-wrap justify-center gap-2">
          {badges.map((b, i) => (
            <div key={i} className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-muted/50 border border-border text-xs font-medium text-muted-foreground">
              <b.icon className="w-3.5 h-3.5 text-primary" />
              {b.text}
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="bg-card rounded-2xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Сейчас онлайн</span>
            <span className="relative flex h-2 w-2 ml-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
          </div>
          <p className="text-xs text-muted-foreground">247 человек проходят диагностику прямо сейчас</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.trustSignals.cta', 'Начать бесплатно')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingTrustSignals;
