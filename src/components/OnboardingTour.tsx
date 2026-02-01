import { useState, useEffect } from 'react';
import { Phone, Pill, Activity, Heart, Dumbbell, Users, Stethoscope, ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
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

  useEffect(() => {
    const tourCompleted = localStorage.getItem(TOUR_STORAGE_KEY);
    const paywallVisited = localStorage.getItem(PAYWALL_VISITED_KEY);
    
    // Don't show tour if already completed or paywall was visited
    if (tourCompleted || paywallVisited === 'true') {
      return;
    }
    
    // Check if new user or returning user who hasn't completed tour
    const isNewUser = localStorage.getItem(NEW_USER_KEY);
    
    // Start tour immediately without delay
    if (isNewUser === 'true') {
      setIsActive(true);
      localStorage.removeItem(NEW_USER_KEY);
    } else {
      // For returning users who haven't completed the tour
      setIsActive(true);
    }
  }, []);

  // Helper function to check if element is in viewport
  const isElementInViewport = (rect: DOMRect) => {
    const padding = 100; // Extra padding to ensure visibility
    return (
      rect.top >= padding &&
      rect.left >= 0 &&
      rect.bottom <= window.innerHeight - padding &&
      rect.right <= window.innerWidth
    );
  };

  // Helper function to scroll element into view and wait
  const scrollToElementAndWait = (element: Element): Promise<void> => {
    return new Promise((resolve) => {
      const rect = element.getBoundingClientRect();
      
      // If already visible, resolve immediately
      if (isElementInViewport(rect)) {
        resolve();
        return;
      }

      // Scroll into view
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // Wait for scroll to complete
      let scrollTimeout: NodeJS.Timeout;
      let lastScrollY = window.scrollY;
      let stableScrollCount = 0;

      const checkScrollComplete = () => {
        if (window.scrollY === lastScrollY) {
          stableScrollCount++;
          if (stableScrollCount >= 3) {
            resolve();
            return;
          }
        } else {
          stableScrollCount = 0;
          lastScrollY = window.scrollY;
        }
        scrollTimeout = setTimeout(checkScrollComplete, 50);
      };

      scrollTimeout = setTimeout(checkScrollComplete, 100);

      // Fallback timeout
      setTimeout(() => {
        clearTimeout(scrollTimeout);
        resolve();
      }, 600);
    });
  };

  useEffect(() => {
    if (!isActive) return;

    let retryCount = 0;
    const maxRetries = 20; // 2 seconds max wait
    let retryTimeout: NodeJS.Timeout | null = null;
    let lastRect: DOMRect | null = null;
    let stableCount = 0;
    let isScrolling = false;

    const updatePositions = async () => {
      const currentStep = TOUR_STEPS[currentStepIndex];
      const targetElement = document.querySelector(currentStep.targetSelector);

      if (!targetElement) {
        // Element not found - retry with delay
        if (retryCount < maxRetries) {
          retryCount++;
          retryTimeout = setTimeout(updatePositions, 100);
        } else {
          // Element doesn't exist after retries - skip this step
          console.warn(`Tour target not found: ${currentStep.targetSelector}`);
          setHighlightRect(null);
        }
        return;
      }

      // Reset retry count on success
      retryCount = 0;

      let rect = targetElement.getBoundingClientRect();
      
      // Validate rect is visible
      if (rect.width === 0 || rect.height === 0) {
        if (retryCount < maxRetries) {
          retryCount++;
          retryTimeout = setTimeout(updatePositions, 100);
        }
        return;
      }

      // Check if element is in viewport, if not - scroll to it
      if (!isElementInViewport(rect) && !isScrolling) {
        isScrolling = true;
        await scrollToElementAndWait(targetElement);
        isScrolling = false;
        // Get fresh rect after scroll
        rect = targetElement.getBoundingClientRect();
      }

      // Check if element position is stable (animation finished)
      if (lastRect && 
          Math.abs(rect.left - lastRect.left) < 2 && 
          Math.abs(rect.top - lastRect.top) < 2) {
        stableCount++;
      } else {
        stableCount = 0;
      }
      lastRect = rect;

      // Wait for position to be stable for at least 2 checks
      if (stableCount < 2) {
        retryTimeout = setTimeout(updatePositions, 50);
        return;
      }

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

      // Ensure tooltip stays within viewport
      left = Math.max(16, Math.min(left, window.innerWidth - tooltipWidth - 16));
      top = Math.max(16, Math.min(top, window.innerHeight - tooltipHeight - 16));

      // Additional check: if tooltip would be below viewport, position it above the element
      if (top + tooltipHeight > window.innerHeight - 16) {
        top = rect.top - tooltipHeight - offset;
        top = Math.max(16, top);
      }

      // If tooltip would be above viewport, position it below
      if (top < 16) {
        top = rect.bottom + offset;
        top = Math.min(top, window.innerHeight - tooltipHeight - 16);
      }

      setTooltipPosition({ top, left });
    };

    // Initial update
    updatePositions();

    // Handle scroll events - re-check visibility and reposition
    const handleScroll = () => {
      if (!isScrolling) {
        updatePositions();
      }
    };

    window.addEventListener('resize', updatePositions);
    window.addEventListener('scroll', handleScroll, true);

    return () => {
      if (retryTimeout) clearTimeout(retryTimeout);
      window.removeEventListener('resize', updatePositions);
      window.removeEventListener('scroll', handleScroll, true);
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

  const dismissTour = () => {
    localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    setIsActive(false);
  };

  if (!isActive) return null;

  const currentStep = TOUR_STEPS[currentStepIndex];

  return (
    <AnimatePresence>
      {isActive && (
        <>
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
            className="fixed z-[102] w-[300px] bg-card rounded-2xl border border-border shadow-2xl p-4 relative"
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
