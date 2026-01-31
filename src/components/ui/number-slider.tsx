import * as React from "react";
import { cn } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";

interface NumberSliderProps {
  value: number | null;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  label?: string;
  className?: string;
}

const NumberSlider = ({
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = '',
  label,
  className,
}: NumberSliderProps) => {
  const currentValue = value ?? Math.round((min + max) / 2);

  return (
    <div className={cn("space-y-4", className)}>
      {label && (
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">{label}</span>
        </div>
      )}
      
      {/* Value Display */}
      <div className="flex items-center justify-center">
        <div className="bg-primary/10 rounded-2xl px-8 py-4 border-2 border-primary/30">
          <span className="text-4xl font-bold text-primary">{currentValue}</span>
          {unit && <span className="text-lg text-muted-foreground ml-2">{unit}</span>}
        </div>
      </div>

      {/* Slider */}
      <div className="px-2">
        <Slider
          value={[currentValue]}
          onValueChange={(values) => onChange(values[0])}
          min={min}
          max={max}
          step={step}
          className="w-full"
        />
        <div className="flex justify-between mt-2">
          <span className="text-xs text-muted-foreground">{min}{unit}</span>
          <span className="text-xs text-muted-foreground">{max}{unit}</span>
        </div>
      </div>
    </div>
  );
};

export { NumberSlider };
