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
    icon: "bg-health-medicine text-white",
  },
  doctor: {
    card: "health-card-doctor",
    icon: "bg-health-doctor text-white",
  },
  activity: {
    card: "health-card-activity",
    icon: "bg-health-activity text-white",
  },
  mood: {
    card: "health-card-mood",
    icon: "bg-health-mood text-white",
  },
  exercise: {
    card: "health-card-exercise",
    icon: "bg-health-exercise text-white",
  },
  community: {
    card: "health-card-community",
    icon: "bg-health-community text-white",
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
      className={`health-card ${styles.card} text-left w-full opacity-0 animate-fade-in`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`${styles.icon} w-12 h-12 rounded-xl flex items-center justify-center mb-4 shadow-md`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="font-display font-bold text-lg text-foreground mb-1">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </button>
  );
}
