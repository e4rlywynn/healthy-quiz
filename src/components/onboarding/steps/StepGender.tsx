import { cn } from '@/lib/utils';
import { Check, User2, Users2 } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepGenderProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const GENDERS = [
  { id: 'male', label: 'Мужчина', icon: '👨' },
  { id: 'female', label: 'Женщина', icon: '👩' },
];

const StepGender = ({ data, updateData }: StepGenderProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Укажите ваш пол
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Это поможет подобрать программу
        </p>

        <div className="grid grid-cols-2 gap-4">
          {GENDERS.map((gender) => {
            const isSelected = data.gender === gender.id;
            return (
              <button
                key={gender.id}
                onClick={() => updateData({ gender: gender.id })}
                className={cn(
                  'relative flex flex-col items-center justify-center p-8 rounded-2xl border-2 transition-all',
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50 bg-card'
                )}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
                <span className="text-5xl mb-3">{gender.icon}</span>
                <span className="text-lg font-medium text-foreground">
                  {gender.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepGender;
