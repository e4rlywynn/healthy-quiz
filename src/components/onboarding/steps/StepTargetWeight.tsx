import { ScrollNumberPicker } from '@/components/ui/scroll-number-picker';
import { Target } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepTargetWeightProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const StepTargetWeight = ({ data, updateData }: StepTargetWeightProps) => {
  const { t } = useTranslation();
  const currentWeight = data.weightKg ?? 70;
  const targetWeight = data.targetWeight ?? currentWeight;
  const difference = targetWeight - currentWeight;

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Target className="w-7 h-7 text-primary" />
        </div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.targetWeight.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-6">
          {t('quiz.targetWeight.subtitle')}
        </p>

        <div className="space-y-6">
          {/* Current vs Target comparison */}
          <div className="flex items-center justify-center gap-6 mb-4">
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-1">
                <span className="text-lg font-bold text-muted-foreground">{currentWeight}</span>
              </div>
              <span className="text-xs text-muted-foreground">{t('common.current')}</span>
            </div>
            
            <div className="text-xl text-muted-foreground">→</div>
            
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mb-1 border-2 border-primary">
                <span className="text-lg font-bold text-primary">{targetWeight}</span>
              </div>
              <span className="text-xs text-muted-foreground">{t('common.goal')}</span>
            </div>
          </div>

          {/* Scroll picker for target weight */}
          <div className="flex justify-center">
            <ScrollNumberPicker
              value={data.targetWeight ?? currentWeight}
              onChange={(value) => updateData({ targetWeight: value })}
              min={40}
              max={150}
              unit={t('quiz.bodyMetrics.kg')}
            />
          </div>

          {/* Difference indicator */}
          {data.targetWeight && (
            <div className={`text-center p-3 rounded-xl mx-auto max-w-xs ${
              difference < 0 ? 'bg-emerald-500/10 text-emerald-600' : 
              difference > 0 ? 'bg-orange-500/10 text-orange-600' : 
              'bg-blue-500/10 text-blue-600'
            }`}>
              {difference < 0 
                ? t('common.goalLose', { value: Math.abs(difference).toFixed(1) })
                : difference > 0 
                ? t('common.goalGain', { value: difference.toFixed(1) })
                : t('common.goalMaintain')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StepTargetWeight;
