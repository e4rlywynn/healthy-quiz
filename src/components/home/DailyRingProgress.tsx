import { motion } from "framer-motion";
import { Pill, Activity } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useDailyProgress } from "@/hooks/useDailyProgress";

const RING_SIZE = 180;
const STROKE_WIDTH = 14;
const GAP = 6;

function ArcRing({
  radius,
  progress,
  color,
  delay = 0,
}: {
  radius: number;
  progress: number;
  color: string;
  delay?: number;
}) {
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (circumference * Math.min(progress, 100)) / 100;

  return (
    <motion.circle
      cx={RING_SIZE / 2}
      cy={RING_SIZE / 2}
      r={radius}
      fill="none"
      stroke={color}
      strokeWidth={STROKE_WIDTH}
      strokeLinecap="round"
      strokeDasharray={circumference}
      strokeDashoffset={circumference}
      animate={{ strokeDashoffset: offset }}
      transition={{ duration: 1.2, delay, ease: "easeOut" }}
      transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
    />
  );
}

export function DailyRingProgress() {
  const { t } = useTranslation();
  const progress = useDailyProgress();

  const outerR = RING_SIZE / 2 - STROKE_WIDTH / 2 - 2;
  const innerR = outerR - STROKE_WIDTH - GAP;

  const overall = Math.round(
    (progress.medicationProgress + progress.activityProgress) / 2
  );

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: RING_SIZE, height: RING_SIZE }}>
        <svg width={RING_SIZE} height={RING_SIZE}>
          {/* Background rings */}
          <circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={outerR}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth={STROKE_WIDTH}
          />
          <circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={innerR}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth={STROKE_WIDTH}
          />

          {/* Medication ring (outer, pink) */}
          <ArcRing
            radius={outerR}
            progress={progress.medicationProgress}
            color="hsl(var(--health-medicine))"
            delay={0.2}
          />

          {/* Activity ring (inner, green) */}
          <ArcRing
            radius={innerR}
            progress={progress.activityProgress}
            color="hsl(var(--health-activity))"
            delay={0.4}
          />
        </svg>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-3xl font-bold text-foreground"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
          >
            {overall}%
          </motion.span>
          <span className="text-xs text-muted-foreground">
            {t("home.dailyScore", "Прогресс дня")}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mt-4">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-health-medicine" />
          <span className="text-xs text-muted-foreground">
            {t("home.treatmentCourse")}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-health-activity" />
          <span className="text-xs text-muted-foreground">
            {t("home.activityDuringCourse")}
          </span>
        </div>
      </div>
    </div>
  );
}
