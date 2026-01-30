import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepSleepQualityProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const SLEEP_OPTIONS = [
  { 
    id: 'poor', 
    label: 'Плохо сплю', 
    description: 'Менее 5 часов, частые пробуждения',
    icon: '😫'
  },
  { 
    id: 'average', 
    label: 'Средне', 
    description: '5-6 часов, иногда проблемы с засыпанием',
    icon: '😐'
  },
  { 
    id: 'good', 
    label: 'Хорошо', 
    description: '7-8 часов, просыпаюсь отдохнувшим',
    icon: '😊'
  },
  { 
    id: 'excellent', 
    label: 'Отлично', 
    description: 'Более 8 часов, глубокий сон',
    icon: '😴'
  },
];

const StepSleepQuality = ({ data, updateData }: StepSleepQualityProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Как вы обычно спите?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Качество сна влияет на ваше здоровье
        </p>

        <div className="space-y-3">
          {SLEEP_OPTIONS.map((option) => {
            const isSelected = data.sleepQuality === option.id;
            return (
              <button
                key={option.id}
                onClick={() => updateData({ sleepQuality: option.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{option.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{option.label}</h3>
                  <p className="text-sm text-muted-foreground">{option.description}</p>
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

export default StepSleepQuality;
