import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Settings, Plus, ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { getViewportMetrics } from '@/lib/viewport';
import { computeAnchoredTooltipPosition } from '@/lib/tour/anchoredTooltip';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const PAYWALL_VISITED_KEY = 'paywall_visited';
interface ActivityTourStep {
  id: string;
  targetSelector: string;
  titleKey: string;
  descriptionKey: string;
  icon: React.ReactNode;
  position: 'top' | 'bottom' | 'left' | 'right';
}

const TOUR_STEPS: ActivityTourStep[] = [
  {
    id: 'goals_settings',
    targetSelector: '[data-tour="goals-settings"]',
    titleKey: 'tour.activityTour.goalsSettings',
    descriptionKey: 'tour.activityTour.goalsSettingsDesc',
    icon: <Settings className="w-5 h-5" />,
    position: 'bottom',
  },
  {
    id: 'add_activity',
    targetSelector: '[data-tour="add-activity"]',
    titleKey: 'tour.activityTour.addActivity',
    descriptionKey: 'tour.activityTour.addActivityDesc',
    icon: <Plus className="w-5 h-5" />,
    position: 'bottom',
  },
];

const ACTIVITY_TOUR_STORAGE_KEY = 'activity_tracker_tour_completed';
const ONBOARDING_TOUR_KEY = 'onboarding_tour_completed';

export function ActivityTrackerTour() {
  const location = useLocation();
  const { t } = useTranslation();
  const [isActive, setIsActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [highlightRect, setHighlightRect] = useState<DOMRect | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const [tooltipSize, setTooltipSize] = useState({ width: 320, height: 180 });

  // Only show on /activity route
  useEffect(() => {
    if (location.pathname !== '/activity') {
      setIsActive(false);
      return;
    }

    // Check if already completed or paywall visited - exit early
    const activityTourCompleted = localStorage.getItem(ACTIVITY_TOUR_STORAGE_KEY);
    const paywallVisited = localStorage.getItem(PAYWALL_VISITED_KEY);
    if (activityTourCompleted === 'true' || paywallVisited === 'true') {
      setIsActive(false);
      return;
    }

    // Check if main onboarding tour is completed (user has finished basic onboarding)
    const onboardingCompleted = localStorage.getItem(ONBOARDING_TOUR_KEY);
    if (onboardingCompleted === 'true') {
      // Delay to let page fully render
      const timer = setTimeout(() => {
        setIsActive(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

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

  useEffect(() => {
    if (!isActive) return;

    const currentStep = TOUR_STEPS[currentStepIndex];
    let retryCount = 0;
    const maxRetries = 30;
    let retryTimeout: NodeJS.Timeout | null = null;
    let lastRect: DOMRect | null = null;
    let stableCount = 0;

    const updatePositions = () => {
      const targetElement = document.querySelector(currentStep.targetSelector);

      if (!targetElement) {
        if (retryCount < maxRetries) {
          retryCount++;
          retryTimeout = setTimeout(updatePositions, 100);
        } else {
          console.warn(`Activity tour target not found: ${currentStep.targetSelector}`);
          setHighlightRect(null);
        }
        return;
      }

      retryCount = 0;

      const rect = targetElement.getBoundingClientRect();
      
      if (rect.width === 0 || rect.height === 0) {
        retryTimeout = setTimeout(updatePositions, 100);
        return;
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
    };

    updatePositions();

    const targetElement = document.querySelector(currentStep.targetSelector);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    const timer = setTimeout(updatePositions, 300);
    window.addEventListener('resize', updatePositions);
    window.addEventListener('scroll', updatePositions, true);

    const vv = window.visualViewport;
    vv?.addEventListener('resize', updatePositions);
    vv?.addEventListener('scroll', updatePositions);

    return () => {
      clearTimeout(timer);
      if (retryTimeout) clearTimeout(retryTimeout);
      window.removeEventListener('resize', updatePositions);
      window.removeEventListener('scroll', updatePositions, true);

      vv?.removeEventListener('resize', updatePositions);
      vv?.removeEventListener('scroll', updatePositions);
    };
  }, [isActive, currentStepIndex, tooltipSize]);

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
    localStorage.setItem(ACTIVITY_TOUR_STORAGE_KEY, 'true');
    setIsActive(false);
  };

  const dismissTour = () => {
    localStorage.setItem(ACTIVITY_TOUR_STORAGE_KEY, 'true');
    setIsActive(false);
  };

  if (!isActive) return null;
  if (typeof document === 'undefined') return null;

  const currentStep = TOUR_STEPS[currentStepIndex];

  return createPortal(
    <AnimatePresence>
      {isActive && (
        <>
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
            ref={tooltipRef}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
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
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

export function resetActivityTrackerTour() {
  localStorage.removeItem(ACTIVITY_TOUR_STORAGE_KEY);
}
