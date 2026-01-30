import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepMedicalConditionsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const CONDITIONS = [
  { id: 'diabetes', label: 'Диабет', icon: '🩸' },
  { id: 'hypertension', label: 'Гипертония', icon: '❤️‍🔥' },
  { id: 'heart_disease', label: 'Болезни сердца', icon: '💔' },
  { id: 'thyroid', label: 'Проблемы с щитовидкой', icon: '🦋' },
  { id: 'arthritis', label: 'Артрит', icon: '🦴' },
  { id: 'asthma', label: 'Астма', icon: '🌬️' },
  { id: 'back_pain', label: 'Проблемы со спиной', icon: '🔙' },
  { id: 'none', label: 'Нет заболеваний', icon: '✅' },
];

const StepMedicalConditions = ({ data, updateData }: StepMedicalConditionsProps) => {
  const toggleCondition = (id: string) => {
    if (id === 'none') {
      updateData({ medicalConditions: ['none'] });
      return;
    }
    
    let newConditions = data.medicalConditions.filter(c => c !== 'none');
    
    if (newConditions.includes(id)) {
      newConditions = newConditions.filter((c) => c !== id);
    } else {
      newConditions = [...newConditions, id];
    }
    
    updateData({ medicalConditions: newConditions });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Есть ли хронические заболевания?
        </h2>
        
        <p className="text-muted-foreground text-center">
          Это поможет подобрать безопасные рекомендации
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3">
          {CONDITIONS.map((condition) => {
            const isSelected = data.medicalConditions.includes(condition.id);
            return (
              <button
                key={condition.id}
                onClick={() => toggleCondition(condition.id)}
                className={cn(
                  'relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
                <span className="text-2xl mb-2">{condition.icon}</span>
                <span className="text-sm font-medium text-foreground text-center">
                  {condition.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepMedicalConditions;
