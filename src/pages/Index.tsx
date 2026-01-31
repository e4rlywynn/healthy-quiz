import { 
  Pill, 
  Stethoscope, 
  Activity, 
  Heart, 
  Dumbbell, 
  Users,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HealthCard } from "@/components/HealthCard";
import { Header } from "@/components/Header";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { DailyTasks } from "@/components/DailyTasks";
import { PersonalizedRecommendations } from "@/components/PersonalizedRecommendations";
import { OnboardingTour } from "@/components/OnboardingTour";
import { useDailyProgress } from "@/hooks/useDailyProgress";
import { useAuth } from "@/hooks/useAuth";

const Index = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const progress = useDailyProgress();
  const { user, loading } = useAuth();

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

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Onboarding Tour */}
      {user && <OnboardingTour />}
      
      {/* Onboarding CTA for non-authenticated users */}
      {!loading && !user && (
        <div className="px-6 pt-6">
          <div className="max-w-lg mx-auto">
            <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 rounded-2xl p-6 border border-primary/20">
              <h2 className="text-xl font-bold text-foreground mb-2">
                Начните свой путь к здоровью
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                Пройдите короткий опрос и получите персональный план
              </p>
              <Button onClick={() => navigate('/onboarding')} className="w-full">
                Начать бесплатно
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Course Progress Section */}
      <div className="px-6 pt-6 pb-4">
        <div className="max-w-lg mx-auto space-y-4">
          {/* Personalized Recommendations */}
          <PersonalizedRecommendations />

          {/* Daily Tasks */}
          <DailyTasks />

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
                  : "Не начат"}
              </span>
            </div>
            <Progress value={progress.medicationProgress} className="h-2 mb-1" />
            <p className="text-xs text-muted-foreground">
              {progress.medicationDaysCompleted > 0 
                ? t("home.daysLeft", { remaining: Math.max(0, progress.medicationTotalDays - progress.medicationDaysCompleted) })
                : "Добавьте лекарства в курс лечения"}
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
                : "Добавьте свою активность за сегодня"}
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
