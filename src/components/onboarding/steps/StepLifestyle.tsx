import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepLifestyleProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const LIFESTYLE_OPTIONS = [
  { id: 'office', icon: '💻', translationKey: 'office' },
  { id: 'active_work', icon: '🚶', translationKey: 'active_work' },
  { id: 'remote', icon: '🏠', translationKey: 'remote' },
  { id: 'student', icon: '📚', translationKey: 'student' },
  { id: 'parent', icon: '👨‍👩‍👧', translationKey: 'parent' },
  { id: 'retired', icon: '🌅', translationKey: 'retired' },
];

const StepLifestyle = ({ data, updateData }: StepLifestyleProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.lifestyle.title')}
        </h2>
        
        <p className="text-muted-foreground text-center">
          {t('quiz.lifestyle.subtitle')}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3">
          {LIFESTYLE_OPTIONS.map((option) => {
            const isSelected = data.lifestyle === option.id;
            return (
              <button
                key={option.id}
                onClick={() => updateData({ lifestyle: option.id })}
                className={cn(
                  'relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
                <span className="text-3xl mb-2">{option.icon}</span>
                <span className="font-semibold text-foreground text-sm text-center">
                  {t(`quiz.lifestyle.${option.translationKey}.label`)}
                </span>
                <span className="text-xs text-muted-foreground text-center mt-1">
                  {t(`quiz.lifestyle.${option.translationKey}.description`)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepLifestyle;