import { useState, useEffect } from 'react';
import { X, Phone, Pill, Activity, Heart, Dumbbell, Users, Stethoscope, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface TourStep {
  id: string;
  targetSelector: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  position: 'top' | 'bottom' | 'left' | 'right';
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'call',
    targetSelector: '[data-tour="daily-call"]',
    title: 'Звонок менеджера',
    description: 'Ваш персональный менеджер свяжется с вами для составления индивидуального плана приёма лекарственных препаратов',
    icon: <Phone className="w-5 h-5" />,
    position: 'bottom',
  },
  {
    id: 'medicine',
    targetSelector: '[data-tour="medicine"]',
    title: 'Контроль лекарств',
    description: 'Управляйте курсом приёма лекарств, получайте напоминания и отслеживайте прогресс лечения',
    icon: <Pill className="w-5 h-5" />,
    position: 'top',
  },
  {
    id: 'consultations',
    targetSelector: '[data-tour="consultations"]',
    title: 'Консультации врачей',
    description: 'Записывайтесь на онлайн-консультации к специалистам разных направлений',
    icon: <Stethoscope className="w-5 h-5" />,
    position: 'top',
  },
  {
    id: 'activity',
    targetSelector: '[data-tour="activity"]',
    title: 'Трекер активности',
    description: 'Отслеживайте шаги, калории и физическую активность для поддержания здорового образа жизни',
    icon: <Activity className="w-5 h-5" />,
    position: 'top',
  },
  {
    id: 'wellbeing',
    targetSelector: '[data-tour="wellbeing"]',
    title: 'Дневник самочувствия',
    description: 'Ведите дневник настроения и симптомов, чтобы отслеживать своё состояние здоровья',
    icon: <Heart className="w-5 h-5" />,
    position: 'top',
  },
  {
    id: 'exercises',
    targetSelector: '[data-tour="exercises"]',
    title: 'Упражнения',
    description: 'Персональные программы тренировок, адаптированные под ваши цели и физическую форму',
    icon: <Dumbbell className="w-5 h-5" />,
    position: 'top',
  },
  {
    id: 'community',
    targetSelector: '[data-tour="community"]',
    title: 'Сообщество',
    description: 'Общайтесь с единомышленниками, делитесь опытом и получайте поддержку',
    icon: <Users className="w-5 h-5" />,
    position: 'top',
  },
];

const TOUR_STORAGE_KEY = 'onboarding_tour_completed';

export function OnboardingTour() {
  const [isActive, setIsActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [highlightRect, setHighlightRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    const tourCompleted = localStorage.getItem(TOUR_STORAGE_KEY);
    if (!tourCompleted) {
      // Start tour after a small delay to let page render
      const timer = setTimeout(() => {
        setIsActive(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (!isActive) return;

    const currentStep = TOUR_STEPS[currentStepIndex];
    const targetElement = document.querySelector(currentStep.targetSelector);

    if (targetElement) {
      const rect = targetElement.getBoundingClientRect();
      setHighlightRect(rect);

      // Calculate tooltip position based on step position
      let top = 0;
      let left = 0;
      const tooltipWidth = 300;
      const tooltipHeight = 160;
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

      // Keep tooltip within viewport
      left = Math.max(16, Math.min(left, window.innerWidth - tooltipWidth - 16));
      top = Math.max(16, Math.min(top, window.innerHeight - tooltipHeight - 16));

      setTooltipPosition({ top, left });

      // Scroll element into view if needed
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [isActive, currentStepIndex]);

  const handleNext = () => {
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
    localStorage.setItem(TOUR_STORAGE_KEY, 'true');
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
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60"
            onClick={handleSkip}
          />

          {/* Highlight cutout */}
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

          {/* Tooltip */}
          <motion.div
            key={currentStep.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed z-[102] w-[300px] bg-card rounded-2xl border border-border shadow-2xl p-4"
            style={{
              top: tooltipPosition.top,
              left: tooltipPosition.left,
            }}
          >
            {/* Close button */}
            <button
              onClick={handleSkip}
              className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Icon & Title */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                {currentStep.icon}
              </div>
              <h3 className="font-semibold text-foreground text-base">
                {currentStep.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              {currentStep.description}
            </p>

            {/* Progress & Navigation */}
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
                  {currentStepIndex === TOUR_STEPS.length - 1 ? 'Готово' : 'Далее'}
                  {currentStepIndex < TOUR_STEPS.length - 1 && (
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

export function resetOnboardingTour() {
  localStorage.removeItem(TOUR_STORAGE_KEY);
}
