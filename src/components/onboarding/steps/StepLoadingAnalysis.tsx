import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useRegion } from '@/hooks/useRegion';

interface StepLoadingAnalysisProps {
  onComplete: () => void;
}

const ANALYSIS_STEPS = [
  { id: 'collecting', duration: 1500 },
  { id: 'analyzing', duration: 2000 },
  { id: 'preparing', duration: 2500 },
];

const StepLoadingAnalysis = ({ onComplete }: StepLoadingAnalysisProps) => {
  const { t } = useTranslation();
  const { doctor } = useRegion();
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    let totalTime = 0;
    
    ANALYSIS_STEPS.forEach((step, index) => {
      setTimeout(() => {
        setCurrentStep(index);
      }, totalTime);

      setTimeout(() => {
        setCompletedSteps(prev => [...prev, index]);
      }, totalTime + step.duration - 200);

      totalTime += step.duration;
    });

    // Complete after all steps
    const totalDuration = ANALYSIS_STEPS.reduce((acc, step) => acc + step.duration, 0);
    const timer = setTimeout(() => {
      onComplete();
    }, totalDuration + 500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
      {/* Doctor Avatar */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative mb-8"
      >
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/30 shadow-xl">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-full h-full object-cover"
          />
        </div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute -inset-2 border-2 border-primary/20 border-t-primary rounded-full"
        />
      </motion.div>

      {/* Title */}
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xl font-bold text-foreground mb-2"
      >
        {t('quizSimplified.loadingAnalysis.title')}
      </motion.h2>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-muted-foreground mb-8"
      >
        {t('quizSimplified.loadingAnalysis.subtitle')}
      </motion.p>

      {/* Progress Steps */}
      <div className="w-full max-w-xs space-y-3">
        {ANALYSIS_STEPS.map((step, index) => {
          const isActive = currentStep === index;
          const isCompleted = completedSteps.includes(index);

          return (
            <motion.div
              key={step.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                isActive 
                  ? 'bg-primary/10 border border-primary/30' 
                  : isCompleted 
                    ? 'bg-green-500/10 border border-green-500/30' 
                    : 'bg-card/50 border border-border/50'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                isCompleted 
                  ? 'bg-green-500' 
                  : isActive 
                    ? 'bg-primary' 
                    : 'bg-muted'
              }`}>
                <AnimatePresence mode="wait">
                  {isCompleted ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Check className="w-4 h-4 text-white" />
                    </motion.div>
                  ) : isActive ? (
                    <motion.div
                      key="loader"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Loader2 className="w-4 h-4 text-white animate-spin" />
                    </motion.div>
                  ) : (
                    <span className="text-xs text-muted-foreground font-medium">
                      {index + 1}
                    </span>
                  )}
                </AnimatePresence>
              </div>
              <span className={`text-sm ${
                isCompleted 
                  ? 'text-green-600 dark:text-green-400' 
                  : isActive 
                    ? 'text-foreground font-medium' 
                    : 'text-muted-foreground'
              }`}>
                {t(`quizSimplified.loadingAnalysis.steps.${step.id}`)}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default StepLoadingAnalysis;
