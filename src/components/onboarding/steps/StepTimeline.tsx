import { cn } from '@/lib/utils';
import { Check, Zap, Clock, Calendar, Target } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepTimelineProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const TIMELINES = [
  { id: '1_month', icon: Zap, iconColor: 'text-amber-500', translationKey: '1_month' },
  { id: '3_months', icon: Clock, iconColor: 'text-emerald-500', translationKey: '3_months' },
  { id: '6_months', icon: Calendar, iconColor: 'text-blue-500', translationKey: '6_months' },
  { id: 'no_rush', icon: Target, iconColor: 'text-violet-500', translationKey: 'no_rush' },
];

const StepTimeline = ({ data, updateData }: StepTimelineProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.timeline.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.timeline.subtitle')}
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
                  <h3 className="font-semibold text-foreground">
                    {t(`quiz.timeline.${timeline.translationKey}.label`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`quiz.timeline.${timeline.translationKey}.description`)}
                  </p>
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