import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepDietProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const DIET_OPTIONS = [
  { id: 'regular', icon: '🍽️', translationKey: 'regular' },
  { id: 'vegetarian', icon: '🥗', translationKey: 'vegetarian' },
  { id: 'vegan', icon: '🌱', translationKey: 'vegan' },
  { id: 'keto', icon: '🥑', translationKey: 'keto' },
  { id: 'gluten_free', icon: '🌾', translationKey: 'gluten_free' },
  { id: 'lactose_free', icon: '🥛', translationKey: 'lactose_free' },
  { id: 'halal', icon: '☪️', translationKey: 'halal' },
  { id: 'kosher', icon: '✡️', translationKey: 'kosher' },
];

const StepDiet = ({ data, updateData }: StepDietProps) => {
  const { t } = useTranslation();

  const toggleDiet = (id: string) => {
    const newDiet = data.dietPreferences.includes(id)
      ? data.dietPreferences.filter((d) => d !== id)
      : [...data.dietPreferences, id];
    updateData({ dietPreferences: newDiet });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.diet.title')}
        </h2>
        
        <p className="text-muted-foreground text-center">
          {t('quiz.diet.subtitle')}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3">
          {DIET_OPTIONS.map((option) => {
            const isSelected = data.dietPreferences.includes(option.id);
            return (
              <button
                key={option.id}
                onClick={() => toggleDiet(option.id)}
                className={cn(
                  'relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
                <span className="text-2xl mb-2">{option.icon}</span>
                <span className="text-sm font-medium text-foreground text-center">
                  {t(`quiz.diet.${option.translationKey}`)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepDiet;