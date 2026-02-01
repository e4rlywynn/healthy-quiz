import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronUp, ChevronDown } from "lucide-react";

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
  const startY = React.useRef(0);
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
    const direction = e.deltaY > 0 ? -1 : 1;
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
    startY.current = e.clientY;
    startValue.current = currentValue;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaY = startY.current - e.clientY;
    const deltaValue = Math.round(deltaY / 20) * step;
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
      
      <div className="flex items-center gap-4">
        {/* Increment button */}
        <button
          onClick={increment}
          disabled={currentValue >= max}
          className="w-12 h-12 rounded-full bg-secondary hover:bg-accent flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
          aria-label="Увеличить"
        >
          <ChevronUp className="w-6 h-6 text-muted-foreground" />
        </button>

        {/* Number drum */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={cn(
            "relative h-[180px] w-28 overflow-hidden rounded-2xl bg-secondary/50 border-2 border-border cursor-ns-resize select-none",
            isDragging && "border-primary"
          )}
        >
          {/* Gradient overlays for fade effect */}
          <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
          
          {/* Center highlight */}
          <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 h-12 bg-primary/10 rounded-xl border border-primary/20 pointer-events-none" />
          
          {/* Numbers */}
          <div className="flex flex-col items-center justify-center h-full py-3">
            {visibleNumbers.map((num, index) => {
              const isCenter = index === 2;
              const distance = Math.abs(index - 2);
              
              return (
                <div
                  key={index}
                  className={cn(
                    "h-9 flex items-center justify-center transition-all duration-150",
                    isCenter 
                      ? "text-3xl font-bold text-primary" 
                      : distance === 1
                      ? "text-xl font-medium text-muted-foreground/60"
                      : "text-base text-muted-foreground/30"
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

        {/* Decrement button */}
        <button
          onClick={decrement}
          disabled={currentValue <= min}
          className="w-12 h-12 rounded-full bg-secondary hover:bg-accent flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
          aria-label="Уменьшить"
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </button>
      </div>

      {/* Unit label */}
      {unit && (
        <span className="text-sm font-medium text-muted-foreground mt-3">{unit}</span>
      )}

      {/* Range indicator */}
      <div className="flex justify-between w-full max-w-[200px] mt-2">
        <span className="text-xs text-muted-foreground/50">{min}</span>
        <span className="text-xs text-muted-foreground/50">{max}</span>
      </div>
    </div>
  );
};

export { ScrollNumberPicker };
