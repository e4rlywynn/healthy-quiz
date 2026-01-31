import { cn } from '@/lib/utils';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepEnergyLevelProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const ENERGY_LEVELS = [
  { 
    id: 'very_low', 
    value: 1,
    label: 'Очень низкий',
    description: 'Постоянная усталость',
    emoji: '😴',
    color: 'bg-red-500'
  },
  { 
    id: 'low', 
    value: 2,
    label: 'Низкий',
    description: 'Часто устаю',
    emoji: '😔',
    color: 'bg-orange-500'
  },
  { 
    id: 'medium', 
    value: 3,
    label: 'Средний',
    description: 'Бывает по-разному',
    emoji: '😐',
    color: 'bg-yellow-500'
  },
  { 
    id: 'high', 
    value: 4,
    label: 'Высокий',
    description: 'Обычно энергичен',
    emoji: '😊',
    color: 'bg-lime-500'
  },
  { 
    id: 'very_high', 
    value: 5,
    label: 'Очень высокий',
    description: 'Всегда полон сил',
    emoji: '⚡',
    color: 'bg-emerald-500'
  },
];

const StepEnergyLevel = ({ data, updateData }: StepEnergyLevelProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Ваш уровень энергии
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Как вы обычно себя чувствуете в течение дня?
        </p>

        <div className="space-y-3">
          {ENERGY_LEVELS.map((level) => {
            const isSelected = data.energyLevel === level.id;
            return (
              <button
                key={level.id}
                onClick={() => updateData({ energyLevel: level.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{level.emoji}</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={cn(
                          'w-2 h-6 rounded-full transition-all',
                          i <= level.value ? level.color : 'bg-muted'
                        )}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{level.label}</h3>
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

export default StepEnergyLevel;
