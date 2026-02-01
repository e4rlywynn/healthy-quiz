import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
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
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.painTime.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.painTime.subtitle')}
        </p>

        <div className="space-y-3">
          {PAIN_TIMES.map((time) => {
            const isSelected = data.painTime === time.id;
            return (
              <button
                key={time.id}
                onClick={() => updateData({ painTime: time.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{time.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">
                    {t(`quiz.painTime.${time.translationKey}.label`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`quiz.painTime.${time.translationKey}.description`)}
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

export default StepPainTime;