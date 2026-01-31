import { NumberSlider } from '@/components/ui/number-slider';
import { Ruler, Scale, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepBodyMetricsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const StepBodyMetrics = ({ data, updateData }: StepBodyMetricsProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.bodyMetrics.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.bodyMetrics.subtitle')}
        </p>

        <div className="space-y-8">
          {/* Age Slider */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              {t('quiz.bodyMetrics.age')}
            </div>
            <NumberSlider
              value={data.age}
              onChange={(value) => updateData({ age: value })}
              min={18}
              max={80}
              unit={` ${t('quiz.bodyMetrics.years')}`}
            />
          </div>

          {/* Height Slider */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Ruler className="w-4 h-4 text-muted-foreground" />
              {t('quiz.bodyMetrics.height')}
            </div>
            <NumberSlider
              value={data.heightCm}
              onChange={(value) => updateData({ heightCm: value })}
              min={140}
              max={210}
              unit={` ${t('quiz.bodyMetrics.cm')}`}
            />
          </div>

          {/* Weight Slider */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Scale className="w-4 h-4 text-muted-foreground" />
              {t('quiz.bodyMetrics.weight')}
            </div>
            <NumberSlider
              value={data.weightKg}
              onChange={(value) => updateData({ weightKg: value })}
              min={40}
              max={150}
              unit={` ${t('quiz.bodyMetrics.kg')}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepBodyMetrics;