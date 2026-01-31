import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepObstaclesProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const OBSTACLES = [
  { id: 'no_time', icon: '⏰', translationKey: 'no_time' },
  { id: 'no_motivation', icon: '😔', translationKey: 'no_motivation' },
  { id: 'no_knowledge', icon: '❓', translationKey: 'no_knowledge' },
  { id: 'health_issues', icon: '🏥', translationKey: 'health_issues' },
  { id: 'stress_eating', icon: '🍔', translationKey: 'stress_eating' },
  { id: 'tried_before', icon: '🔄', translationKey: 'tried_before' },
];

const StepObstacles = ({ data, updateData }: StepObstaclesProps) => {
  const { t } = useTranslation();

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
          {t('quiz.obstacles.title')}
        </h2>
        
        <p className="text-muted-foreground text-center">
          {t('quiz.obstacles.subtitle')}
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
                  <h3 className="font-semibold text-foreground">
                    {t(`quiz.obstacles.${obstacle.translationKey}.label`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`quiz.obstacles.${obstacle.translationKey}.description`)}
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

export default StepObstacles;