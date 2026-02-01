import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Phone, Footprints, ArrowRight, Target, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { getViewportMetrics } from '@/lib/viewport';
import { computeAnchoredTooltipPosition } from '@/lib/tour/anchoredTooltip';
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
  const [isReady, setIsReady] = useState(false);
  const rafRef = useRef<number | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const [tooltipSize, setTooltipSize] = useState({ width: 320, height: 180 });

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
      action: () => {},
    },
  ];

  useEffect(() => {
    const dailyTourCompleted = localStorage.getItem(DAILY_TOUR_STORAGE_KEY);
    const paywallVisited = localStorage.getItem(PAYWALL_VISITED_KEY);
    
    if (dailyTourCompleted || paywallVisited === 'true') {
      return;
    }

    const checkMainTourCompletion = () => {
      const mainTourCompleted = localStorage.getItem(MAIN_TOUR_COMPLETED_KEY);
      if (mainTourCompleted) {
        setIsActive(true);
      }
    };

    checkMainTourCompletion();
    
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === MAIN_TOUR_COMPLETED_KEY && e.newValue === 'true') {
        setIsActive(true);
      }
    };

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

  // Measure tooltip size (important on mobile where text can wrap differently)
  useEffect(() => {
    if (!isActive) return;
    const raf = requestAnimationFrame(() => {
      const el = tooltipRef.current;
      if (!el) return;
      const next = {
        width: el.offsetWidth || 320,
        height: el.offsetHeight || 180,
      };
      setTooltipSize((prev) =>
        prev.width === next.width && prev.height === next.height ? prev : next
      );
    });
    return () => cancelAnimationFrame(raf);
  }, [isActive, currentStepIndex]);

  // Navigate to the correct route when step changes
  useEffect(() => {
    if (!isActive) return;
    
    const currentStep = TOUR_STEPS[currentStepIndex];
    if (currentStep.route && location.pathname !== currentStep.route) {
      navigate(currentStep.route);
    }
  }, [isActive, currentStepIndex, location.pathname, navigate]);

  // Calculate positions synchronously
  const calculatePositions = useCallback(() => {
    const currentStep = TOUR_STEPS[currentStepIndex];
    
    if (currentStep.route && location.pathname !== currentStep.route) {
      return;
    }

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

    const pos = computeAnchoredTooltipPosition({
      anchorRect: rect,
      preferredSide: currentStep.position,
      tooltipSize,
      viewportSize: { width: viewportWidth, height: viewportHeight },
      gap: 16,
      padding: 16,
    });

    // Some mobile browsers position `fixed` elements against the *layout* viewport.
    // visualViewport offsets map our visual-viewport coordinates back to layout viewport.
    setTooltipPosition({
      top: pos.top + (viewport.offsetTop || 0),
      left: pos.left + (viewport.offsetLeft || 0),
    });
  }, [currentStepIndex, location.pathname, tooltipSize]);

  // Scroll to element on step change
  useEffect(() => {
    if (!isActive) return;

    const currentStep = TOUR_STEPS[currentStepIndex];
    
    if (currentStep.route && location.pathname !== currentStep.route) {
      return;
    }

    setIsReady(false);

    const findAndScrollToElement = () => {
      const targetElement = document.querySelector(currentStep.targetSelector);

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        setTimeout(() => {
          calculatePositions();
          setIsReady(true);

          // Safety re-checks: layout/animations may still shift the target
          setTimeout(calculatePositions, 150);
          setTimeout(calculatePositions, 450);
        }, 400);
      } else {
        // Retry finding element
        let retryCount = 0;
        const maxRetries = 30;
        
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
    };

    // Small delay for route navigation
    setTimeout(findAndScrollToElement, 100);
  }, [isActive, currentStepIndex, location.pathname, calculatePositions]);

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

    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    window.addEventListener('resize', handleScroll, { passive: true });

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
  
  if (currentStep.route && location.pathname !== currentStep.route) {
    return null;
  }

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isActive && (
        <div>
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
            ref={tooltipRef}
             className="fixed z-[102] w-[320px] max-w-[calc(100vw-32px)] bg-card rounded-2xl border border-border shadow-2xl p-4"
            style={{
              top: tooltipPosition.top,
              left: tooltipPosition.left,
            }}
          >
             <div className="relative">
               {/* Close button */}
               <button
                 onClick={dismissTour}
                 className="absolute top-0 right-0 p-1 rounded-full hover:bg-muted transition-colors"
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
             </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export function resetDailyTasksTour() {
  localStorage.removeItem(DAILY_TOUR_STORAGE_KEY);
}
