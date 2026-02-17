import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LandingMinimalist = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const features = ['feature1', 'feature2', 'feature3'] as const;

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 py-12">
      <header className="flex items-center justify-end max-w-sm mx-auto w-full mb-8">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-sm mx-auto text-center space-y-8 flex-1 flex flex-col items-center justify-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-4xl">🩺</span>
        </div>

        <h1 className="text-4xl font-bold text-foreground leading-tight tracking-tight">
          {t('landing.minimalist.title')}
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed">
          {t('landing.minimalist.subtitle')}
        </p>

        <div className="space-y-3 text-left">
          {features.map((key, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.15 }} className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              <span className="text-foreground font-medium">{t(`landing.minimalist.${key}`)}</span>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold group">
            {t('landing.minimalist.cta')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground mt-4">{t('landing.minimalist.free')}</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LandingMinimalist;
