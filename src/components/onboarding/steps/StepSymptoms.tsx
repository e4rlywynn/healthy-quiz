import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepSymptomsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const SYMPTOMS = [
  { id: 'fatigue', icon: '😴', translationKey: 'fatigue' },
  { id: 'headache', icon: '🤕', translationKey: 'headache' },
  { id: 'stress', icon: '😰', translationKey: 'stress' },
  { id: 'sleep', icon: '🌙', translationKey: 'sleep' },
  { id: 'digestion', icon: '🍽️', translationKey: 'digestion' },
  { id: 'weight', icon: '⚖️', translationKey: 'weight' },
  { id: 'skin', icon: '✨', translationKey: 'skin' },
  { id: 'joints', icon: '🦴', translationKey: 'joints' },
  { id: 'immunity', icon: '🤒', translationKey: 'immunity' },
  { id: 'energy', icon: '🔋', translationKey: 'energy' },
  { id: 'focus', icon: '🧠', translationKey: 'focus' },
  { id: 'mood', icon: '🎭', translationKey: 'mood' },
];

const StepSymptoms = ({ data, updateData }: StepSymptomsProps) => {
  const { t } = useTranslation();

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
          {t('quiz.symptoms.title')}
        </h2>
        
        <p className="text-muted-foreground text-center">
          {t('quiz.symptoms.subtitle')}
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
                  {t(`quiz.symptoms.${symptom.translationKey}`)}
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