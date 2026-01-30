import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepActivityLevelProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const ACTIVITY_LEVELS = [
  { 
    id: 'sedentary', 
    label: 'Сидячий образ жизни', 
    description: 'Мало двигаюсь, работа за компьютером',
    icon: '🪑'
  },
  { 
    id: 'light', 
    label: 'Низкая активность', 
    description: 'Лёгкие прогулки 1-2 раза в неделю',
    icon: '🚶'
  },
  { 
    id: 'moderate', 
    label: 'Умеренная активность', 
    description: 'Тренировки 3-4 раза в неделю',
    icon: '🏃'
  },
  { 
    id: 'active', 
    label: 'Высокая активность', 
    description: 'Ежедневные тренировки или физическая работа',
    icon: '💪'
  },
];

const StepActivityLevel = ({ data, updateData }: StepActivityLevelProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Ваш уровень активности?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Оцените вашу обычную физическую нагрузку
        </p>

        <div className="space-y-3">
          {ACTIVITY_LEVELS.map((level) => {
            const isSelected = data.activityLevel === level.id;
            return (
              <button
                key={level.id}
                onClick={() => updateData({ activityLevel: level.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{level.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{level.label}</h3>
                  <p className="text-sm text-muted-foreground">{level.description}</p>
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

export default StepActivityLevel;
