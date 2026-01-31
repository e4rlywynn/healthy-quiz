import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepLifestyleProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const LIFESTYLE_OPTIONS = [
  { 
    id: 'office', 
    label: 'Офисная работа',
    description: 'Большую часть дня сижу',
    icon: '💻'
  },
  { 
    id: 'active_work', 
    label: 'Активная работа',
    description: 'Много двигаюсь на работе',
    icon: '🚶'
  },
  { 
    id: 'remote', 
    label: 'Удалённая работа',
    description: 'Работаю из дома',
    icon: '🏠'
  },
  { 
    id: 'student', 
    label: 'Учёба',
    description: 'Студент или школьник',
    icon: '📚'
  },
  { 
    id: 'parent', 
    label: 'Родитель',
    description: 'Забочусь о детях',
    icon: '👨‍👩‍👧'
  },
  { 
    id: 'retired', 
    label: 'На пенсии',
    description: 'Свободное время',
    icon: '🌅'
  },
];

const StepLifestyle = ({ data, updateData }: StepLifestyleProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Ваш образ жизни
        </h2>
        
        <p className="text-muted-foreground text-center">
          Это поможет адаптировать рекомендации
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3">
          {LIFESTYLE_OPTIONS.map((option) => {
            const isSelected = data.lifestyle === option.id;
            return (
              <button
                key={option.id}
                onClick={() => updateData({ lifestyle: option.id })}
                className={cn(
                  'relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all',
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
                <span className="text-3xl mb-2">{option.icon}</span>
                <span className="font-semibold text-foreground text-sm text-center">{option.label}</span>
                <span className="text-xs text-muted-foreground text-center mt-1">{option.description}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepLifestyle;
