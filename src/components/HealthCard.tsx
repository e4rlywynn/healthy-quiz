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
    iconBg: "bg-health-medicine",
    iconColor: "text-white",
    accentColor: "text-health-medicine",
  },
  doctor: {
    card: "health-card-doctor",
    iconBg: "bg-health-doctor",
    iconColor: "text-white",
    accentColor: "text-health-doctor",
  },
  activity: {
    card: "health-card-activity",
    iconBg: "bg-health-activity",
    iconColor: "text-white",
    accentColor: "text-health-activity",
  },
  mood: {
    card: "health-card-mood",
    iconBg: "bg-health-mood",
    iconColor: "text-white",
    accentColor: "text-health-mood",
  },
  exercise: {
    card: "health-card-exercise",
    iconBg: "bg-health-exercise",
    iconColor: "text-white",
    accentColor: "text-health-exercise",
  },
  community: {
    card: "health-card-community",
    iconBg: "bg-health-community",
    iconColor: "text-white",
    accentColor: "text-health-community",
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
      className={`${styles.card} text-left w-full opacity-0 animate-fade-in relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] border border-white/20 dark:border-white/10 backdrop-blur-sm`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Icon container - positioned top right */}
      <div className={`absolute -top-3 -right-3 w-24 h-24 ${styles.iconBg} rounded-full opacity-20 blur-xl`} />
      <div className={`absolute top-3 right-3 w-12 h-12 ${styles.iconBg} rounded-xl flex items-center justify-center shadow-lg`}>
        <Icon className={`w-6 h-6 ${styles.iconColor}`} strokeWidth={2} />
      </div>
      
      {/* Content */}
      <div className="relative z-10 pr-14">
        <h3 className={`font-display font-bold text-base ${styles.accentColor} mb-1.5`}>
          {title}
        </h3>
        <p className="text-sm text-foreground/70 dark:text-foreground/60 leading-snug">
          {description}
        </p>
      </div>
    </button>
  );
}

