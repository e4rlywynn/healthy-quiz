import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepDesiredResultProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const RESULTS = [
  { id: 'pain_free', icon: '✨', translationKey: 'pain_free' },
  { id: 'improve_mobility', icon: '🏃', translationKey: 'improve_mobility' },
  { id: 'prevent_progression', icon: '🛡️', translationKey: 'prevent_progression' },
  { id: 'return_activity', icon: '🎯', translationKey: 'return_activity' },
];

const StepDesiredResult = ({ data, updateData }: StepDesiredResultProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.desiredResult.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.desiredResult.subtitle')}
        </p>

        <div className="space-y-3">
          {RESULTS.map((result) => {
            const isSelected = data.desiredResult === result.id;
            return (
              <button
                key={result.id}
                onClick={() => updateData({ desiredResult: result.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{result.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">
                    {t(`quiz.desiredResult.${result.translationKey}.label`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`quiz.desiredResult.${result.translationKey}.description`)}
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

export default StepDesiredResult;