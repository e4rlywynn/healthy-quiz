import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepMovementLimitationsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const LIMITATIONS = [
  { id: 'overweight_sedentary', icon: '🪑', translationKey: 'overweight_sedentary' },
  { id: 'heavy_work', icon: '🏋️', translationKey: 'heavy_work' },
  { id: 'injuries_arthritis', icon: '🩹', translationKey: 'injuries_arthritis' },
];

const StepMovementLimitations = ({ data, updateData }: StepMovementLimitationsProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.movementLimitations.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.movementLimitations.subtitle')}
        </p>

        <div className="space-y-3">
          {LIMITATIONS.map((limitation) => {
            const isSelected = data.movementLimitation === limitation.id;
            return (
              <button
                key={limitation.id}
                onClick={() => updateData({ movementLimitation: limitation.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{limitation.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">
                    {t(`quiz.movementLimitations.${limitation.translationKey}.label`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`quiz.movementLimitations.${limitation.translationKey}.description`)}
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

export default StepMovementLimitations;