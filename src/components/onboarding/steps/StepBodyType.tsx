import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepBodyTypeProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const BODY_TYPES = [
  { 
    id: 'slim', 
    label: 'Худощавое',
    emoji: '🧍',
    description: 'Быстрый метаболизм'
  },
  { 
    id: 'average', 
    label: 'Среднее',
    emoji: '🧑',
    description: 'Сбалансированное'
  },
  { 
    id: 'athletic', 
    label: 'Атлетичное',
    emoji: '💪',
    description: 'Мускулистое'
  },
  { 
    id: 'curvy', 
    label: 'Полное',
    emoji: '🧑‍🦱',
    description: 'Склонность к набору веса'
  },
];

const StepBodyType = ({ data, updateData }: StepBodyTypeProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Ваш тип телосложения
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Это поможет подобрать оптимальную программу
        </p>

        <div className="grid grid-cols-2 gap-3">
          {BODY_TYPES.map((type) => {
            const isSelected = data.bodyType === type.id;
            return (
              <button
                key={type.id}
                onClick={() => updateData({ bodyType: type.id })}
                className={cn(
                  'relative flex flex-col items-center justify-center p-5 rounded-xl border-2 transition-all',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
                <span className="text-4xl mb-2">{type.emoji}</span>
                <span className="font-semibold text-foreground text-sm">{type.label}</span>
                <span className="text-xs text-muted-foreground mt-1">{type.description}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepBodyType;
