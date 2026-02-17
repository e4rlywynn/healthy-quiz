import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Pill, Activity } from "lucide-react";
import { Header } from "@/components/Header";
import { Progress } from "@/components/ui/progress";
import { DailyTasks } from "@/components/DailyTasks";
import { PersonalizedRecommendations } from "@/components/PersonalizedRecommendations";
import { OnboardingTour } from "@/components/OnboardingTour";
import { DailyTasksTour } from "@/components/DailyTasksTour";
import { GreetingHeader } from "@/components/home/GreetingHeader";
import { DailyRingProgress } from "@/components/home/DailyRingProgress";
import { QuickActions } from "@/components/home/QuickActions";
import { FloatingPremiumCTA } from "@/components/home/FloatingPremiumCTA";
import { useDailyProgress } from "@/hooks/useDailyProgress";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import LandingPage from "@/components/landing/LandingPage";

const Index = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const progress = useDailyProgress();
  const { user, loading } = useAuth();
  const [hasSubscription, setHasSubscription] = useState<boolean | null>(null);

  useEffect(() => {
    if (!user) return;
    supabase.rpc('has_active_subscription', { _user_id: user.id }).then(({ data }) => {
      setHasSubscription(!!data);
    });
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (!user) {
    return <LandingPage />;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <OnboardingTour />
      <DailyTasksTour />

      <div className="max-w-lg mx-auto px-5 pt-5 space-y-6">
        {/* Greeting */}
        <GreetingHeader />

        {/* Ring Progress */}
        <DailyRingProgress />

        {/* Daily Tasks */}
        <DailyTasks />

        {/* Progress Details */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate("/medicine")}
            className="bg-card rounded-2xl p-3.5 border border-border hover:border-health-medicine/40 transition-all text-left"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-health-medicine-light flex items-center justify-center">
                <Pill className="w-4 h-4 text-health-medicine" />
              </div>
              <span className="text-xs font-semibold text-muted-foreground">
                {progress.medicationDaysCompleted > 0
                  ? t("home.daysOf", { current: progress.medicationDaysCompleted, total: progress.medicationTotalDays })
                  : "—"}
              </span>
            </div>
            <Progress value={progress.medicationProgress} className="h-1.5 mb-1" />
            <p className="text-xs text-muted-foreground truncate">
              {t("home.treatmentCourse")}
            </p>
          </button>

          <button
            onClick={() => navigate("/activity")}
            className="bg-card rounded-2xl p-3.5 border border-border hover:border-health-activity/40 transition-all text-left"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-health-activity-light flex items-center justify-center">
                <Activity className="w-4 h-4 text-health-activity" />
              </div>
              <span className={`text-xs font-semibold ${progress.activityChange >= 0 ? 'text-health-activity' : 'text-destructive'}`}>
                {progress.activityChange !== 0 ? `${progress.activityChange > 0 ? '+' : ''}${progress.activityChange}%` : '—'}
              </span>
            </div>
            <Progress value={progress.activityProgress} className="h-1.5 mb-1 [&>div]:bg-health-activity" />
            <p className="text-xs text-muted-foreground truncate">
              {t("home.activityDuringCourse")}
            </p>
          </button>
        </div>

        {/* Personalized Recommendations */}
        <PersonalizedRecommendations />

        {/* Quick Actions Grid */}
        <QuickActions />
      </div>

      {/* Floating Premium CTA */}
      {hasSubscription === false && <FloatingPremiumCTA />}
    </div>
  );
};

export default Index;
