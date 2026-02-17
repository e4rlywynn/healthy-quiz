import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  { emoji: '😣', phaseKey: 'phase1', key: 'problem' },
  { emoji: '🔍', phaseKey: 'phase2', key: 'discovery' },
  { emoji: '💪', phaseKey: 'phase3', key: 'result' },
];

const LandingStorytelling = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <header className="px-6 py-4 flex items-center justify-end max-w-md mx-auto">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>

      <div className="px-6 pb-8 max-w-md mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-3">
          <h1 className="text-3xl font-bold text-foreground leading-tight">
            {t('landing.storytelling.title')}
          </h1>
          <p className="text-muted-foreground">{t('landing.storytelling.subtitle')}</p>
        </motion.div>

        {/* Progress journey */}
        <div className="relative">
          <div className="absolute left-7 top-12 bottom-12 w-0.5 bg-gradient-to-b from-destructive/30 via-amber-400/30 to-primary/30" />
          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.25 }}
                className="flex items-start gap-4 relative"
              >
                <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center text-2xl flex-shrink-0 z-10">
                  {step.emoji}
                </div>
                <div className="pt-1">
                  <p className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
                    {t(`landing.storytelling.${step.phaseKey}`)}
                  </p>
                  <h3 className="font-semibold text-foreground mb-1">
                    {t(`landing.storytelling.${step.key}Title`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`landing.storytelling.${step.key}Text`)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Result highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1 }}
          className="bg-primary/10 rounded-2xl p-5 border border-primary/20 text-center"
        >
          <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">{t('landing.storytelling.resultStat')}</p>
          <p className="text-sm text-muted-foreground">{t('landing.storytelling.resultDesc')}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.storytelling.cta')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3">{t('landing.storytelling.ctaHint')}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingStorytelling;
