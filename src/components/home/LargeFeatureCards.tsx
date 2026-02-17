import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  Stethoscope,
  Users,
  Activity,
  ChevronRight,
} from "lucide-react";

interface FeatureCard {
  key: string;
  icon: React.ElementType;
  titleKey: string;
  descKey: string;
  gradient: string;
  path: string;
  tourId: string;
}

const features: FeatureCard[] = [
  {
    key: "consultations",
    icon: Stethoscope,
    titleKey: "features.consultations.title",
    descKey: "features.consultations.description",
    gradient: "from-health-doctor/20 to-health-doctor/5",
    path: "/consultations",
    tourId: "consultations",
  },
  {
    key: "community",
    icon: Users,
    titleKey: "features.community.title",
    descKey: "features.community.description",
    gradient: "from-health-community/20 to-health-community/5",
    path: "/community",
    tourId: "community",
  },
  {
    key: "activity",
    icon: Activity,
    titleKey: "features.activity.title",
    descKey: "features.activity.description",
    gradient: "from-health-activity/20 to-health-activity/5",
    path: "/activity",
    tourId: "activity",
  },
];

export function LargeFeatureCards() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">
        {t("home.explore", "Разделы")}
      </h3>
      <div className="space-y-3">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.button
              key={f.key}
              data-tour={f.tourId}
              onClick={() => navigate(f.path)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * i, duration: 0.4 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r ${f.gradient} border border-border hover:border-primary/30 transition-all text-left group`}
            >
              <div className="w-14 h-14 rounded-2xl bg-card/80 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                <Icon className="w-7 h-7 text-foreground" strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-foreground text-base">
                  {t(f.titleKey)}
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                  {t(f.descKey)}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
