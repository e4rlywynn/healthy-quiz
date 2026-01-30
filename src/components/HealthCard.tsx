import { LucideIcon } from "lucide-react";

interface HealthCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  variant: "medicine" | "doctor" | "activity" | "mood" | "exercise" | "community";
  delay?: number;
  onClick?: () => void;
}

const variantStyles = {
  medicine: {
    card: "health-card-medicine",
    iconColor: "text-health-medicine",
  },
  doctor: {
    card: "health-card-doctor",
    iconColor: "text-health-doctor",
  },
  activity: {
    card: "health-card-activity",
    iconColor: "text-health-activity",
  },
  mood: {
    card: "health-card-mood",
    iconColor: "text-health-mood",
  },
  exercise: {
    card: "health-card-exercise",
    iconColor: "text-health-exercise",
  },
  community: {
    card: "health-card-community",
    iconColor: "text-health-community",
  },
};

export function HealthCard({ 
  title, 
  description, 
  icon: Icon, 
  variant, 
  delay = 0,
  onClick 
}: HealthCardProps) {
  const styles = variantStyles[variant];
  
  return (
    <button
      onClick={onClick}
      className={`health-card ${styles.card} text-left w-full opacity-0 animate-fade-in relative overflow-hidden`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Full-width background icon */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <Icon className={`w-32 h-32 ${styles.iconColor} opacity-15`} strokeWidth={1} />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <h3 className="font-display font-bold text-lg text-foreground mb-1">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </button>
  );
}

