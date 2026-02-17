import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  Pill,
  Stethoscope,
  Activity,
  Heart,
  Dumbbell,
  Users,
} from "lucide-react";

const actions = [
  { key: "medicine", icon: Pill, color: "health-medicine", path: "/medicine", tourId: "medicine" },
  { key: "consultations", icon: Stethoscope, color: "health-doctor", path: "/consultations", tourId: "consultations" },
  { key: "activity", icon: Activity, color: "health-activity", path: "/activity", tourId: "activity" },
  { key: "wellbeing", icon: Heart, color: "health-mood", path: "/wellbeing", tourId: "wellbeing" },
  { key: "exercises", icon: Dumbbell, color: "health-exercise", path: "/exercises", tourId: "exercises" },
  { key: "community", icon: Users, color: "health-community", path: "/community", tourId: "community" },
] as const;

export function QuickActions() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">
        {t("home.quickActions", "Быстрый доступ")}
      </h3>
      <div className="grid grid-cols-3 gap-2">
        {actions.map((action, i) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.key}
              data-tour={action.tourId}
              onClick={() => navigate(action.path)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.3 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center gap-2 py-3 px-2 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group"
            >
              <div className={`w-11 h-11 rounded-xl bg-${action.color}/15 flex items-center justify-center transition-transform group-hover:scale-110`}>
                <Icon className={`w-5 h-5 text-${action.color}`} strokeWidth={1.5} />
              </div>
              <span className="text-xs font-medium text-foreground text-center leading-tight">
                {t(`features.${action.key}.title`)}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
