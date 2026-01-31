import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepJointGoalsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const JOINT_GOALS = [
  { 
    id: 'reduce_pain', 
    label: 'Уменьшить ежедневную боль',
    description: 'Вернуться к комфортным движениям',
    icon: '🎯'
  },
  { 
    id: 'restore_mobility', 
    label: 'Восстановить подвижность',
    description: 'Легче ходить, вставать и подниматься по лестнице',
    icon: '🚶'
  },
  { 
    id: 'reduce_stiffness', 
    label: 'Устранить скованность',
    description: 'Уменьшить воспаление в суставах',
    icon: '💪'
  },
];

const StepJointGoals = ({ data, updateData }: StepJointGoalsProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Какой цели вы хотите достичь в первую очередь?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Выберите то, что для вас сейчас наиболее важно
        </p>

        <div className="space-y-3">
          {JOINT_GOALS.map((goal) => {
            const isSelected = data.jointGoal === goal.id;
            return (
              <button
                key={goal.id}
                onClick={() => updateData({ jointGoal: goal.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{goal.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{goal.label}</h3>
                  <p className="text-sm text-muted-foreground">{goal.description}</p>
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

export default StepJointGoals;
