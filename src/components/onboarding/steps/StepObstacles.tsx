import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepObstaclesProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const OBSTACLES = [
  { 
    id: 'no_time', 
    label: 'Нет времени',
    description: 'Загружен работой/учёбой',
    icon: '⏰'
  },
  { 
    id: 'no_motivation', 
    label: 'Нет мотивации',
    description: 'Трудно начать и не бросить',
    icon: '😔'
  },
  { 
    id: 'no_knowledge', 
    label: 'Не знаю как',
    description: 'Нужен план и поддержка',
    icon: '❓'
  },
  { 
    id: 'health_issues', 
    label: 'Проблемы со здоровьем',
    description: 'Есть ограничения',
    icon: '🏥'
  },
  { 
    id: 'stress_eating', 
    label: 'Заедаю стресс',
    description: 'Эмоциональное переедание',
    icon: '🍔'
  },
  { 
    id: 'tried_before', 
    label: 'Уже пробовал',
    description: 'Ничего не помогало',
    icon: '🔄'
  },
];

const StepObstacles = ({ data, updateData }: StepObstaclesProps) => {
  const toggleObstacle = (id: string) => {
    const newObstacles = data.obstacles.includes(id)
      ? data.obstacles.filter((o) => o !== id)
      : [...data.obstacles, id];
    updateData({ obstacles: newObstacles });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Что мешает достичь целей?
        </h2>
        
        <p className="text-muted-foreground text-center">
          Выберите всё, что применимо
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="space-y-3">
          {OBSTACLES.map((obstacle) => {
            const isSelected = data.obstacles.includes(obstacle.id);
            return (
              <button
                key={obstacle.id}
                onClick={() => toggleObstacle(obstacle.id)}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-2xl">{obstacle.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{obstacle.label}</h3>
                  <p className="text-sm text-muted-foreground">{obstacle.description}</p>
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

export default StepObstacles;
