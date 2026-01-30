import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepDietProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const DIET_OPTIONS = [
  { id: 'regular', label: 'Обычное питание', icon: '🍽️' },
  { id: 'vegetarian', label: 'Вегетарианство', icon: '🥗' },
  { id: 'vegan', label: 'Веганство', icon: '🌱' },
  { id: 'keto', label: 'Кето', icon: '🥑' },
  { id: 'gluten_free', label: 'Без глютена', icon: '🌾' },
  { id: 'lactose_free', label: 'Без лактозы', icon: '🥛' },
  { id: 'halal', label: 'Халяль', icon: '☪️' },
  { id: 'kosher', label: 'Кошерное', icon: '✡️' },
];

const StepDiet = ({ data, updateData }: StepDietProps) => {
  const toggleDiet = (id: string) => {
    const newDiet = data.dietPreferences.includes(id)
      ? data.dietPreferences.filter((d) => d !== id)
      : [...data.dietPreferences, id];
    updateData({ dietPreferences: newDiet });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Пищевые предпочтения
        </h2>
        
        <p className="text-muted-foreground text-center">
          Выберите подходящие варианты
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3">
          {DIET_OPTIONS.map((option) => {
            const isSelected = data.dietPreferences.includes(option.id);
            return (
              <button
                key={option.id}
                onClick={() => toggleDiet(option.id)}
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
                <span className="text-2xl mb-2">{option.icon}</span>
                <span className="text-sm font-medium text-foreground text-center">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepDiet;
