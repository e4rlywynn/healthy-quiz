import { cn } from '@/lib/utils';
import { Check, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepPainTimeProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

// Only 3 options per TZ: p1=morning, p2=evening, p3=during_movement
const PAIN_TIMES = [
  { id: 'morning', icon: '🌅', translationKey: 'morning' },
  { id: 'evening', icon: '🌙', translationKey: 'evening' },
  { id: 'during_movement', icon: '🚶‍♂️', translationKey: 'during_movement' },
];

const StepPainTime = ({ data, updateData }: StepPainTimeProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <motion.h2 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-foreground text-center mb-2"
        >
          {t('quiz.painTime.title')}
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground text-center mb-8"
        >
          {t('quiz.painTime.subtitle')}
        </motion.p>

        <div className="space-y-3">
          {PAIN_TIMES.map((time, index) => {
            const isSelected = data.painTime === time.id;
            return (
              <motion.button
                key={time.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + index * 0.08, type: "spring", stiffness: 300, damping: 25 }}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => updateData({ painTime: time.id })}
                className={cn(
                  'quiz-option w-full group',
                  isSelected && 'quiz-option-selected'
                )}
              >
                <div className={cn(
                  'quiz-option-icon',
                  isSelected && 'quiz-option-icon-selected'
                )}>
                  <span className="text-2xl">{time.icon}</span>
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-foreground">
                    {t(`quiz.painTime.${time.translationKey}.label`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`quiz.painTime.${time.translationKey}.description`)}
                  </p>
                </div>
                <div className={cn(
                  'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300',
                  isSelected 
                    ? 'bg-primary' 
                    : 'bg-secondary group-hover:bg-primary/20'
                )}>
                  {isSelected ? (
                    <Check className="w-4 h-4 text-primary-foreground" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepPainTime;
