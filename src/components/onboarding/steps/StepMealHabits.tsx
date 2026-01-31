import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepMealHabitsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const MEAL_HABITS = [
  { id: '2_meals', icon: '🍽️', translationKey: '2_meals' },
  { id: '3_meals', icon: '🍽️🍽️🍽️', translationKey: '3_meals' },
  { id: '4_plus_meals', icon: '🥗', translationKey: '4_plus_meals' },
  { id: 'irregular', icon: '🤷', translationKey: 'irregular' },
];

const StepMealHabits = ({ data, updateData }: StepMealHabitsProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.mealHabits.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.mealHabits.subtitle')}
        </p>

        <div className="space-y-3">
          {MEAL_HABITS.map((habit) => {
            const isSelected = data.mealHabits === habit.id;
            return (
              <button
                key={habit.id}
                onClick={() => updateData({ mealHabits: habit.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-2xl w-12 text-center">{habit.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">
                    {t(`quiz.mealHabits.${habit.translationKey}.label`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`quiz.mealHabits.${habit.translationKey}.description`)}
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

export default StepMealHabits;