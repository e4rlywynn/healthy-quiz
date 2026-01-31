import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepWorkoutPreferenceProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const WORKOUT_PREFERENCES = [
  { 
    id: 'home', 
    label: 'Дома',
    description: 'Без оборудования',
    icon: '🏠'
  },
  { 
    id: 'gym', 
    label: 'В зале',
    description: 'С тренажёрами',
    icon: '🏋️'
  },
  { 
    id: 'outdoor', 
    label: 'На улице',
    description: 'Бег, ходьба, спорт',
    icon: '🌳'
  },
  { 
    id: 'mixed', 
    label: 'Комбинация',
    description: 'Разные варианты',
    icon: '🔄'
  },
];

const StepWorkoutPreference = ({ data, updateData }: StepWorkoutPreferenceProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Где вы предпочитаете заниматься?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Мы подберём подходящие упражнения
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
                <span className="font-semibold text-foreground">{pref.label}</span>
                <span className="text-xs text-muted-foreground mt-1">{pref.description}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepWorkoutPreference;
