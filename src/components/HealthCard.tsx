import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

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
    borderColor: "border-health-medicine/60",
    iconBg: "bg-health-medicine/15",
    iconColor: "text-health-medicine",
    hoverBorder: "hover:border-health-medicine",
    glowColor: "hover:shadow-health-medicine/20",
  },
  doctor: {
    borderColor: "border-health-doctor/60",
    iconBg: "bg-health-doctor/15",
    iconColor: "text-health-doctor",
    hoverBorder: "hover:border-health-doctor",
    glowColor: "hover:shadow-health-doctor/20",
  },
  activity: {
    borderColor: "border-health-activity/60",
    iconBg: "bg-health-activity/15",
    iconColor: "text-health-activity",
    hoverBorder: "hover:border-health-activity",
    glowColor: "hover:shadow-health-activity/20",
  },
  mood: {
    borderColor: "border-health-mood/60",
    iconBg: "bg-health-mood/15",
    iconColor: "text-health-mood",
    hoverBorder: "hover:border-health-mood",
    glowColor: "hover:shadow-health-mood/20",
  },
  exercise: {
    borderColor: "border-health-exercise/60",
    iconBg: "bg-health-exercise/15",
    iconColor: "text-health-exercise",
    hoverBorder: "hover:border-health-exercise",
    glowColor: "hover:shadow-health-exercise/20",
  },
  community: {
    borderColor: "border-health-community/60",
    iconBg: "bg-health-community/15",
    iconColor: "text-health-community",
    hoverBorder: "hover:border-health-community",
    glowColor: "hover:shadow-health-community/20",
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
    <motion.button
      onClick={onClick}
      data-tour={tourId}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay / 1000 }}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`
        text-left w-full
        rounded-2xl p-5 
        bg-card/50 backdrop-blur-sm
        border-2 ${styles.borderColor} ${styles.hoverBorder}
        transition-all duration-300 
        hover:shadow-xl ${styles.glowColor}
        dark:bg-card/40
        card-shine
        group
      `}
    >
      {/* Large centered icon */}
      <div className="flex flex-col items-center text-center">
        <div className={`
          w-14 h-14 rounded-2xl flex items-center justify-center mb-3 
          ${styles.iconBg}
          transition-all duration-300
          group-hover:scale-110 group-hover:shadow-lg
        `}>
          <Icon className={`w-7 h-7 ${styles.iconColor}`} strokeWidth={1.5} />
        </div>
        <h3 className="font-display font-bold text-base text-foreground mb-1.5">
          {title}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </motion.button>
  );
}
