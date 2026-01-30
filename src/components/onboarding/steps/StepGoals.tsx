import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepGoalsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const GOALS = [
  { id: 'lose_weight', label: 'Похудеть', icon: '🏃' },
  { id: 'gain_muscle', label: 'Набрать мышцы', icon: '💪' },
  { id: 'improve_sleep', label: 'Улучшить сон', icon: '😴' },
  { id: 'reduce_stress', label: 'Снизить стресс', icon: '🧘' },
  { id: 'more_energy', label: 'Больше энергии', icon: '⚡' },
  { id: 'healthy_eating', label: 'Здоровое питание', icon: '🥗' },
  { id: 'quit_habits', label: 'Избавиться от вредных привычек', icon: '🚫' },
  { id: 'improve_skin', label: 'Улучшить кожу', icon: '✨' },
  { id: 'strengthen_immunity', label: 'Укрепить иммунитет', icon: '🛡️' },
  { id: 'mental_health', label: 'Ментальное здоровье', icon: '🧠' },
  { id: 'flexibility', label: 'Гибкость и подвижность', icon: '🤸' },
  { id: 'overall_health', label: 'Общее здоровье', icon: '❤️' },
];

const StepGoals = ({ data, updateData }: StepGoalsProps) => {
  const toggleGoal = (id: string) => {
    const newGoals = data.goals.includes(id)
      ? data.goals.filter((g) => g !== id)
      : [...data.goals, id];
    updateData({ goals: newGoals });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Каких целей хотите достичь?
        </h2>
        
        <p className="text-muted-foreground text-center">
          Выберите важные для вас цели
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3">
          {GOALS.map((goal) => {
            const isSelected = data.goals.includes(goal.id);
            return (
              <button
                key={goal.id}
                onClick={() => toggleGoal(goal.id)}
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
                <span className="text-2xl mb-2">{goal.icon}</span>
                <span className="text-sm font-medium text-foreground text-center">
                  {goal.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepGoals;
