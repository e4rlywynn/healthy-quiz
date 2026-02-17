import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, AlertTriangle, TrendingDown, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const risks = [
  { emoji: '⚠️', key: 'risk1' },
  { emoji: '📉', key: 'risk2' },
  { emoji: '🔄', key: 'risk3' },
];

const LandingFearAppeal = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-destructive/5 to-background">
      <header className="px-6 py-4 flex items-center justify-end max-w-md mx-auto">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-2">
          <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
          <h1 className="text-3xl font-bold text-foreground">{t('landing.fearAppeal.title', 'Не игнорируйте сигналы тела')}</h1>
          <p className="text-muted-foreground">{t('landing.fearAppeal.subtitle', 'Чем раньше начнёте — тем лучше результат')}</p>
        </motion.div>

        <div className="space-y-3">
          {risks.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.12 }}
              className="bg-destructive/5 rounded-xl border border-destructive/15 p-4 flex items-start gap-3"
            >
              <span className="text-xl">{r.emoji}</span>
              <p className="text-sm text-foreground">{t(`landing.fearAppeal.${r.key}`, `Риск ${i + 1}`)}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="bg-primary/10 rounded-2xl border border-primary/20 p-5">
          <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
            <Check className="w-5 h-5 text-primary" /> Решение есть
          </h3>
          <p className="text-sm text-muted-foreground">{t('landing.fearAppeal.solution', 'Персональная программа оздоровления на основе ваших данных')}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.fearAppeal.cta', 'Пройти диагностику')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingFearAppeal;
