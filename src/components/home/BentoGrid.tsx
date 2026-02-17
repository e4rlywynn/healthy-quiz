import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  Pill,
  Activity,
  Stethoscope,
  Dumbbell,
  Heart,
  Users,
  Droplets,
  Footprints,
} from "lucide-react";
import { useDailyProgress } from "@/hooks/useDailyProgress";

const RING_SIZE = 120;
const STROKE = 10;

function MiniRing({ progress, color }: { progress: number; color: string }) {
  const r = RING_SIZE / 2 - STROKE / 2 - 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (circ * Math.min(progress, 100)) / 100;

  return (
    <svg width={RING_SIZE} height={RING_SIZE}>
      <circle cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={r} fill="none" stroke="hsl(var(--muted))" strokeWidth={STROKE} />
      <motion.circle
        cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={r} fill="none"
        stroke={color}
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={circ}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1, ease: "easeOut" }}
        transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
      />
    </svg>
  );
}

const item = (i: number) => ({
  initial: { opacity: 0, y: 16, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { delay: 0.06 * i, duration: 0.35 },
});

export function BentoGrid() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const p = useDailyProgress();

  const overall = Math.round((p.medicationProgress + p.activityProgress) / 2);

  return (
    <div className="grid grid-cols-4 gap-3 auto-rows-[88px]">
      {/* === Large: Daily Progress (2×2) === */}
      <motion.button
        {...item(0)}
        onClick={() => navigate("/medicine")}
        className="col-span-2 row-span-2 bg-card rounded-3xl border border-border p-4 flex flex-col items-center justify-center gap-1 hover:border-primary/30 transition-all group"
      >
        <div className="relative">
          <MiniRing progress={overall} color="hsl(var(--primary))" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-foreground">{overall}%</span>
            <span className="text-[10px] text-muted-foreground leading-none">{t("home.dailyScore", "Прогресс")}</span>
          </div>
        </div>
        <div className="flex gap-3 mt-1">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-health-medicine" />
            <span className="text-[10px] text-muted-foreground">{Math.round(p.medicationProgress)}%</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-health-activity" />
            <span className="text-[10px] text-muted-foreground">{Math.round(p.activityProgress)}%</span>
          </div>
        </div>
      </motion.button>

      {/* === Medium: Consultations (2×1) === */}
      <motion.button
        {...item(1)}
        data-tour="consultations"
        onClick={() => navigate("/consultations")}
        className="col-span-2 bg-gradient-to-br from-health-doctor/15 to-health-doctor/5 rounded-3xl border border-border p-3 flex items-center gap-3 hover:border-health-doctor/40 transition-all text-left"
      >
        <div className="w-10 h-10 rounded-xl bg-health-doctor/20 flex items-center justify-center flex-shrink-0">
          <Stethoscope className="w-5 h-5 text-health-doctor" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-foreground truncate">{t("features.consultations.title")}</p>
          <p className="text-[10px] text-muted-foreground truncate">{t("features.consultations.description")}</p>
        </div>
      </motion.button>

      {/* === Medium: Exercises (2×1) === */}
      <motion.button
        {...item(2)}
        data-tour="exercises"
        onClick={() => navigate("/exercises")}
        className="col-span-2 bg-gradient-to-br from-health-exercise/15 to-health-exercise/5 rounded-3xl border border-border p-3 flex items-center gap-3 hover:border-health-exercise/40 transition-all text-left"
      >
        <div className="w-10 h-10 rounded-xl bg-health-exercise/20 flex items-center justify-center flex-shrink-0">
          <Dumbbell className="w-5 h-5 text-health-exercise" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-foreground truncate">{t("features.exercises.title")}</p>
          <p className="text-[10px] text-muted-foreground truncate">{t("features.exercises.description")}</p>
        </div>
      </motion.button>

      {/* === Small tiles row (1×1 each) === */}
      <motion.button
        {...item(3)}
        data-tour="medicine"
        onClick={() => navigate("/medicine")}
        className="col-span-1 bg-card rounded-3xl border border-border p-2 flex flex-col items-center justify-center gap-1 hover:border-health-medicine/40 transition-all"
      >
        <div className="w-9 h-9 rounded-xl bg-health-medicine/15 flex items-center justify-center">
          <Pill className="w-4 h-4 text-health-medicine" />
        </div>
        <span className="text-[10px] font-medium text-foreground text-center leading-tight">{t("features.medicine.title")}</span>
      </motion.button>

      <motion.button
        {...item(4)}
        data-tour="wellbeing"
        onClick={() => navigate("/wellbeing")}
        className="col-span-1 bg-card rounded-3xl border border-border p-2 flex flex-col items-center justify-center gap-1 hover:border-health-mood/40 transition-all"
      >
        <div className="w-9 h-9 rounded-xl bg-health-mood/15 flex items-center justify-center">
          <Heart className="w-4 h-4 text-health-mood" />
        </div>
        <span className="text-[10px] font-medium text-foreground text-center leading-tight">{t("features.wellbeing.title")}</span>
      </motion.button>

      <motion.button
        {...item(5)}
        data-tour="activity"
        onClick={() => navigate("/activity")}
        className="col-span-1 bg-card rounded-3xl border border-border p-2 flex flex-col items-center justify-center gap-1 hover:border-health-activity/40 transition-all"
      >
        <div className="w-9 h-9 rounded-xl bg-health-activity/15 flex items-center justify-center">
          <Footprints className="w-4 h-4 text-health-activity" />
        </div>
        <span className="text-[10px] font-medium text-foreground text-center leading-tight">
          {p.todaySteps > 0 ? p.todaySteps.toLocaleString() : "—"}
        </span>
      </motion.button>

      <motion.button
        {...item(6)}
        data-tour="community"
        onClick={() => navigate("/community")}
        className="col-span-1 bg-card rounded-3xl border border-border p-2 flex flex-col items-center justify-center gap-1 hover:border-health-community/40 transition-all"
      >
        <div className="w-9 h-9 rounded-xl bg-health-community/15 flex items-center justify-center">
          <Users className="w-4 h-4 text-health-community" />
        </div>
        <span className="text-[10px] font-medium text-foreground text-center leading-tight">{t("features.community.title")}</span>
      </motion.button>
    </div>
  );
}
