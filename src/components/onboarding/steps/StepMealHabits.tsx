import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepMealHabitsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const MEAL_HABITS = [
  { 
    id: '2_meals', 
    label: '2 раза в день',
    description: 'Завтрак и ужин',
    icon: '🍽️'
  },
  { 
    id: '3_meals', 
    label: '3 раза в день',
    description: 'Классический режим',
    icon: '🍽️🍽️🍽️'
  },
  { 
    id: '4_plus_meals', 
    label: '4+ раз в день',
    description: 'Частые небольшие приёмы',
    icon: '🥗'
  },
  { 
    id: 'irregular', 
    label: 'Нерегулярно',
    description: 'Как получится',
    icon: '🤷'
  },
];

const StepMealHabits = ({ data, updateData }: StepMealHabitsProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Как часто вы едите?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Обычное количество приёмов пищи в день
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
                  <h3 className="font-semibold text-foreground">{habit.label}</h3>
                  <p className="text-sm text-muted-foreground">{habit.description}</p>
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
