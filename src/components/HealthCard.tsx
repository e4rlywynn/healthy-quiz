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
    gradient: "from-health-medicine/20 to-health-medicine/5",
    iconBg: "bg-health-medicine/80",
    iconColor: "text-white",
    accentColor: "text-health-medicine",
    borderColor: "border-health-medicine/30",
    glowColor: "shadow-health-medicine/20",
  },
  doctor: {
    gradient: "from-health-doctor/20 to-health-doctor/5",
    iconBg: "bg-health-doctor/80",
    iconColor: "text-white",
    accentColor: "text-health-doctor",
    borderColor: "border-health-doctor/30",
    glowColor: "shadow-health-doctor/20",
  },
  activity: {
    gradient: "from-health-activity/20 to-health-activity/5",
    iconBg: "bg-health-activity/80",
    iconColor: "text-white",
    accentColor: "text-health-activity",
    borderColor: "border-health-activity/30",
    glowColor: "shadow-health-activity/20",
  },
  mood: {
    gradient: "from-health-mood/20 to-health-mood/5",
    iconBg: "bg-health-mood/80",
    iconColor: "text-white",
    accentColor: "text-health-mood",
    borderColor: "border-health-mood/30",
    glowColor: "shadow-health-mood/20",
  },
  exercise: {
    gradient: "from-health-exercise/20 to-health-exercise/5",
    iconBg: "bg-health-exercise/80",
    iconColor: "text-white",
    accentColor: "text-health-exercise",
    borderColor: "border-health-exercise/30",
    glowColor: "shadow-health-exercise/20",
  },
  community: {
    gradient: "from-health-community/20 to-health-community/5",
    iconBg: "bg-health-community/80",
    iconColor: "text-white",
    accentColor: "text-health-community",
    borderColor: "border-health-community/30",
    glowColor: "shadow-health-community/20",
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
      className={`
        text-left w-full opacity-0 animate-fade-in relative overflow-hidden
        rounded-2xl p-5 
        bg-gradient-to-br ${styles.gradient}
        backdrop-blur-xl
        border ${styles.borderColor}
        shadow-lg ${styles.glowColor}
        transition-all duration-300 
        hover:scale-[1.03] hover:shadow-2xl hover:backdrop-blur-2xl
        active:scale-[0.98]
        dark:bg-white/5 dark:border-white/10
      `}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Glass highlight effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/10 to-transparent dark:from-white/10 dark:via-white/5 pointer-events-none" />
      
      {/* Floating glow orb */}
      <div className={`absolute -top-6 -right-6 w-20 h-20 ${styles.iconBg} rounded-full opacity-30 blur-2xl`} />
      
      {/* Icon container - glass effect */}
      <div className={`
        absolute top-4 right-4 w-11 h-11 
        ${styles.iconBg} backdrop-blur-sm
        rounded-xl flex items-center justify-center 
        shadow-lg border border-white/20
      `}>
        <Icon className={`w-5 h-5 ${styles.iconColor}`} strokeWidth={2} />
      </div>
      
      {/* Content */}
      <div className="relative z-10 pr-14 pt-1">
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

