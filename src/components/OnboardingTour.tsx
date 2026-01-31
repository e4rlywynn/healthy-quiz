import { useState, useEffect } from 'react';
import { X, Phone, Pill, Activity, Heart, Dumbbell, Users, Stethoscope, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface TourStep {
  id: string;
  targetSelector: string;
  titleKey: string;
  descriptionKey: string;
  icon: React.ReactNode;
  position: 'top' | 'bottom' | 'left' | 'right';
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'call',
    targetSelector: '[data-tour="daily-call"]',
    titleKey: 'tour.managerCall',
    descriptionKey: 'tour.managerCallDesc',
    icon: <Phone className="w-5 h-5" />,
    position: 'bottom',
  },
  {
    id: 'medicine',
    targetSelector: '[data-tour="medicine"]',
    titleKey: 'tour.medicationControl',
    descriptionKey: 'tour.medicationControlDesc',
    icon: <Pill className="w-5 h-5" />,
    position: 'top',
  },
  {
    id: 'consultations',
    targetSelector: '[data-tour="consultations"]',
    titleKey: 'tour.doctorConsultations',
    descriptionKey: 'tour.doctorConsultationsDesc',
    icon: <Stethoscope className="w-5 h-5" />,
    position: 'top',
  },
  {
    id: 'activity',
    targetSelector: '[data-tour="activity"]',
    titleKey: 'tour.activityTracker',
    descriptionKey: 'tour.activityTrackerDesc',
    icon: <Activity className="w-5 h-5" />,
    position: 'top',
  },
  {
    id: 'wellbeing',
    targetSelector: '[data-tour="wellbeing"]',
    titleKey: 'tour.wellbeingDiary',
    descriptionKey: 'tour.wellbeingDiaryDesc',
    icon: <Heart className="w-5 h-5" />,
    position: 'top',
  },
  {
    id: 'exercises',
    targetSelector: '[data-tour="exercises"]',
    titleKey: 'tour.exercises',
    descriptionKey: 'tour.exercisesDesc',
    icon: <Dumbbell className="w-5 h-5" />,
    position: 'top',
  },
  {
    id: 'community',
    targetSelector: '[data-tour="community"]',
    titleKey: 'tour.community',
    descriptionKey: 'tour.communityDesc',
    icon: <Users className="w-5 h-5" />,
    position: 'top',
  },
];

const TOUR_STORAGE_KEY = 'onboarding_tour_completed';
const NEW_USER_KEY = 'is_new_user';
const TOUR_SHOWN_SESSION_KEY = 'tour_shown_this_session';

export function OnboardingTour() {
  const { t } = useTranslation();
  const [isActive, setIsActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [highlightRect, setHighlightRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    const tourCompleted = localStorage.getItem(TOUR_STORAGE_KEY);
    const isNewUser = localStorage.getItem(NEW_USER_KEY);
    const tourShownThisSession = sessionStorage.getItem(TOUR_SHOWN_SESSION_KEY);
    
    // Don't show tour if already completed or already shown this session
    if (tourCompleted || tourShownThisSession) {
      return;
    }
    
    // Auto-start tour for new users who just registered and logged in
    if (isNewUser === 'true') {
      const timer = setTimeout(() => {
        setIsActive(true);
        sessionStorage.setItem(TOUR_SHOWN_SESSION_KEY, 'true');
        // Clear the new user flag after starting the tour
        localStorage.removeItem(NEW_USER_KEY);
      }, 1000);
      return () => clearTimeout(timer);
    }
    
    // For returning users who haven't completed the tour, show on first visit
    const timer = setTimeout(() => {
      setIsActive(true);
      sessionStorage.setItem(TOUR_SHOWN_SESSION_KEY, 'true');
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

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

        left = Math.max(16, Math.min(left, window.innerWidth - tooltipWidth - 16));
        top = Math.max(16, Math.min(top, window.innerHeight - tooltipHeight - 16));

        setTooltipPosition({ top, left });
      }
    };

    // Initial update
    updatePositions();

    // Scroll to element
    const currentStep = TOUR_STEPS[currentStepIndex];
    const targetElement = document.querySelector(currentStep.targetSelector);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // Update positions after scroll and on resize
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
            className="fixed z-[102] w-[300px] bg-card rounded-2xl border border-border shadow-2xl p-4"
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
                {t(currentStep.titleKey)}
              </h3>
            </div>

            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              {t(currentStep.descriptionKey)}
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
                    {t('common.back')}
                  </Button>
                )}
                <Button
                  size="sm"
                  onClick={handleNext}
                  className="gap-1"
                >
                  {currentStepIndex === TOUR_STEPS.length - 1 ? t('common.done') : t('common.next')}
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
