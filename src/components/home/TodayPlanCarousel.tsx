import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDailyProgress } from "@/hooks/useDailyProgress";
import { motion } from "framer-motion";
import { Pill, Footprints, Heart, Dumbbell, ChevronRight } from "lucide-react";

interface PlanCard {
  key: string;
  icon: React.ElementType;
  titleKey: string;
  value: string;
  color: string;
  bg: string;
  path: string;
}

export function TodayPlanCarousel() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const progress = useDailyProgress();

  const cards: PlanCard[] = [
    {
      key: "meds",
      icon: Pill,
      titleKey: "home.treatmentCourse",
      value: progress.medicationDaysCompleted > 0
        ? t("home.daysOf", { current: progress.medicationDaysCompleted, total: progress.medicationTotalDays })
        : t("home.notStarted"),
      color: "text-health-medicine",
      bg: "bg-health-medicine/15",
      path: "/medicine",
    },
    {
      key: "steps",
      icon: Footprints,
      titleKey: "home.activityDuringCourse",
      value: progress.todaySteps > 0
        ? `${progress.todaySteps.toLocaleString()} ${t("home.stepsUnit", "шагов")}`
        : t("home.addActivity"),
      color: "text-health-activity",
      bg: "bg-health-activity/15",
      path: "/activity",
    },
    {
      key: "mood",
      icon: Heart,
      titleKey: "features.wellbeing.title",
      value: t("home.fillDiary", "Заполнить дневник"),
      color: "text-health-mood",
      bg: "bg-health-mood/15",
      path: "/wellbeing",
    },
    {
      key: "exercise",
      icon: Dumbbell,
      titleKey: "features.exercises.title",
      value: t("home.startWorkout", "Начать тренировку"),
      color: "text-health-exercise",
      bg: "bg-health-exercise/15",
      path: "/exercises",
    },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">
        {t("home.todayPlan", "Ваш план на сегодня")}
      </h3>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.key}
              onClick={() => navigate(card.path)}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.35 }}
              whileTap={{ scale: 0.96 }}
              className="flex-shrink-0 w-36 bg-card rounded-2xl p-4 border border-border hover:border-primary/30 transition-all text-left group"
            >
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <p className="text-xs font-semibold text-foreground mb-1 leading-tight">
                {t(card.titleKey)}
              </p>
              <p className="text-[11px] text-muted-foreground leading-snug line-clamp-2">
                {card.value}
              </p>
              <ChevronRight className="w-3.5 h-3.5 text-muted-foreground mt-2 group-hover:text-primary transition-colors" />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
