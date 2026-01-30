import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepWaterIntakeProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const WATER_OPTIONS = [
  { 
    id: 'less_1l', 
    label: 'Менее 1 литра', 
    description: 'Пью мало воды',
    icon: '💧'
  },
  { 
    id: '1_2l', 
    label: '1-2 литра', 
    description: 'Стараюсь пить достаточно',
    icon: '💧💧'
  },
  { 
    id: '2_3l', 
    label: '2-3 литра', 
    description: 'Слежу за водным балансом',
    icon: '💧💧💧'
  },
  { 
    id: 'more_3l', 
    label: 'Более 3 литров', 
    description: 'Пью много воды',
    icon: '🌊'
  },
];

const StepWaterIntake = ({ data, updateData }: StepWaterIntakeProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Сколько воды вы пьёте в день?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Водный баланс важен для здоровья
        </p>

        <div className="space-y-3">
          {WATER_OPTIONS.map((option) => {
            const isSelected = data.waterIntake === option.id;
            return (
              <button
                key={option.id}
                onClick={() => updateData({ waterIntake: option.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-2xl">{option.icon}</span>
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

export default StepWaterIntake;
