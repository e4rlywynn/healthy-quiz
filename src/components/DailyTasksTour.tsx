import { useState, useEffect } from 'react';
import { Phone, Footprints, ArrowRight, Target, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const PAYWALL_VISITED_KEY = 'paywall_visited';
interface DailyTourStep {
  id: string;
  targetSelector: string;
  titleKey: string;
  descriptionKey: string;
  icon: React.ReactNode;
  position: 'top' | 'bottom' | 'left' | 'right';
  action?: () => void;
  route?: string;
}

const DAILY_TOUR_STORAGE_KEY = 'daily_tasks_tour_completed';
const MAIN_TOUR_COMPLETED_KEY = 'onboarding_tour_completed';

export function DailyTasksTour() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const [isActive, setIsActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [highlightRect, setHighlightRect] = useState<DOMRect | null>(null);

  const TOUR_STEPS: DailyTourStep[] = [
    {
      id: 'call_task',
      targetSelector: '[data-tour="daily-call"]',
      titleKey: 'tour.dailyTour.callTask',
      descriptionKey: 'tour.dailyTour.callTaskDesc',
      icon: <Phone className="w-5 h-5" />,
      position: 'bottom',
      route: '/',
    },
    {
      id: 'activity_task',
      targetSelector: '[data-daily-task="log_activity"]',
      titleKey: 'tour.dailyTour.activityTask',
      descriptionKey: 'tour.dailyTour.activityTaskDesc',
      icon: <Footprints className="w-5 h-5" />,
      position: 'bottom',
      route: '/',
    },
    {
      id: 'goals_settings',
      targetSelector: '[data-tour="goals-settings"]',
      titleKey: 'tour.dailyTour.goalsSettings',
      descriptionKey: 'tour.dailyTour.goalsSettingsDesc',
      icon: <Target className="w-5 h-5" />,
      position: 'bottom',
      route: '/activity',
    },
    {
      id: 'add_activity',
      targetSelector: '[data-tour="add-activity"]',
      titleKey: 'tour.dailyTour.addActivity',
      descriptionKey: 'tour.dailyTour.addActivityDesc',
      icon: <Plus className="w-5 h-5" />,
      position: 'bottom',
      route: '/activity',
      action: () => {
        // Final step - just complete the tour
      },
    },
  ];

  useEffect(() => {
    const dailyTourCompleted = localStorage.getItem(DAILY_TOUR_STORAGE_KEY);
    const paywallVisited = localStorage.getItem(PAYWALL_VISITED_KEY);
    
    // Don't show tour if already completed or paywall was visited
    if (dailyTourCompleted || paywallVisited === 'true') {
      return;
    }

    // Start immediately when main tour completes - no delay
    const checkMainTourCompletion = () => {
      const mainTourCompleted = localStorage.getItem(MAIN_TOUR_COMPLETED_KEY);
      if (mainTourCompleted) {
        setIsActive(true);
      }
    };

    // Initial check
    checkMainTourCompletion();
    
    // Also set up a storage event listener for when main tour completes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === MAIN_TOUR_COMPLETED_KEY && e.newValue === 'true') {
        setIsActive(true);
      }
    };

    // Also poll for changes (for same-tab updates) - no delay
    const pollInterval = setInterval(() => {
      const mainTourCompleted = localStorage.getItem(MAIN_TOUR_COMPLETED_KEY);
      const dailyTourDone = localStorage.getItem(DAILY_TOUR_STORAGE_KEY);
      if (mainTourCompleted && !dailyTourDone && !isActive) {
        setIsActive(true);
        clearInterval(pollInterval);
      }
    }, 100);

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(pollInterval);
    };
  }, [isActive]);

  // Navigate to the correct route when step changes
  useEffect(() => {
    if (!isActive) return;
    
    const currentStep = TOUR_STEPS[currentStepIndex];
    if (currentStep.route && location.pathname !== currentStep.route) {
      navigate(currentStep.route);
    }
  }, [isActive, currentStepIndex, location.pathname, navigate]);

  // Helper function to check if element is in viewport
  const isElementInViewport = (rect: DOMRect) => {
    const padding = 100;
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
      
      if (isElementInViewport(rect)) {
        resolve();
        return;
      }

      element.scrollIntoView({ behavior: 'smooth', block: 'center' });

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

      setTimeout(() => {
        clearTimeout(scrollTimeout);
        resolve();
      }, 600);
    });
  };

  useEffect(() => {
    if (!isActive) return;

    const currentStep = TOUR_STEPS[currentStepIndex];
    
    // Check if we're on the correct route
    if (currentStep.route && location.pathname !== currentStep.route) {
      return;
    }

    let retryCount = 0;
    const maxRetries = 30; // 3 seconds max wait
    let retryTimeout: NodeJS.Timeout | null = null;
    let lastRect: DOMRect | null = null;
    let stableCount = 0;
    let isScrolling = false;

    const updatePositions = async () => {
      const targetElement = document.querySelector(currentStep.targetSelector);

      if (!targetElement) {
        if (retryCount < maxRetries) {
          retryCount++;
          retryTimeout = setTimeout(updatePositions, 100);
        } else {
          console.warn(`Daily tour target not found: ${currentStep.targetSelector}`);
          setHighlightRect(null);
        }
        return;
      }

      retryCount = 0;

      let rect = targetElement.getBoundingClientRect();
      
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

      // Wait for position to be stable for at least 3 checks
      if (stableCount < 3) {
        retryTimeout = setTimeout(updatePositions, 50);
        return;
      }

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

      // Additional check: if tooltip would be below viewport, position it above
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

    updatePositions();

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
  }, [isActive, currentStepIndex, location.pathname]);

  const handleNext = () => {
    const currentStep = TOUR_STEPS[currentStepIndex];

    if (currentStepIndex < TOUR_STEPS.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      completeTour();
      if (currentStep.action) {
        currentStep.action();
      }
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

  const dismissTour = () => {
    localStorage.setItem(DAILY_TOUR_STORAGE_KEY, 'true');
    setIsActive(false);
  };

  if (!isActive) return null;

  const currentStep = TOUR_STEPS[currentStepIndex];
  
  // Don't render if we're on the wrong route
  if (currentStep.route && location.pathname !== currentStep.route) {
    return null;
  }

  return (
    <AnimatePresence>
      {isActive && (
        <>
          {/* Overlay - no onClick to skip, tour is mandatory */}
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
            className="fixed z-[102] w-[320px] bg-card rounded-2xl border border-border shadow-2xl p-4 relative"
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

export function resetDailyTasksTour() {
  localStorage.removeItem(DAILY_TOUR_STORAGE_KEY);
}
