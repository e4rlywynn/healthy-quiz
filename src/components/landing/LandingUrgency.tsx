import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, Clock, Flame, Users, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LandingUrgency = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Countdown timer — 15 minutes from session start
  const [timeLeft, setTimeLeft] = useState(() => {
    const saved = sessionStorage.getItem('urgency_timer_end');
    if (saved) {
      const diff = Math.max(0, Math.floor((parseInt(saved) - Date.now()) / 1000));
      return diff;
    }
    const end = Date.now() + 15 * 60 * 1000;
    sessionStorage.setItem('urgency_timer_end', String(end));
    return 15 * 60;
  });

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  // Fake "spots left" — stable per session
  const spotsLeft = useState(() => {
    const saved = sessionStorage.getItem('urgency_spots');
    if (saved) return parseInt(saved);
    const spots = Math.floor(Math.random() * 5) + 3; // 3-7
    sessionStorage.setItem('urgency_spots', String(spots));
    return spots;
  })[0];

  return (
    <div className="min-h-screen bg-background">
      <header className="px-6 py-4 flex items-center justify-end max-w-md mx-auto">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>

      <div className="px-6 pb-8 max-w-md mx-auto space-y-6">
        {/* Timer banner */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-destructive/10 border border-destructive/20 rounded-2xl p-4 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-destructive" />
            <p className="text-sm font-medium text-destructive">{t('landing.urgency.timerLabel')}</p>
          </div>
          <div className="text-4xl font-mono font-bold text-foreground">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </motion.div>

        {/* Title */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">{t('landing.urgency.title')}</h1>
          <p className="text-muted-foreground">{t('landing.urgency.subtitle')}</p>
        </motion.div>

        {/* Spots left */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-center gap-3"
        >
          <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0" />
          <div>
            <p className="font-semibold text-foreground">
              {t('landing.urgency.spotsLeft', { count: spotsLeft })}
            </p>
            <p className="text-xs text-muted-foreground">{t('landing.urgency.spotsDesc')}</p>
          </div>
        </motion.div>

        {/* FOMO signals */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="space-y-3">
          {['fomo1', 'fomo2', 'fomo3'].map((key, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              className="flex items-center gap-3"
            >
              <Flame className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground">{t(`landing.urgency.${key}`)}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Live activity */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex items-center justify-center gap-2 text-sm text-muted-foreground"
        >
          <Users className="w-4 h-4" />
          <span>{t('landing.urgency.liveNow')}</span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group animate-pulse hover:animate-none">
            {t('landing.urgency.cta')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3">{t('landing.urgency.ctaHint')}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingUrgency;
