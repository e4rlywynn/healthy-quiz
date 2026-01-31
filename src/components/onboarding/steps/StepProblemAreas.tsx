import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepProblemAreasProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const PROBLEM_AREAS = [
  { id: 'arms', icon: '💪', translationKey: 'arms' },
  { id: 'chest', icon: '🫁', translationKey: 'chest' },
  { id: 'belly', icon: '🎯', translationKey: 'belly' },
  { id: 'back', icon: '🔙', translationKey: 'back' },
  { id: 'hips', icon: '🦵', translationKey: 'hips' },
  { id: 'legs', icon: '🦿', translationKey: 'legs' },
];

const StepProblemAreas = ({ data, updateData }: StepProblemAreasProps) => {
  const { t } = useTranslation();

  const toggleArea = (id: string) => {
    const newAreas = data.problemAreas.includes(id)
      ? data.problemAreas.filter((a) => a !== id)
      : [...data.problemAreas, id];
    updateData({ problemAreas: newAreas });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.problemAreas.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.problemAreas.subtitle')}
        </p>

        {/* Body silhouette visualization */}
        <div className="relative mx-auto mb-6 w-32 h-48 flex items-center justify-center">
          <div className="text-8xl opacity-20">🧍</div>
          <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-1">
            {data.problemAreas.map((area) => (
              <span key={area} className="text-2xl animate-pulse">✨</span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {PROBLEM_AREAS.map((area) => {
            const isSelected = data.problemAreas.includes(area.id);
            return (
              <button
                key={area.id}
                onClick={() => toggleArea(area.id)}
                className={cn(
                  'relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                {isSelected && (
                  <div className="absolute top-1 right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-primary-foreground" />
                  </div>
                )}
                <span className="text-2xl mb-1">{area.icon}</span>
                <span className="text-xs font-medium text-foreground">
                  {t(`quiz.problemAreas.${area.translationKey}`)}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4">
          {t('common.selected')}: {data.problemAreas.length} {data.problemAreas.length === 1 ? t('common.zone') : t('common.zones')}
        </p>
      </div>
    </div>
  );
};

export default StepProblemAreas;