import { cn } from '@/lib/utils';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepAgeRangeProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const AGE_RANGES = [
  { 
    id: '18-29', 
    label: '18-29',
    description: 'Молодость и энергия',
    gradient: 'from-emerald-400 to-teal-500'
  },
  { 
    id: '30-39', 
    label: '30-39',
    description: 'Активный образ жизни',
    gradient: 'from-blue-400 to-indigo-500'
  },
  { 
    id: '40-49', 
    label: '40-49',
    description: 'Опыт и мудрость',
    gradient: 'from-violet-400 to-purple-500'
  },
  { 
    id: '50+', 
    label: '50+',
    description: 'Гармония и баланс',
    gradient: 'from-amber-400 to-orange-500'
  },
];

const StepAgeRange = ({ data, updateData }: StepAgeRangeProps) => {
  const handleSelect = (rangeId: string) => {
    updateData({ ageRange: rangeId });
    // Auto-set age based on range for database
    const ageMap: Record<string, number> = {
      '18-29': 25,
      '30-39': 35,
      '40-49': 45,
      '50+': 55,
    };
    updateData({ age: ageMap[rangeId] || 30, ageRange: rangeId });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Ваш возраст
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Программа адаптируется под ваши потребности
        </p>

        <div className="grid grid-cols-2 gap-4">
          {AGE_RANGES.map((range) => {
            const isSelected = data.ageRange === range.id;
            return (
              <button
                key={range.id}
                onClick={() => handleSelect(range.id)}
                className={cn(
                  'relative flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all overflow-hidden',
                  isSelected
                    ? 'border-primary ring-2 ring-primary/30'
                    : 'border-border/50 hover:border-primary/50'
                )}
              >
                {/* Gradient background */}
                <div className={cn(
                  'absolute inset-0 opacity-10 bg-gradient-to-br',
                  range.gradient
                )} />
                
                <span className={cn(
                  'relative text-3xl font-bold mb-1 bg-gradient-to-r bg-clip-text text-transparent',
                  range.gradient
                )}>
                  {range.label}
                </span>
                <span className="relative text-xs text-muted-foreground">
                  {range.description}
                </span>
                
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepAgeRange;
