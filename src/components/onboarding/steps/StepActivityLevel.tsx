import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepActivityLevelProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const ACTIVITY_LEVELS = [
  { id: 'sedentary', icon: '🪑', translationKey: 'sedentary' },
  { id: 'light', icon: '🚶', translationKey: 'light' },
  { id: 'moderate', icon: '🏃', translationKey: 'moderate' },
  { id: 'active', icon: '💪', translationKey: 'active' },
];

const StepActivityLevel = ({ data, updateData }: StepActivityLevelProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.activityLevel.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.activityLevel.subtitle')}
        </p>

        <div className="space-y-3">
          {ACTIVITY_LEVELS.map((level) => {
            const isSelected = data.activityLevel === level.id;
            return (
              <button
                key={level.id}
                onClick={() => updateData({ activityLevel: level.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{level.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">
                    {t(`quiz.activityLevel.${level.translationKey}.label`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`quiz.activityLevel.${level.translationKey}.description`)}
                  </p>
                </div>
                {isSelected && (
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepActivityLevel;