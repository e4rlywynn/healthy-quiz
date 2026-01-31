import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepGoalsProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const GOALS = [
  { id: 'lose_weight', label: 'Похудеть', icon: '🏃' },
  { id: 'gain_muscle', label: 'Набрать мышцы', icon: '💪' },
  { id: 'improve_sleep', label: 'Улучшить сон', icon: '😴' },
  { id: 'reduce_stress', label: 'Снизить стресс', icon: '🧘' },
  { id: 'more_energy', label: 'Больше энергии', icon: '⚡' },
  { id: 'healthy_eating', label: 'Здоровое питание', icon: '🥗' },
  { id: 'quit_habits', label: 'Избавиться от вредных привычек', icon: '🚫' },
  { id: 'improve_skin', label: 'Улучшить кожу', icon: '✨' },
  { id: 'strengthen_immunity', label: 'Укрепить иммунитет', icon: '🛡️' },
  { id: 'mental_health', label: 'Ментальное здоровье', icon: '🧠' },
  { id: 'flexibility', label: 'Гибкость и подвижность', icon: '🤸' },
  { id: 'overall_health', label: 'Общее здоровье', icon: '❤️' },
];

const StepGoals = ({ data, updateData }: StepGoalsProps) => {
  const toggleGoal = (id: string) => {
    const newGoals = data.goals.includes(id)
      ? data.goals.filter((g) => g !== id)
      : [...data.goals, id];
    updateData({ goals: newGoals });
  };

  return (
    <div className="flex-1 flex flex-col">
      <motion.div 
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-3xl font-extrabold text-foreground text-center mb-3">
          Каких целей хотите достичь?
        </h2>
        
        <p className="text-muted-foreground text-center text-lg">
          Выберите важные для вас цели
        </p>
      </motion.div>

      <div className="flex-1 overflow-y-auto -mx-1 px-1">
        <div className="grid grid-cols-2 gap-3">
          {GOALS.map((goal, index) => {
            const isSelected = data.goals.includes(goal.id);
            return (
              <motion.button
                key={goal.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => toggleGoal(goal.id)}
                className={cn(
                  'quiz-option relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300',
                  isSelected && 'quiz-option-selected'
                )}
              >
                {isSelected && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-md"
                  >
                    <Check className="w-3.5 h-3.5 text-primary-foreground" />
                  </motion.div>
                )}
                
                <motion.div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center mb-2 transition-all duration-300",
                    isSelected 
                      ? "quiz-option-icon-selected" 
                      : "quiz-option-icon"
                  )}
                  animate={isSelected ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-2xl">{goal.icon}</span>
                </motion.div>
                
                <span className={cn(
                  "text-sm font-semibold text-center transition-colors",
                  isSelected ? "text-primary" : "text-foreground"
                )}>
                  {goal.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StepGoals;
