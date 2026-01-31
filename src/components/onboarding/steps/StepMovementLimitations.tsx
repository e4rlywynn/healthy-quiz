import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepMovementLimitationsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const LIMITATIONS = [
  { 
    id: 'overweight_sedentary', 
    label: 'Лишний вес или малоподвижный образ жизни',
    description: 'Недостаток активности влияет на суставы',
    icon: '🪑'
  },
  { 
    id: 'heavy_work', 
    label: 'Постоянные нагрузки или тяжёлая физическая работа',
    description: 'Суставы страдают от перегрузок',
    icon: '🏋️'
  },
  { 
    id: 'injuries_arthritis', 
    label: 'Травмы, артроз/артрит или возрастные изменения',
    description: 'Хронические проблемы с суставами',
    icon: '🩹'
  },
];

const StepMovementLimitations = ({ data, updateData }: StepMovementLimitationsProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Что больше всего ограничивает вас в движении?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Ваш ответ поможет составить рекомендации, которые подойдут именно вам
        </p>

        <div className="space-y-3">
          {LIMITATIONS.map((limitation) => {
            const isSelected = data.movementLimitation === limitation.id;
            return (
              <button
                key={limitation.id}
                onClick={() => updateData({ movementLimitation: limitation.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{limitation.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{limitation.label}</h3>
                  <p className="text-sm text-muted-foreground">{limitation.description}</p>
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

export default StepMovementLimitations;
