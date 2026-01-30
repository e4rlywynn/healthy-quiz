import { cn } from "@/lib/utils";

interface AppLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function AppLogo({ size = "md", className }: AppLogoProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div 
      className={cn(
        sizeClasses[size],
        "rounded-xl bg-gradient-to-br from-primary via-primary to-primary/80 flex items-center justify-center relative overflow-hidden shadow-lg",
        className
      )}
    >
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20" />
      
      {/* Heart + Plus icon combination */}
      <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        className={cn(
          "relative z-10",
          size === "sm" ? "w-4 h-4" : size === "md" ? "w-5 h-5" : "w-7 h-7"
        )}
      >
        {/* Heart shape */}
        <path 
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" 
          fill="white"
          fillOpacity="0.95"
        />
        {/* Plus symbol in heart */}
        <path 
          d="M12 7v6M9 10h6" 
          stroke="hsl(var(--primary))" 
          strokeWidth="2" 
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
