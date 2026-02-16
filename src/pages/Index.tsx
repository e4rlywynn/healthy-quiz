import { 
  Pill, 
  Stethoscope, 
  Activity, 
  Heart, 
  Dumbbell, 
  Users,
  Crown,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { HealthCard } from "@/components/HealthCard";
import { Header } from "@/components/Header";
import { Progress } from "@/components/ui/progress";
import { DailyTasks } from "@/components/DailyTasks";
import { PersonalizedRecommendations } from "@/components/PersonalizedRecommendations";
import { OnboardingTour } from "@/components/OnboardingTour";
import { DailyTasksTour } from "@/components/DailyTasksTour";
import { useDailyProgress } from "@/hooks/useDailyProgress";
import { useAuth } from "@/hooks/useAuth";
import { useRegion } from "@/hooks/useRegion";
import { getRegionalPricing, formatPrice } from "@/lib/regionalPricing";
import { supabase } from "@/integrations/supabase/client";
import LandingPage from "@/components/landing/LandingPage";

const Index = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const progress = useDailyProgress();
  const { user, loading } = useAuth();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);
  const [hasSubscription, setHasSubscription] = useState<boolean | null>(null);

  useEffect(() => {
    if (!user) return;
    supabase.rpc('has_active_subscription', { _user_id: user.id }).then(({ data }) => {
      setHasSubscription(!!data);
    });
  }, [user]);

  const healthFeatures = [
    {
      title: t("features.medicine.title"),
      description: t("features.medicine.description"),
      icon: Pill,
      variant: "medicine" as const,
      path: "/medicine",
      tourId: "medicine",
    },
    {
      title: t("features.consultations.title"),
      description: t("features.consultations.description"),
      icon: Stethoscope,
      variant: "doctor" as const,
      path: "/consultations",
      tourId: "consultations",
    },
    {
      title: t("features.activity.title"),
      description: t("features.activity.description"),
      icon: Activity,
      variant: "activity" as const,
      path: "/activity",
      tourId: "activity",
    },
    {
      title: t("features.wellbeing.title"),
      description: t("features.wellbeing.description"),
      icon: Heart,
      variant: "mood" as const,
      path: "/wellbeing",
      tourId: "wellbeing",
    },
    {
      title: t("features.exercises.title"),
      description: t("features.exercises.description"),
      icon: Dumbbell,
      variant: "exercise" as const,
      path: "/exercises",
      tourId: "exercises",
    },
    {
      title: t("features.community.title"),
      description: t("features.community.description"),
      icon: Users,
      variant: "community" as const,
      path: "/community",
      tourId: "community",
    },
  ];

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Landing page for non-authenticated users
  if (!user) {
    return <LandingPage />;
  }

  // Authenticated user view
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Onboarding Tour - automatically shows for new users */}
      <OnboardingTour />
      
      {/* Daily Tasks Tour - shows after main tour completes */}
      <DailyTasksTour />

      {/* Premium Promo Banner */}
      {hasSubscription === false && (
        <div className="px-6 pt-4 pb-2">
          <div className="max-w-lg mx-auto">
            <div 
              className="relative overflow-hidden rounded-2xl p-5 cursor-pointer group"
              onClick={() => navigate('/paywall')}
              style={{
                background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary) / 0.7), hsl(280 70% 50%))',
              }}
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/2" />
              <Sparkles className="absolute top-3 right-3 w-5 h-5 text-white/40 animate-pulse" />
              
              <div className="relative z-10 flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-base leading-tight">
                    {t("paywall.premiumBannerTitle", "Разблокируйте Premium")}
                  </h3>
                  <p className="text-white/80 text-xs mt-0.5 leading-snug">
                    {t("paywall.premiumBannerDesc", "Полный доступ ко всем функциям")}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-white/60 text-xs line-through">
                      {fmt(pricing.monthly.originalPrice)}
                    </span>
                    <span className="text-white font-bold text-sm">
                      {fmt(pricing.monthly.price)}{t("paywall.perMonth", "/мес")}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="px-6 pt-4 pb-2">
        <div className="max-w-lg mx-auto">
          <DailyTasks />
        </div>
      </div>

      {/* Course Progress Section */}
      <div className="px-6 pb-4">
        <div className="max-w-lg mx-auto space-y-4">
          {/* Personalized Recommendations */}
          <PersonalizedRecommendations />

          {/* Medication Course Progress */}
          <div 
            className="bg-card rounded-2xl p-4 border border-border cursor-pointer hover:border-primary/30 transition-colors"
            onClick={() => navigate('/medicine')}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-health-medicine-light flex items-center justify-center">
                  <Pill className="w-4 h-4 text-health-medicine" />
                </div>
                <span className="font-medium text-foreground text-sm">{t("home.treatmentCourse")}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {progress.medicationDaysCompleted > 0 
                  ? t("home.daysOf", { current: progress.medicationDaysCompleted, total: progress.medicationTotalDays })
                  : t("home.notStarted")}
              </span>
            </div>
            <Progress value={progress.medicationProgress} className="h-2 mb-1" />
            <p className="text-xs text-muted-foreground">
              {progress.medicationDaysCompleted > 0 
                ? t("home.daysLeft", { remaining: Math.max(0, progress.medicationTotalDays - progress.medicationDaysCompleted) })
                : t("home.addMedications")}
            </p>
          </div>

          {/* Activity During Course */}
          <div 
            className="bg-card rounded-2xl p-4 border border-border cursor-pointer hover:border-primary/30 transition-colors"
            onClick={() => navigate('/activity')}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-health-activity-light flex items-center justify-center">
                  <Activity className="w-4 h-4 text-health-activity" />
                </div>
                <span className="font-medium text-foreground text-sm">{t("home.activityDuringCourse")}</span>
              </div>
              <span className={`text-xs font-semibold ${progress.activityChange >= 0 ? 'text-health-activity' : 'text-destructive'}`}>
                {progress.activityChange !== 0 ? `${progress.activityChange > 0 ? '+' : ''}${progress.activityChange}%` : '—'}
              </span>
            </div>
            <Progress value={progress.activityProgress} className="h-2 mb-1 [&>div]:bg-health-activity" />
            <p className="text-xs text-muted-foreground">
              {progress.todaySteps > 0 
                ? t("home.averageActivity", { steps: progress.todaySteps.toLocaleString() })
                : t("home.addActivity")}
            </p>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <main className="px-6 pb-12">
        <div className="max-w-lg mx-auto">
          <div className="grid grid-cols-2 gap-4">
            {healthFeatures.map((feature, index) => (
              <HealthCard
                key={feature.path}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                variant={feature.variant}
                delay={index * 80}
                onClick={() => navigate(feature.path)}
                tourId={feature.tourId}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
