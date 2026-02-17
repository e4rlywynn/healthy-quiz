import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, LogIn, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LandingGamification = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const questions = [
    {
      key: 'q1',
      options: [
        { key: 'q1a', emoji: '😊' },
        { key: 'q1b', emoji: '😐' },
        { key: 'q1c', emoji: '😣' },
      ],
    },
    {
      key: 'q2',
      options: [
        { key: 'q2a', emoji: '🏃' },
        { key: 'q2b', emoji: '🚶' },
        { key: 'q2c', emoji: '🛋️' },
      ],
    },
  ];

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setStep(questions.length); // show result
    }
  };

  const isResult = step >= questions.length;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-6 py-4 flex items-center justify-end max-w-md mx-auto w-full">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>

      <div className="px-6 pb-8 max-w-md mx-auto flex-1 flex flex-col justify-center space-y-6">
        {/* Progress dots */}
        {!isResult && (
          <div className="flex items-center justify-center gap-2">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === step ? 'w-8 bg-primary' : i < step ? 'w-2 bg-primary/50' : 'w-2 bg-muted'
                }`}
              />
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {!isResult ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-foreground text-center">
                {t(`landing.gamification.${questions[step].key}`)}
              </h2>
              <div className="space-y-3">
                {questions[step].options.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => handleAnswer(opt.key)}
                    className="w-full flex items-center gap-4 bg-card rounded-xl p-4 border border-border hover:border-primary/50 hover:bg-primary/5 transition-colors text-left"
                  >
                    <span className="text-2xl">{opt.emoji}</span>
                    <span className="font-medium text-foreground">{t(`landing.gamification.${opt.key}`)}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                {t('landing.gamification.resultTitle')}
              </h2>
              <p className="text-muted-foreground">{t('landing.gamification.resultText')}</p>

              <div className="bg-primary/10 rounded-2xl p-4 border border-primary/20">
                <p className="text-3xl font-bold text-primary">{t('landing.gamification.resultPercent')}</p>
                <p className="text-sm text-muted-foreground">{t('landing.gamification.resultLabel')}</p>
              </div>

              <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
                {t('landing.gamification.cta')}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-xs text-muted-foreground">{t('landing.gamification.ctaHint')}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LandingGamification;
