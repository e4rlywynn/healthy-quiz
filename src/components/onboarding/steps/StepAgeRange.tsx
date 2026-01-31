import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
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
    emoji: '🌟',
    gradient: 'from-emerald-400 to-teal-500'
  },
  { 
    id: '30-39', 
    label: '30-39',
    description: 'Активный образ жизни',
    emoji: '💫',
    gradient: 'from-blue-400 to-indigo-500'
  },
  { 
    id: '40-49', 
    label: '40-49',
    description: 'Опыт и мудрость',
    emoji: '✨',
    gradient: 'from-violet-400 to-purple-500'
  },
  { 
    id: '50+', 
    label: '50+',
    description: 'Гармония и баланс',
    emoji: '🌿',
    gradient: 'from-amber-400 to-orange-500'
  },
];

const StepAgeRange = ({ data, updateData }: StepAgeRangeProps) => {
  const handleSelect = (rangeId: string) => {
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl font-extrabold text-foreground mb-3">
            Ваш возраст
          </h2>
          <p className="text-muted-foreground text-lg">
            Программа адаптируется под ваши потребности
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {AGE_RANGES.map((range, index) => {
            const isSelected = data.ageRange === range.id;
            return (
              <motion.button
                key={range.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.08 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelect(range.id)}
                className={cn(
                  'relative flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300 overflow-hidden group',
                  isSelected
                    ? 'border-primary ring-2 ring-primary/20 shadow-lg shadow-primary/10'
                    : 'border-border/50 hover:border-primary/40 bg-card'
                )}
              >
                {/* Gradient background */}
                <div className={cn(
                  'absolute inset-0 transition-opacity duration-300 bg-gradient-to-br',
                  range.gradient,
                  isSelected ? 'opacity-15' : 'opacity-5 group-hover:opacity-10'
                )} />
                
                {/* Emoji decoration */}
                <span className="absolute top-3 left-3 text-lg opacity-60">
                  {range.emoji}
                </span>

                <span className={cn(
                  'relative text-4xl font-extrabold mb-2 bg-gradient-to-r bg-clip-text text-transparent',
                  range.gradient
                )}>
                  {range.label}
                </span>
                <span className="relative text-sm text-muted-foreground font-medium">
                  {range.description}
                </span>
                
                {isSelected && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-md"
                  >
                    <svg className="w-3.5 h-3.5 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepAgeRange;
