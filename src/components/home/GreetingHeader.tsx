import { useAuth } from "@/hooks/useAuth";
import { useOnboardingData } from "@/hooks/useOnboardingData";
import { useTranslation } from "react-i18next";
import { User } from "lucide-react";

export function GreetingHeader() {
  const { user } = useAuth();
  const { data: onboarding } = useOnboardingData();
  const { t } = useTranslation();

  const displayName = onboarding?.name || user?.email?.split("@")[0] || "";

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t("home.greetingMorning", "Доброе утро");
    if (hour < 18) return t("home.greetingAfternoon", "Добрый день");
    return t("home.greetingEvening", "Добрый вечер");
  };

  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
        <User className="w-6 h-6 text-primary" />
      </div>
      <div className="min-w-0">
        <h1 className="text-xl font-bold text-foreground truncate">
          {getGreeting()}, {displayName}!
        </h1>
        <p className="text-sm text-muted-foreground">
          {t("home.greetingSub", "Как ваше самочувствие сегодня?")}
        </p>
      </div>
    </div>
  );
}
