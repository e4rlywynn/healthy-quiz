import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle2, Brain, Activity, Heart, Sparkles } from 'lucide-react';

interface AnalysisStep {
  icon: typeof Brain;
  label: string;
  delay: number;
}

const analysisSteps: AnalysisStep[] = [
  { icon: Brain, label: 'Анализ образа жизни...', delay: 0 },
  { icon: Activity, label: 'Оценка физической активности...', delay: 1500 },
  { icon: Heart, label: 'Определение проблемных зон...', delay: 3000 },
  { icon: Sparkles, label: 'Подбор персональной программы...', delay: 4500 },
];

interface StepAnalysisProps {
  onComplete: () => void;
}

export default function StepAnalysis({ onComplete }: StepAnalysisProps) {
  const [currentAnalysisStep, setCurrentAnalysisStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    analysisSteps.forEach((step, index) => {
      // Show step
      timers.push(setTimeout(() => {
        setCurrentAnalysisStep(index);
      }, step.delay));

      // Complete step
      timers.push(setTimeout(() => {
        setCompletedSteps(prev => [...prev, index]);
      }, step.delay + 1200));
    });

    // Final completion
    timers.push(setTimeout(() => {
      setIsComplete(true);
    }, 6000));

    // Auto-advance
    timers.push(setTimeout(() => {
      onComplete();
    }, 7000));

    return () => timers.forEach(t => clearTimeout(t));
  }, [onComplete]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
      {/* Animated background circle */}
      <motion.div 
        className="relative mb-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative">
          {/* Spinning ring */}
          <motion.div 
            className="absolute inset-0 rounded-full border-4 border-primary/30 border-t-primary"
            animate={{ rotate: isComplete ? 0 : 360 }}
            transition={{ duration: 1.5, repeat: isComplete ? 0 : Infinity, ease: "linear" }}
          />
          
          {/* Center icon */}
          <AnimatePresence mode="wait">
            {isComplete ? (
              <motion.div
                key="complete"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <CheckCircle2 className="w-16 h-16 text-primary" />
              </motion.div>
            ) : (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Title */}
      <motion.h2 
        className="text-2xl font-bold text-foreground mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {isComplete ? 'Анализ завершён!' : 'Анализируем ваши ответы'}
      </motion.h2>
      
      <motion.p 
        className="text-muted-foreground mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {isComplete 
          ? 'Мы подобрали для вас идеальное решение'
          : 'Подождите, это займёт несколько секунд...'
        }
      </motion.p>

      {/* Analysis steps */}
      <div className="w-full max-w-sm space-y-3">
        {analysisSteps.map((step, index) => {
          const Icon = step.icon;
          const isActive = currentAnalysisStep >= index;
          const isCompleted = completedSteps.includes(index);

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ 
                opacity: isActive ? 1 : 0.3, 
                x: 0 
              }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                isCompleted 
                  ? 'bg-primary/10 border border-primary/30' 
                  : isActive 
                    ? 'bg-card border border-border' 
                    : 'bg-muted/30'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                isCompleted 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted'
              }`}>
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <Icon className={`w-5 h-5 ${isActive ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
                )}
              </div>
              <span className={`text-sm font-medium ${
                isCompleted ? 'text-primary' : isActive ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {step.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Progress dots */}
      <motion.div 
        className="flex gap-2 mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className={`w-2 h-2 rounded-full transition-colors ${
              completedSteps.length > i ? 'bg-primary' : 'bg-muted'
            }`}
            animate={currentAnalysisStep === i && !completedSteps.includes(i) ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        ))}
      </motion.div>
    </div>
  );
}
