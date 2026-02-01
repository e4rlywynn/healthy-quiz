import { useRef, useCallback, useState, useEffect } from 'react';
import { getViewportMetrics } from '@/lib/viewport';
import { computeAnchoredTooltipPosition } from '@/lib/tour/anchoredTooltip';
import type { Variants, Transition } from 'framer-motion';

interface UseTourAnimationOptions {
  targetSelector: string;
  preferredPosition: 'top' | 'bottom' | 'left' | 'right';
  isActive: boolean;
  onReady?: () => void;
}

interface TourAnimationState {
  tooltipPosition: { top: number; left: number };
  highlightRect: DOMRect | null;
  tooltipSize: { width: number; height: number };
  isReady: boolean;
  isAnimating: boolean;
}

// Shared spring config for consistent feel
export const TOUR_SPRING: Transition = {
  type: 'spring',
  stiffness: 350,
  damping: 30,
  mass: 0.8,
};

export const TOUR_OVERLAY_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] }
  },
};

export const TOUR_HIGHLIGHT_VARIANTS: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      type: 'spring',
      stiffness: 350,
      damping: 30,
      mass: 0.8,
      delay: 0.05 
    }
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    transition: { duration: 0.15, ease: [0.4, 0, 1, 1] }
  },
};

export const TOUR_TOOLTIP_VARIANTS: Variants = {
  hidden: { 
    opacity: 0, 
    y: 12,
    scale: 0.96,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: { 
      type: 'spring',
      stiffness: 350,
      damping: 30,
      mass: 0.8,
      delay: 0.1,
    }
  },
  exit: { 
    opacity: 0, 
    y: -8,
    scale: 0.96,
    transition: { duration: 0.15, ease: [0.4, 0, 1, 1] }
  },
};

export function useTourAnimation({
  targetSelector,
  preferredPosition,
  isActive,
  onReady,
}: UseTourAnimationOptions): TourAnimationState & {
  tooltipRef: React.RefObject<HTMLDivElement>;
  calculatePositions: () => void;
} {
  const tooltipRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const stableCountRef = useRef(0);
  const lastRectRef = useRef<DOMRect | null>(null);
  
  const [state, setState] = useState<TourAnimationState>({
    tooltipPosition: { top: 0, left: 0 },
    highlightRect: null,
    tooltipSize: { width: 300, height: 160 },
    isReady: false,
    isAnimating: false,
  });

  // Measure tooltip dimensions
  useEffect(() => {
    if (!isActive) return;
    
    const measureTooltip = () => {
      const el = tooltipRef.current;
      if (!el) return;
      
      const width = el.offsetWidth || 300;
      const height = el.offsetHeight || 160;
      
      setState(prev => {
        if (prev.tooltipSize.width === width && prev.tooltipSize.height === height) {
          return prev;
        }
        return { ...prev, tooltipSize: { width, height } };
      });
    };

    // Use RAF for smooth measurement
    const raf = requestAnimationFrame(measureTooltip);
    return () => cancelAnimationFrame(raf);
  }, [isActive]);

  const calculatePositions = useCallback(() => {
    const targetElement = document.querySelector(targetSelector);

    if (!targetElement) {
      setState(prev => ({ ...prev, highlightRect: null }));
      return;
    }

    const rect = targetElement.getBoundingClientRect();
    
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    // Stability check - wait for element to stop moving
    const lastRect = lastRectRef.current;
    if (lastRect && 
        Math.abs(rect.left - lastRect.left) < 1 && 
        Math.abs(rect.top - lastRect.top) < 1 &&
        Math.abs(rect.width - lastRect.width) < 1 &&
        Math.abs(rect.height - lastRect.height) < 1) {
      stableCountRef.current++;
    } else {
      stableCountRef.current = 0;
    }
    lastRectRef.current = rect;

    // Need 2 stable frames before considering ready
    if (stableCountRef.current < 2) {
      rafRef.current = requestAnimationFrame(calculatePositions);
      return;
    }

    const viewport = getViewportMetrics();
    const viewportWidth = Math.max(1, viewport.width);
    const viewportHeight = Math.max(1, viewport.height);

    const pos = computeAnchoredTooltipPosition({
      anchorRect: rect,
      preferredSide: preferredPosition,
      tooltipSize: state.tooltipSize,
      viewportSize: { width: viewportWidth, height: viewportHeight },
      gap: 16,
      padding: 16,
    });

    const newPosition = {
      top: pos.top + (viewport.offsetTop || 0),
      left: pos.left + (viewport.offsetLeft || 0),
    };

    setState(prev => ({
      ...prev,
      highlightRect: rect,
      tooltipPosition: newPosition,
      isReady: true,
      isAnimating: false,
    }));

    onReady?.();
  }, [targetSelector, preferredPosition, state.tooltipSize, onReady]);

  // Scroll and resize handlers with RAF throttling
  useEffect(() => {
    if (!isActive || !state.isReady) return;

    const handleUpdate = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(calculatePositions);
    };

    window.addEventListener('scroll', handleUpdate, { passive: true, capture: true });
    window.addEventListener('resize', handleUpdate, { passive: true });

    const vv = window.visualViewport;
    vv?.addEventListener('resize', handleUpdate);
    vv?.addEventListener('scroll', handleUpdate);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      window.removeEventListener('scroll', handleUpdate, true);
      window.removeEventListener('resize', handleUpdate);
      vv?.removeEventListener('resize', handleUpdate);
      vv?.removeEventListener('scroll', handleUpdate);
    };
  }, [isActive, state.isReady, calculatePositions]);

  // Initial positioning with smooth scroll
  useEffect(() => {
    if (!isActive) return;

    setState(prev => ({ ...prev, isReady: false, isAnimating: true }));
    stableCountRef.current = 0;
    lastRectRef.current = null;

    const initializePosition = () => {
      const targetElement = document.querySelector(targetSelector);
      
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Wait for scroll animation, then start calculating
        setTimeout(() => {
          calculatePositions();
        }, 350);
      } else {
        // Retry finding element
        let retryCount = 0;
        const maxRetries = 25;
        
        const retry = () => {
          const el = document.querySelector(targetSelector);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(calculatePositions, 350);
          } else if (retryCount < maxRetries) {
            retryCount++;
            setTimeout(retry, 80);
          }
        };
        retry();
      }
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(initializePosition, 50);
    return () => clearTimeout(timer);
  }, [isActive, targetSelector, calculatePositions]);

  return {
    ...state,
    tooltipRef,
    calculatePositions,
  };
}
