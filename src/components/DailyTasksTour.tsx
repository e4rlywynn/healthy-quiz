import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Phone, Footprints, ArrowRight, Target, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  useTourAnimation, 
  TOUR_OVERLAY_VARIANTS, 
  TOUR_HIGHLIGHT_VARIANTS, 
  TOUR_TOOLTIP_VARIANTS,
  TOUR_SPRING
} from '@/lib/tour/useTourAnimation';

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
    },
  ];

  const currentStep = TOUR_STEPS[currentStepIndex];
  const isCorrectRoute = !currentStep.route || location.pathname === currentStep.route;

  const {
    tooltipPosition,
    highlightRect,
    isReady,
    tooltipRef,
  } = useTourAnimation({
    targetSelector: currentStep.targetSelector,
    preferredPosition: currentStep.position,
    isActive: isActive && isCorrectRoute,
  });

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

  // Navigate to the correct route when step changes
  useEffect(() => {
    if (!isActive) return;
    
    if (currentStep.route && location.pathname !== currentStep.route) {
      navigate(currentStep.route);
    }
  }, [isActive, currentStepIndex, location.pathname, navigate, currentStep.route]);

  const handleNext = useCallback(() => {
    if (currentStepIndex < TOUR_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      completeTour();
      currentStep.action?.();
    }
  }, [currentStepIndex, currentStep]);

  const handlePrev = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }, [currentStepIndex]);

  const completeTour = useCallback(() => {
    localStorage.setItem(DAILY_TOUR_STORAGE_KEY, 'true');
    setIsActive(false);
  }, []);

  const dismissTour = useCallback(() => {
    localStorage.setItem(DAILY_TOUR_STORAGE_KEY, 'true');
    setIsActive(false);
  }, []);

  if (!isActive || !isCorrectRoute || typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          key="daily-tour-container"
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Overlay */}
          <motion.div
            variants={TOUR_OVERLAY_VARIANTS}
            className="fixed inset-0 z-[100] bg-black/60 pointer-events-auto will-change-opacity"
          />

          {/* Highlight */}
          <AnimatePresence mode="wait">
            {highlightRect && isReady && (
              <motion.div
                key={`highlight-${currentStep.id}`}
                variants={TOUR_HIGHLIGHT_VARIANTS}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed z-[101] rounded-xl pointer-events-none will-change-transform"
                style={{
                  top: highlightRect.top - 4,
                  left: highlightRect.left - 4,
                  width: highlightRect.width + 8,
                  height: highlightRect.height + 8,
                  boxShadow: '0 0 0 4000px rgba(0, 0, 0, 0.6), 0 0 0 4px hsl(var(--primary))',
                }}
                layout
                transition={TOUR_SPRING}
              />
            )}
          </AnimatePresence>

          {/* Tooltip */}
          <AnimatePresence mode="wait">
            {isReady && (
              <motion.div
                key={`tooltip-${currentStep.id}`}
                ref={tooltipRef}
                variants={TOUR_TOOLTIP_VARIANTS}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="fixed z-[102] w-[320px] max-w-[calc(100vw-32px)] bg-card rounded-2xl border border-border shadow-2xl p-4 will-change-transform"
                style={{
                  top: tooltipPosition.top,
                  left: tooltipPosition.left,
                }}
                layout
                transition={TOUR_SPRING}
              >
                <div className="relative">
                  {/* Close button */}
                  <motion.button
                    onClick={dismissTour}
                    className="absolute top-0 right-0 p-1 rounded-full hover:bg-muted transition-colors"
                    aria-label="Close tour"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </motion.button>

                  <motion.div 
                    className="flex items-center gap-3 mb-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15, duration: 0.2 }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      {currentStep.icon}
                    </div>
                    <h3 className="font-semibold text-foreground text-base">
                      {t(currentStep.titleKey)}
                    </h3>
                  </motion.div>

                  <motion.p 
                    className="text-sm text-muted-foreground mb-4 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.2 }}
                  >
                    {t(currentStep.descriptionKey)}
                  </motion.p>

                  <motion.div 
                    className="flex items-center justify-between"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.2 }}
                  >
                    <div className="flex gap-1.5">
                      {TOUR_STEPS.map((_, index) => (
                        <motion.div
                          key={index}
                          className={cn(
                            "w-2 h-2 rounded-full",
                            index === currentStepIndex 
                              ? "bg-primary" 
                              : index < currentStepIndex 
                                ? "bg-primary/40" 
                                : "bg-muted"
                          )}
                          animate={{
                            scale: index === currentStepIndex ? 1.2 : 1,
                          }}
                          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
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
                          <motion.span
                            animate={{ x: [0, 3, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </motion.span>
                        )}
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export function resetDailyTasksTour() {
  localStorage.removeItem(DAILY_TOUR_STORAGE_KEY);
}
