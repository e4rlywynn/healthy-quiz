import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Ruler, Scale, Calendar } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepBodyMetricsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const StepBodyMetrics = ({ data, updateData }: StepBodyMetricsProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Расскажите о себе
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Эти данные помогут подобрать персональные рекомендации
        </p>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              Возраст
            </Label>
            <div className="relative">
              <Input
                type="number"
                placeholder="25"
                value={data.age ?? ''}
                onChange={(e) => updateData({ age: e.target.value ? parseInt(e.target.value) : null })}
                className="text-lg h-12 pr-12"
                min={1}
                max={120}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                лет
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Ruler className="w-4 h-4 text-muted-foreground" />
              Рост
            </Label>
            <div className="relative">
              <Input
                type="number"
                placeholder="170"
                value={data.heightCm ?? ''}
                onChange={(e) => updateData({ heightCm: e.target.value ? parseInt(e.target.value) : null })}
                className="text-lg h-12 pr-12"
                min={50}
                max={250}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                см
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-muted-foreground" />
              Вес
            </Label>
            <div className="relative">
              <Input
                type="number"
                placeholder="65"
                value={data.weightKg ?? ''}
                onChange={(e) => updateData({ weightKg: e.target.value ? parseFloat(e.target.value) : null })}
                className="text-lg h-12 pr-12"
                min={20}
                max={300}
                step={0.1}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                кг
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepBodyMetrics;
