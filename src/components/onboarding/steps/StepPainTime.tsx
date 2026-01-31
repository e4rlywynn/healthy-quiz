import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepPainTimeProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const PAIN_TIMES = [
  { 
    id: 'morning', 
    label: 'Утром',
    description: 'Когда только встаю с кровати',
    icon: '🌅'
  },
  { 
    id: 'evening', 
    label: 'Вечером',
    description: 'После нагрузки или усилий',
    icon: '🌙'
  },
  { 
    id: 'during_movement', 
    label: 'При движении',
    description: 'При ходьбе, подъёме по лестнице или наклонах',
    icon: '🚶‍♂️'
  },
  { 
    id: 'constant', 
    label: 'Постоянно',
    description: 'Боль присутствует всё время',
    icon: '⏰'
  },
];

const StepPainTime = ({ data, updateData }: StepPainTimeProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Когда вы сильнее всего ощущаете дискомфорт или боль?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Выберите наиболее актуальный для вас вариант — это важно
        </p>

        <div className="space-y-3">
          {PAIN_TIMES.map((time) => {
            const isSelected = data.painTime === time.id;
            return (
              <button
                key={time.id}
                onClick={() => updateData({ painTime: time.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{time.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{time.label}</h3>
                  <p className="text-sm text-muted-foreground">{time.description}</p>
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

export default StepPainTime;
