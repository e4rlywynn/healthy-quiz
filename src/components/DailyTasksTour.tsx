import { useState, useEffect } from 'react';
import { X, Phone, Footprints, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface DailyTourStep {
  id: string;
  targetSelector: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  position: 'top' | 'bottom' | 'left' | 'right';
  action?: () => void;
}

const DAILY_TOUR_STORAGE_KEY = 'daily_tasks_tour_completed';
const MAIN_TOUR_COMPLETED_KEY = 'onboarding_tour_completed';

export function DailyTasksTour() {
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [highlightRect, setHighlightRect] = useState<DOMRect | null>(null);

  const TOUR_STEPS: DailyTourStep[] = [
    {
      id: 'call_task',
      targetSelector: '[data-tour="daily-call"]',
      title: 'Ответьте на звонок!',
      description: 'Обязательно возьмите трубку — скоро вам позвонит менеджер для составления персонального плана. После разговора не забудьте отметить выполнение, нажав на эту кнопку.',
      icon: <Phone className="w-5 h-5" />,
      position: 'bottom',
    },
    {
      id: 'activity_task',
      targetSelector: '[data-daily-task="log_activity"]',
      title: 'Записывайте активность',
      description: 'Нажмите сюда, чтобы открыть трекер активности и записать свои шаги, калории и другие показатели.',
      icon: <Footprints className="w-5 h-5" />,
      position: 'bottom',
      action: () => {
        navigate('/activity');
      },
    },
  ];

  useEffect(() => {
    const dailyTourCompleted = localStorage.getItem(DAILY_TOUR_STORAGE_KEY);
    
    if (dailyTourCompleted) {
      return;
    }

    // Listen for main tour completion
    const checkMainTourCompletion = () => {
      const mainTourCompleted = localStorage.getItem(MAIN_TOUR_COMPLETED_KEY);
      if (mainTourCompleted) {
        // Wait 3 seconds after main tour completes
        const timer = setTimeout(() => {
          setIsActive(true);
        }, 3000);
        return () => clearTimeout(timer);
      }
    };

    // Initial check
    const cleanup = checkMainTourCompletion();
    
    // Also set up a storage event listener for when main tour completes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === MAIN_TOUR_COMPLETED_KEY && e.newValue === 'true') {
        setTimeout(() => {
          setIsActive(true);
        }, 3000);
      }
    };

    // Also poll for changes (for same-tab updates)
    const pollInterval = setInterval(() => {
      const mainTourCompleted = localStorage.getItem(MAIN_TOUR_COMPLETED_KEY);
      const dailyTourDone = localStorage.getItem(DAILY_TOUR_STORAGE_KEY);
      if (mainTourCompleted && !dailyTourDone && !isActive) {
        setTimeout(() => {
          setIsActive(true);
        }, 3000);
        clearInterval(pollInterval);
      }
    }, 500);

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      if (cleanup) cleanup();
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(pollInterval);
    };
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;

    const updatePositions = () => {
      const currentStep = TOUR_STEPS[currentStepIndex];
      const targetElement = document.querySelector(currentStep.targetSelector);

      if (targetElement) {
        const rect = targetElement.getBoundingClientRect();
        setHighlightRect(rect);

        let top = 0;
        let left = 0;
        const tooltipWidth = 320;
        const tooltipHeight = 180;
        const offset = 16;

        switch (currentStep.position) {
          case 'bottom':
            top = rect.bottom + offset;
            left = rect.left + rect.width / 2 - tooltipWidth / 2;
            break;
          case 'top':
            top = rect.top - tooltipHeight - offset;
            left = rect.left + rect.width / 2 - tooltipWidth / 2;
            break;
          case 'left':
            top = rect.top + rect.height / 2 - tooltipHeight / 2;
            left = rect.left - tooltipWidth - offset;
            break;
          case 'right':
            top = rect.top + rect.height / 2 - tooltipHeight / 2;
            left = rect.right + offset;
            break;
        }

        left = Math.max(16, Math.min(left, window.innerWidth - tooltipWidth - 16));
        top = Math.max(16, Math.min(top, window.innerHeight - tooltipHeight - 16));

        setTooltipPosition({ top, left });
      }
    };

    updatePositions();

    const currentStep = TOUR_STEPS[currentStepIndex];
    const targetElement = document.querySelector(currentStep.targetSelector);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    const timer = setTimeout(updatePositions, 500);
    window.addEventListener('resize', updatePositions);
    window.addEventListener('scroll', updatePositions, true);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updatePositions);
      window.removeEventListener('scroll', updatePositions, true);
    };
  }, [isActive, currentStepIndex]);

  const handleNext = () => {
    const currentStep = TOUR_STEPS[currentStepIndex];
    
    if (currentStep.action) {
      completeTour();
      currentStep.action();
      return;
    }

    if (currentStepIndex < TOUR_STEPS.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      completeTour();
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const completeTour = () => {
    localStorage.setItem(DAILY_TOUR_STORAGE_KEY, 'true');
    setIsActive(false);
  };

  const handleSkip = () => {
    completeTour();
  };

  if (!isActive) return null;

  const currentStep = TOUR_STEPS[currentStepIndex];

  return (
    <AnimatePresence>
      {isActive && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60"
            onClick={handleSkip}
          />

          {highlightRect && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed z-[101] rounded-xl pointer-events-none"
              style={{
                top: highlightRect.top - 4,
                left: highlightRect.left - 4,
                width: highlightRect.width + 8,
                height: highlightRect.height + 8,
                boxShadow: '0 0 0 4000px rgba(0, 0, 0, 0.6), 0 0 0 4px hsl(var(--primary))',
              }}
            />
          )}

          <motion.div
            key={currentStep.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed z-[102] w-[320px] bg-card rounded-2xl border border-border shadow-2xl p-4"
            style={{
              top: tooltipPosition.top,
              left: tooltipPosition.left,
            }}
          >
            <button
              onClick={handleSkip}
              className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                {currentStep.icon}
              </div>
              <h3 className="font-semibold text-foreground text-base">
                {currentStep.title}
              </h3>
            </div>

            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              {currentStep.description}
            </p>

            <div className="flex items-center justify-between">
              <div className="flex gap-1.5">
                {TOUR_STEPS.map((_, index) => (
                  <div
                    key={index}
                    className={cn(
                      "w-2 h-2 rounded-full transition-colors",
                      index === currentStepIndex 
                        ? "bg-primary" 
                        : index < currentStepIndex 
                          ? "bg-primary/40" 
                          : "bg-muted"
                    )}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                {currentStepIndex > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handlePrev}
                  >
                    Назад
                  </Button>
                )}
                <Button
                  size="sm"
                  onClick={handleNext}
                  className="gap-1"
                >
                  {currentStepIndex === TOUR_STEPS.length - 1 || currentStep.action ? 'Понятно' : 'Далее'}
                  {currentStepIndex < TOUR_STEPS.length - 1 && !currentStep.action && (
                    <ArrowRight className="w-3.5 h-3.5" />
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function resetDailyTasksTour() {
  localStorage.removeItem(DAILY_TOUR_STORAGE_KEY);
}
