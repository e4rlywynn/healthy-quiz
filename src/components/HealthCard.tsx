import { LucideIcon } from "lucide-react";

interface HealthCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  variant: "medicine" | "doctor" | "activity" | "mood" | "exercise" | "community";
  delay?: number;
  onClick?: () => void;
  tourId?: string;
}

const variantStyles = {
  medicine: {
    borderColor: "border-health-medicine",
    iconColor: "text-health-medicine",
    hoverBg: "hover:bg-health-medicine/5",
  },
  doctor: {
    borderColor: "border-health-doctor",
    iconColor: "text-health-doctor",
    hoverBg: "hover:bg-health-doctor/5",
  },
  activity: {
    borderColor: "border-health-activity",
    iconColor: "text-health-activity",
    hoverBg: "hover:bg-health-activity/5",
  },
  mood: {
    borderColor: "border-health-mood",
    iconColor: "text-health-mood",
    hoverBg: "hover:bg-health-mood/5",
  },
  exercise: {
    borderColor: "border-health-exercise",
    iconColor: "text-health-exercise",
    hoverBg: "hover:bg-health-exercise/5",
  },
  community: {
    borderColor: "border-health-community",
    iconColor: "text-health-community",
    hoverBg: "hover:bg-health-community/5",
  },
};

export function HealthCard({ 
  title, 
  description, 
  icon: Icon, 
  variant, 
  delay = 0,
  onClick,
  tourId
}: HealthCardProps) {
  const styles = variantStyles[variant];
  
  return (
    <button
      onClick={onClick}
      data-tour={tourId}
      className={`
        text-left w-full opacity-0 animate-fade-in
        rounded-2xl p-5 
        bg-transparent
        border-2 ${styles.borderColor}
        ${styles.hoverBg}
        transition-all duration-300 
        hover:scale-[1.02] hover:shadow-lg
        active:scale-[0.98]
        dark:bg-card/30
      `}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Large centered icon */}
      <div className="flex flex-col items-center text-center mb-3">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 ${styles.iconColor} bg-current/10`}>
          <Icon className={`w-7 h-7 ${styles.iconColor}`} strokeWidth={1.5} />
        </div>
        <h3 className={`font-display font-semibold text-base text-foreground mb-1`}>
          {title}
        </h3>
        <p className="text-xs text-muted-foreground leading-snug">
          {description}
        </p>
      </div>
    </button>
  );
}

