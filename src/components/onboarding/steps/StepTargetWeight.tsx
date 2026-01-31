import { NumberSlider } from '@/components/ui/number-slider';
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
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Target className="w-8 h-8 text-primary" />
        </div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.targetWeight.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.targetWeight.subtitle')}
        </p>

        <div className="space-y-6">
          <div className="flex items-center justify-center gap-8 mb-4">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-2">
                <span className="text-xl font-bold text-muted-foreground">{currentWeight}</span>
              </div>
              <span className="text-xs text-muted-foreground">{t('common.current')}</span>
            </div>
            
            <div className="text-xl text-muted-foreground">→</div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-2 border-2 border-primary">
                <span className="text-xl font-bold text-primary">{targetWeight}</span>
              </div>
              <span className="text-xs text-muted-foreground">{t('common.goal')}</span>
            </div>
          </div>

          <NumberSlider
            value={data.targetWeight ?? currentWeight}
            onChange={(value) => updateData({ targetWeight: value })}
            min={40}
            max={150}
            step={0.5}
            unit={` ${t('quiz.bodyMetrics.kg')}`}
          />

          {data.targetWeight && (
            <div className={`text-center p-3 rounded-xl ${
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