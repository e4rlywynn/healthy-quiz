import { cn } from '@/lib/utils';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepStressLevelProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const STRESS_LEVELS = [
  { 
    id: 'very_low', 
    label: 'Минимальный',
    description: 'Редко испытываю стресс',
    emoji: '😌',
    bars: 1
  },
  { 
    id: 'low', 
    label: 'Низкий',
    description: 'Иногда бывает, но справляюсь',
    emoji: '🙂',
    bars: 2
  },
  { 
    id: 'medium', 
    label: 'Умеренный',
    description: 'Периодически стрессую',
    emoji: '😐',
    bars: 3
  },
  { 
    id: 'high', 
    label: 'Высокий',
    description: 'Часто нахожусь в напряжении',
    emoji: '😰',
    bars: 4
  },
  { 
    id: 'very_high', 
    label: 'Очень высокий',
    description: 'Постоянный стресс',
    emoji: '😵',
    bars: 5
  },
];

const StepStressLevel = ({ data, updateData }: StepStressLevelProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Уровень стресса
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Насколько вы подвержены стрессу?
        </p>

        <div className="space-y-3">
          {STRESS_LEVELS.map((level) => {
            const isSelected = data.stressLevel === level.id;
            return (
              <button
                key={level.id}
                onClick={() => updateData({ stressLevel: level.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{level.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{level.label}</h3>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={cn(
                            'w-3 h-1.5 rounded-full',
                            i <= level.bars 
                              ? level.bars <= 2 ? 'bg-emerald-500' : level.bars <= 3 ? 'bg-yellow-500' : 'bg-red-500'
                              : 'bg-muted'
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{level.description}</p>
                </div>
                {isSelected && (
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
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

export default StepStressLevel;
