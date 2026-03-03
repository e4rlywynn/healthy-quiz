import { cn } from '@/lib/utils';
import { Check, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { saveQuizAnswer } from '@/lib/quizAnswers';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepMovementLimitationsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const LIMITATIONS = [
  { id: 'overweight_sedentary', icon: '🪑', translationKey: 'overweight_sedentary', answerEn: 'Overweight or sedentary lifestyle' },
  { id: 'heavy_work', icon: '🏋️', translationKey: 'heavy_work', answerEn: 'Constant strain or heavy physical work' },
  { id: 'injuries_arthritis', icon: '🩹', translationKey: 'injuries_arthritis', answerEn: 'Injuries, arthritis, or age-related changes' },
];

const QUESTION_EN = 'What limits your movement the most?';

const StepMovementLimitations = ({ data, updateData }: StepMovementLimitationsProps) => {
  const { t } = useTranslation();

  const handleSelect = (limitation: typeof LIMITATIONS[number]) => {
    saveQuizAnswer(QUESTION_EN, limitation.answerEn);
    updateData({ movementLimitation: limitation.id });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <motion.h2 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-foreground text-center mb-2"
        >
          {t('quiz.movementLimitations.title')}
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground text-center mb-8"
        >
          {t('quiz.movementLimitations.subtitle')}
        </motion.p>

        <div className="space-y-3">
          {LIMITATIONS.map((limitation, index) => {
            const isSelected = data.movementLimitation === limitation.id;
            return (
              <motion.button
                key={limitation.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + index * 0.08, type: "spring", stiffness: 300, damping: 25 }}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(limitation)}
                className={cn(
                  'quiz-option w-full group',
                  isSelected && 'quiz-option-selected'
                )}
              >
                <div className={cn(
                  'quiz-option-icon',
                  isSelected && 'quiz-option-icon-selected'
                )}>
                  <span className="text-2xl">{limitation.icon}</span>
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-foreground">
                    {t(`quiz.movementLimitations.${limitation.translationKey}.label`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`quiz.movementLimitations.${limitation.translationKey}.description`)}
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

export default StepMovementLimitations;
