import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const rows = [
  'Персональный план',
  'Консультации врачей',
  'Контроль лекарств',
  'Аналитика здоровья',
  'Комьюнити поддержки',
];

const LandingComparison = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <header className="px-6 py-4 flex items-center justify-end max-w-md mx-auto">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">{t('landing.comparison.title', 'Почему мы?')}</h1>
          <p className="text-muted-foreground">{t('landing.comparison.subtitle', 'Сравните сами')}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-border overflow-hidden">
          <div className="grid grid-cols-3 bg-muted/50 p-3 text-center text-xs font-medium text-muted-foreground">
            <span></span>
            <span className="text-primary font-bold">Наше приложение</span>
            <span>Другие</span>
          </div>
          {rows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="grid grid-cols-3 p-3 border-t border-border items-center"
            >
              <span className="text-sm text-foreground">{t(`landing.comparison.row${i + 1}`, row)}</span>
              <div className="flex justify-center">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <div className="flex justify-center">
                <X className="w-5 h-5 text-muted-foreground/30" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.comparison.cta', 'Попробовать бесплатно')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingComparison;
