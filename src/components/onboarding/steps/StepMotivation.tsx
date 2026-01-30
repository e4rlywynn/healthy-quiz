import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepMotivationProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const MOTIVATIONS = [
  { 
    id: 'health', 
    label: 'Улучшить здоровье', 
    description: 'Хочу чувствовать себя лучше',
    icon: '❤️'
  },
  { 
    id: 'appearance', 
    label: 'Улучшить внешний вид', 
    description: 'Хочу нравиться себе в зеркале',
    icon: '✨'
  },
  { 
    id: 'energy', 
    label: 'Больше энергии', 
    description: 'Хочу быть активным весь день',
    icon: '⚡'
  },
  { 
    id: 'sport', 
    label: 'Спортивные цели', 
    description: 'Подготовка к соревнованиям или марафону',
    icon: '🏆'
  },
  { 
    id: 'doctor', 
    label: 'Рекомендации врача', 
    description: 'Врач посоветовал изменить образ жизни',
    icon: '👨‍⚕️'
  },
];

const StepMotivation = ({ data, updateData }: StepMotivationProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Что вас мотивирует?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Понимание мотивации поможет не сдаваться
        </p>

        <div className="space-y-3">
          {MOTIVATIONS.map((motivation) => {
            const isSelected = data.motivation === motivation.id;
            return (
              <button
                key={motivation.id}
                onClick={() => updateData({ motivation: motivation.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                <span className="text-3xl">{motivation.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{motivation.label}</h3>
                  <p className="text-sm text-muted-foreground">{motivation.description}</p>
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

export default StepMotivation;
