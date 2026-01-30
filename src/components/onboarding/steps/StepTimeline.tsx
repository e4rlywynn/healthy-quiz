import { cn } from '@/lib/utils';
import { Check, Zap, Clock, Calendar, Target } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepTimelineProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const TIMELINES = [
  { 
    id: '1_month', 
    label: '1 месяц', 
    description: 'Быстрый старт',
    icon: Zap,
    iconColor: 'text-amber-500'
  },
  { 
    id: '3_months', 
    label: '3 месяца', 
    description: 'Оптимальный срок',
    icon: Clock,
    iconColor: 'text-emerald-500'
  },
  { 
    id: '6_months', 
    label: '6 месяцев', 
    description: 'Устойчивый результат',
    icon: Calendar,
    iconColor: 'text-blue-500'
  },
  { 
    id: 'no_rush', 
    label: 'Не тороплюсь', 
    description: 'В своём темпе',
    icon: Target,
    iconColor: 'text-violet-500'
  },
];

const StepTimeline = ({ data, updateData }: StepTimelineProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          За какой срок хотите достичь целей?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Это поможет нам составить план
        </p>

        <div className="space-y-3">
          {TIMELINES.map((timeline) => {
            const isSelected = data.timeline === timeline.id;
            const Icon = timeline.icon;
            
            return (
              <button
                key={timeline.id}
                onClick={() => updateData({ timeline: timeline.id })}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                <div className={cn(
                  'w-12 h-12 rounded-full flex items-center justify-center',
                  isSelected ? 'bg-primary/20' : 'bg-muted'
                )}>
                  <Icon className={cn('w-6 h-6', timeline.iconColor)} />
                </div>
                
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-foreground">{timeline.label}</h3>
                  <p className="text-sm text-muted-foreground">{timeline.description}</p>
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

export default StepTimeline;
