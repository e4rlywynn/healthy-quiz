import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Phone, Pill, Activity, Heart, Dumbbell, Users, Stethoscope, ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { getViewportMetrics } from '@/lib/viewport';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const PAYWALL_VISITED_KEY = 'paywall_visited';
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

export function OnboardingTour() {
  const { t } = useTranslation();
  const [isActive, setIsActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [highlightRect, setHighlightRect] = useState<DOMRect | null>(null);
  const [isReady, setIsReady] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const tourCompleted = localStorage.getItem(TOUR_STORAGE_KEY);
    const paywallVisited = localStorage.getItem(PAYWALL_VISITED_KEY);
    
    if (tourCompleted || paywallVisited === 'true') {
      return;
    }
    
    const isNewUser = localStorage.getItem(NEW_USER_KEY);
    
    if (isNewUser === 'true') {
      setIsActive(true);
      localStorage.removeItem(NEW_USER_KEY);
    } else {
      setIsActive(true);
    }
  }, []);

  // Calculate positions synchronously
  const calculatePositions = useCallback(() => {
    const currentStep = TOUR_STEPS[currentStepIndex];
    const targetElement = document.querySelector(currentStep.targetSelector);

    if (!targetElement) {
      setHighlightRect(null);
      return;
    }

    const rect = targetElement.getBoundingClientRect();
    
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    setHighlightRect(rect);

    const viewport = getViewportMetrics();
    const viewportWidth = Math.max(1, viewport.width);
    const viewportHeight = Math.max(1, viewport.height);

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

    // Ensure tooltip stays within viewport
    left = Math.max(16, Math.min(left, viewportWidth - tooltipWidth - 16));
    top = Math.max(16, Math.min(top, viewportHeight - tooltipHeight - 16));

    // Adjust if tooltip goes off-screen
    if (top + tooltipHeight > viewportHeight - 16) {
      top = rect.top - tooltipHeight - offset;
      top = Math.max(16, top);
    }

    if (top < 16) {
      top = rect.bottom + offset;
      top = Math.min(top, viewportHeight - tooltipHeight - 16);
    }

    setTooltipPosition({ top, left });
  }, [currentStepIndex]);

  // Scroll to element on step change
  useEffect(() => {
    if (!isActive) return;

    setIsReady(false);

    const currentStep = TOUR_STEPS[currentStepIndex];
    const targetElement = document.querySelector(currentStep.targetSelector);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      // Wait for scroll to complete, then mark as ready
      const checkReady = () => {
        calculatePositions();
        setIsReady(true);

        // Safety re-checks: layout/animations may still shift the target
        setTimeout(calculatePositions, 150);
        setTimeout(calculatePositions, 450);
      };
      
      setTimeout(checkReady, 400);
    } else {
      // Retry finding element
      let retryCount = 0;
      const maxRetries = 20;
      
      const retry = () => {
        const el = document.querySelector(currentStep.targetSelector);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => {
            calculatePositions();
            setIsReady(true);

            // Safety re-checks: layout/animations may still shift the target
            setTimeout(calculatePositions, 150);
            setTimeout(calculatePositions, 450);
          }, 400);
        } else if (retryCount < maxRetries) {
          retryCount++;
          setTimeout(retry, 100);
        }
      };
      retry();
    }
  }, [isActive, currentStepIndex, calculatePositions]);

  // Synchronous scroll handler using RAF
  useEffect(() => {
    if (!isActive || !isReady) return;

    const handleScroll = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      
      rafRef.current = requestAnimationFrame(() => {
        calculatePositions();
      });
    };

    // Update on every frame during scroll for smooth following
    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    // Mobile browsers: the visible viewport can change without window resize/scroll.
    const vv = window.visualViewport;
    vv?.addEventListener('resize', handleScroll);
    vv?.addEventListener('scroll', handleScroll);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      window.removeEventListener('scroll', handleScroll, true);
      window.removeEventListener('resize', handleScroll);

      vv?.removeEventListener('resize', handleScroll);
      vv?.removeEventListener('scroll', handleScroll);
    };
  }, [isActive, isReady, calculatePositions]);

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

  const dismissTour = () => {
    localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    setIsActive(false);
  };

  if (!isActive) return null;
  if (typeof document === 'undefined') return null;

  const currentStep = TOUR_STEPS[currentStepIndex];

  return createPortal(
    <AnimatePresence>
      {isActive && (
        <div>
          {/* Overlay - no onClick to skip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 pointer-events-auto"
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
             className="fixed z-[102] w-[300px] max-w-[calc(100vw-32px)] bg-card rounded-2xl border border-border shadow-2xl p-4 relative"
            style={{
              top: tooltipPosition.top,
              left: tooltipPosition.left,
            }}
          >
            {/* Close button */}
            <button
              onClick={dismissTour}
              className="absolute top-2 right-2 p-1 rounded-full hover:bg-muted transition-colors"
              aria-label="Close tour"
            >
              <X className="w-4 h-4 text-muted-foreground" />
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
                  <Button variant="ghost" size="sm" onClick={handlePrev}>
                    {t('common.back')}
                  </Button>
                )}
                <Button size="sm" onClick={handleNext} className="gap-1">
                  {currentStepIndex === TOUR_STEPS.length - 1 ? t('common.done') : t('common.next')}
                  {currentStepIndex < TOUR_STEPS.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5" />
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export function resetOnboardingTour() {
  localStorage.removeItem(TOUR_STORAGE_KEY);
}
