import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepMotivationProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const MOTIVATIONS = [
  { id: 'health', icon: '❤️', translationKey: 'health' },
  { id: 'appearance', icon: '✨', translationKey: 'appearance' },
  { id: 'energy', icon: '⚡', translationKey: 'energy' },
  { id: 'sport', icon: '🏆', translationKey: 'sport' },
  { id: 'doctor', icon: '👨‍⚕️', translationKey: 'doctor' },
];

const StepMotivation = ({ data, updateData }: StepMotivationProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.motivation.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.motivation.subtitle')}
        </p>

        <div className="space-y-3">
          {MOTIVATIONS.map((motivation) => {
            const isSelected = data.motivation === motivation.id;
            return (
              <button
                key={motivation.id}
                onClick={() => updateData({ motivation: motivation.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{motivation.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">
                    {t(`quiz.motivation.${motivation.translationKey}.label`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`quiz.motivation.${motivation.translationKey}.description`)}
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

export default StepMotivation;