import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, MoveRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const comparisons = [
  { before: '😣', after: '😊', beforeKey: 'pain', afterKey: 'freedom' },
  { before: '🛋️', after: '🏃', beforeKey: 'sedentary', afterKey: 'active' },
  { before: '😴', after: '⚡', beforeKey: 'tired', afterKey: 'energized' },
];

const LandingBeforeAfter = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <header className="px-6 py-4 flex items-center justify-end max-w-md mx-auto">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">{t('landing.beforeAfter.title', 'До и после')}</h1>
          <p className="text-muted-foreground">{t('landing.beforeAfter.subtitle', 'Результаты за 30 дней')}</p>
        </motion.div>

        <div className="space-y-4">
          {comparisons.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
              className="flex items-center gap-3 bg-card rounded-2xl border border-border p-4"
            >
              <div className="flex-1 text-center">
                <span className="text-3xl block mb-1">{c.before}</span>
                <p className="text-xs text-destructive font-medium">{t(`landing.beforeAfter.${c.beforeKey}`, c.beforeKey)}</p>
              </div>
              <MoveRight className="w-6 h-6 text-primary flex-shrink-0" />
              <div className="flex-1 text-center">
                <span className="text-3xl block mb-1">{c.after}</span>
                <p className="text-xs text-primary font-medium">{t(`landing.beforeAfter.${c.afterKey}`, c.afterKey)}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7 }} className="bg-primary/10 rounded-2xl p-5 border border-primary/20 text-center">
          <p className="text-3xl font-bold text-primary">94%</p>
          <p className="text-sm text-muted-foreground">{t('landing.beforeAfter.stat', 'пользователей отмечают улучшение')}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.beforeAfter.cta', 'Начать трансформацию')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingBeforeAfter;
