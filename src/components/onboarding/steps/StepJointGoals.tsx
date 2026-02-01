import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useRegion } from '@/hooks/useRegion';
import { motion } from 'framer-motion';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepJointGoalsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const JOINT_GOALS = [
  { id: 'reduce_pain', icon: '🎯', translationKey: 'reduce_pain' },
  { id: 'restore_mobility', icon: '🚶', translationKey: 'restore_mobility' },
  { id: 'reduce_stiffness', icon: '💪', translationKey: 'reduce_stiffness' },
];

const StepJointGoals = ({ data, updateData }: StepJointGoalsProps) => {
  const { t } = useTranslation();
  const { doctor } = useRegion();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        {/* Персонализированное приветствие с аватаром */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-6 bg-primary/5 rounded-2xl p-3 border border-primary/10"
        >
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20 flex-shrink-0">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-foreground font-medium">
              {t('quiz.jointGoals.greeting', { doctorName: doctor.name })}
            </p>
          </div>
        </motion.div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.jointGoals.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-6">
          {t('quiz.jointGoals.subtitle')}
        </p>

        <div className="space-y-3">
          {JOINT_GOALS.map((goal, index) => {
            const isSelected = data.jointGoal === goal.id;
            return (
              <motion.button
                key={goal.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => updateData({ jointGoal: goal.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{goal.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">
                    {t(`quiz.jointGoals.${goal.translationKey}.label`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`quiz.jointGoals.${goal.translationKey}.description`)}
                  </p>
                </div>
                {isSelected && (
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepJointGoals;