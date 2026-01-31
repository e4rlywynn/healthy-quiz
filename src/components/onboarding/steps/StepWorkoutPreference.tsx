import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepWorkoutPreferenceProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const WORKOUT_PREFERENCES = [
  { id: 'home', icon: '🏠', translationKey: 'home' },
  { id: 'gym', icon: '🏋️', translationKey: 'gym' },
  { id: 'outdoor', icon: '🌳', translationKey: 'outdoor' },
  { id: 'mixed', icon: '🔄', translationKey: 'mixed' },
];

const StepWorkoutPreference = ({ data, updateData }: StepWorkoutPreferenceProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.workoutPreference.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.workoutPreference.subtitle')}
        </p>

        <div className="grid grid-cols-2 gap-4">
          {WORKOUT_PREFERENCES.map((pref) => {
            const isSelected = data.workoutPreference === pref.id;
            return (
              <button
                key={pref.id}
                onClick={() => updateData({ workoutPreference: pref.id })}
                className={cn(
                  'relative flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                    : 'border-border/50 hover:border-primary/50 bg-card'
                )}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary-foreground" />
                  </div>
                )}
                <span className="text-4xl mb-3">{pref.icon}</span>
                <span className="font-semibold text-foreground">
                  {t(`quiz.workoutPreference.${pref.translationKey}.label`)}
                </span>
                <span className="text-xs text-muted-foreground mt-1">
                  {t(`quiz.workoutPreference.${pref.translationKey}.description`)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepWorkoutPreference;