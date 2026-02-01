import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ScrollNumberPickerProps {
  value: number | null;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  label?: string;
  className?: string;
}

const ScrollNumberPicker = ({
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = '',
  label,
  className,
}: ScrollNumberPickerProps) => {
  const currentValue = value ?? Math.round((min + max) / 2);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const startX = React.useRef(0);
  const startValue = React.useRef(currentValue);

  // Generate visible numbers around current value
  const getVisibleNumbers = () => {
    const numbers: (number | null)[] = [];
    for (let i = -2; i <= 2; i++) {
      const num = currentValue + i * step;
      if (num >= min && num <= max) {
        numbers.push(num);
      } else {
        numbers.push(null);
      }
    }
    return numbers;
  };

  const handleWheel = React.useCallback((e: WheelEvent) => {
    e.preventDefault();
    // Support both horizontal and vertical scroll
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const direction = delta > 0 ? -1 : 1;
    const newValue = Math.max(min, Math.min(max, currentValue + direction * step));
    if (newValue !== currentValue) {
      onChange(newValue);
    }
  }, [currentValue, min, max, step, onChange]);

  React.useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => container.removeEventListener('wheel', handleWheel);
    }
  }, [handleWheel]);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
    startValue.current = currentValue;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX.current;
    // Swipe right = increase, swipe left = decrease
    const deltaValue = Math.round(deltaX / 25) * step;
    const newValue = Math.max(min, Math.min(max, startValue.current + deltaValue));
    if (newValue !== currentValue) {
      onChange(newValue);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const increment = () => {
    const newValue = Math.min(max, currentValue + step);
    onChange(newValue);
  };

  const decrement = () => {
    const newValue = Math.max(min, currentValue - step);
    onChange(newValue);
  };

  const visibleNumbers = getVisibleNumbers();

  return (
    <div className={cn("flex flex-col items-center", className)}>
      {label && (
        <span className="text-sm font-medium text-muted-foreground mb-3">{label}</span>
      )}
      
      <div className="flex items-center gap-2">
        {/* Decrement button (left) */}
        <button
          onClick={decrement}
          disabled={currentValue <= min}
          className="w-10 h-10 rounded-full bg-secondary hover:bg-accent flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
          aria-label="Уменьшить"
        >
          <ChevronLeft className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Horizontal number drum */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={cn(
            "relative h-16 w-48 overflow-hidden rounded-2xl bg-secondary/50 border-2 border-border cursor-ew-resize select-none touch-none",
            isDragging && "border-primary"
          )}
        >
          {/* Gradient overlays for fade effect */}
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          
          {/* Center highlight */}
          <div className="absolute inset-y-2 left-1/2 -translate-x-1/2 w-16 bg-primary/10 rounded-xl border border-primary/20 pointer-events-none" />
          
          {/* Numbers - horizontal layout */}
          <div className="flex items-center justify-center h-full px-3 gap-1">
            {visibleNumbers.map((num, index) => {
              const isCenter = index === 2;
              const distance = Math.abs(index - 2);
              
              return (
                <div
                  key={index}
                  className={cn(
                    "w-12 flex items-center justify-center transition-all duration-150 flex-shrink-0",
                    isCenter 
                      ? "text-2xl font-bold text-primary" 
                      : distance === 1
                      ? "text-lg font-medium text-muted-foreground/60"
                      : "text-sm text-muted-foreground/30"
                  )}
                  style={{
                    transform: `scale(${isCenter ? 1 : distance === 1 ? 0.85 : 0.7})`,
                  }}
                >
                  {num !== null ? num : ''}
                </div>
              );
            })}
          </div>
        </div>

        {/* Increment button (right) */}
        <button
          onClick={increment}
          disabled={currentValue >= max}
          className="w-10 h-10 rounded-full bg-secondary hover:bg-accent flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
          aria-label="Увеличить"
        >
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Unit label */}
      {unit && (
        <span className="text-sm font-medium text-muted-foreground mt-2">{unit}</span>
      )}

      {/* Range indicator */}
      <div className="flex justify-between w-full max-w-[240px] mt-1">
        <span className="text-xs text-muted-foreground/50">{min}</span>
        <span className="text-xs text-muted-foreground/50">{max}</span>
      </div>
    </div>
  );
};

export { ScrollNumberPicker };
