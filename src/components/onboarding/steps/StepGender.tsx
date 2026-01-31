import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepGenderProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const GENDERS = [
  { id: 'male', label: 'Мужчина', icon: '👨', emoji: '💪' },
  { id: 'female', label: 'Женщина', icon: '👩', emoji: '✨' },
];

const StepGender = ({ data, updateData }: StepGenderProps) => {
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
            Укажите ваш пол
          </h2>
          <p className="text-muted-foreground text-lg">
            Это поможет подобрать программу
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-5">
          {GENDERS.map((gender, index) => {
            const isSelected = data.gender === gender.id;
            return (
              <motion.button
                key={gender.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => updateData({ gender: gender.id })}
                className={cn(
                  'relative flex flex-col items-center justify-center p-8 rounded-3xl border-2 transition-all duration-300',
                  'group overflow-hidden',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                    : 'border-border hover:border-primary/40 bg-card hover:bg-accent/30'
                )}
              >
                {/* Background glow on selection */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"
                  />
                )}

                {/* Checkmark */}
                {isSelected && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-4 right-4 w-7 h-7 bg-primary rounded-full flex items-center justify-center shadow-lg"
                  >
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </motion.div>
                )}

                {/* Icon container with gradient */}
                <div className={cn(
                  "relative w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300",
                  isSelected 
                    ? "bg-gradient-to-br from-primary/30 to-primary/10" 
                    : "bg-gradient-to-br from-secondary to-accent/30 group-hover:from-primary/20 group-hover:to-primary/5"
                )}>
                  <span className="text-5xl relative z-10">{gender.icon}</span>
                </div>

                <span className={cn(
                  "text-xl font-bold transition-colors",
                  isSelected ? "text-primary" : "text-foreground"
                )}>
                  {gender.label}
                </span>

                {/* Decorative emoji */}
                <span className="absolute bottom-3 right-3 text-lg opacity-40 group-hover:opacity-60 transition-opacity">
                  {gender.emoji}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepGender;
