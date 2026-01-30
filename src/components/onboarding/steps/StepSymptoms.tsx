import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepSymptomsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const SYMPTOMS = [
  { id: 'fatigue', label: 'Усталость', icon: '😴' },
  { id: 'headache', label: 'Головные боли', icon: '🤕' },
  { id: 'stress', label: 'Стресс и тревога', icon: '😰' },
  { id: 'sleep', label: 'Проблемы со сном', icon: '🌙' },
  { id: 'digestion', label: 'Проблемы с ЖКТ', icon: '🍽️' },
  { id: 'weight', label: 'Лишний вес', icon: '⚖️' },
  { id: 'skin', label: 'Проблемы с кожей', icon: '✨' },
  { id: 'joints', label: 'Боли в суставах', icon: '🦴' },
  { id: 'immunity', label: 'Частые простуды', icon: '🤒' },
  { id: 'energy', label: 'Низкая энергия', icon: '🔋' },
  { id: 'focus', label: 'Сложности с концентрацией', icon: '🧠' },
  { id: 'mood', label: 'Перепады настроения', icon: '🎭' },
];

const StepSymptoms = ({ data, updateData }: StepSymptomsProps) => {
  const toggleSymptom = (id: string) => {
    const newSymptoms = data.symptoms.includes(id)
      ? data.symptoms.filter((s) => s !== id)
      : [...data.symptoms, id];
    updateData({ symptoms: newSymptoms });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Что вас беспокоит?
        </h2>
        
        <p className="text-muted-foreground text-center">
          Выберите один или несколько симптомов
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3">
          {SYMPTOMS.map((symptom) => {
            const isSelected = data.symptoms.includes(symptom.id);
            return (
              <button
                key={symptom.id}
                onClick={() => toggleSymptom(symptom.id)}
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
                <span className="text-2xl mb-2">{symptom.icon}</span>
                <span className="text-sm font-medium text-foreground text-center">
                  {symptom.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepSymptoms;
