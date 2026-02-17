import { useTranslation } from "react-i18next";
import { useOnboardingData } from "@/hooks/useOnboardingData";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const MOTIVATIONS: Record<string, string> = {
  morning: "home.motivationMorning",
  afternoon: "home.motivationAfternoon",
  evening: "home.motivationEvening",
};

export function HeroMotivation() {
  const { t } = useTranslation();
  const { data: onboarding } = useOnboardingData();

  const hour = new Date().getHours();
  const period = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  const name = onboarding?.name;

  return (
    <div className="relative overflow-hidden rounded-3xl p-6 pb-8"
      style={{
        background: "linear-gradient(160deg, hsl(var(--primary) / 0.9) 0%, hsl(200 80% 30%) 50%, hsl(260 50% 25%) 100%)",
      }}
    >
      {/* Decorative blobs */}
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5 blur-2xl" />
      <div className="absolute -bottom-12 -left-8 w-48 h-48 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute top-4 right-4">
        <Sparkles className="w-5 h-5 text-white/30 animate-pulse" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        <p className="text-white/60 text-xs font-medium uppercase tracking-widest mb-2">
          {name
            ? t("home.heroGreeting", { name, defaultValue: `${name}, ` }) +
              t(MOTIVATIONS[period], { defaultValue: "ваш день начинается" })
            : t(MOTIVATIONS[period], { defaultValue: "Ваш день начинается здесь" })}
        </p>
        <h2 className="text-white text-2xl font-bold leading-snug">
          {t("home.heroTitle", "Каждый шаг приближает вас к здоровью")}
        </h2>
        <p className="text-white/60 text-sm mt-2 leading-relaxed">
          {t("home.heroSubtitle", "Следуйте плану — и результат не заставит себя ждать")}
        </p>
      </motion.div>
    </div>
  );
}
