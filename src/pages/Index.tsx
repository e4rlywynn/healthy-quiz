import { 
  Pill, 
  Stethoscope, 
  Activity, 
  Heart, 
  Dumbbell, 
  Users,
  ArrowRight,
  Sparkles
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
import { motion } from "framer-motion";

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
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex flex-col">
        <Header />
        
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-md w-full text-center space-y-8"
          >
            {/* Hero Icon */}
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-primary/60 rounded-3xl flex items-center justify-center shadow-lg shadow-primary/25">
              <Sparkles className="w-12 h-12 text-primary-foreground" />
            </div>

            {/* Hero Text */}
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-foreground">
                {t("landing.title")}
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {t("landing.subtitle")}
              </p>
            </div>

            {/* Features Preview */}
            <div className="grid grid-cols-3 gap-4 py-6">
              {[
                { icon: Pill, label: t("landing.feature1"), color: "text-health-medicine" },
                { icon: Activity, label: t("landing.feature2"), color: "text-health-activity" },
                { icon: Heart, label: t("landing.feature3"), color: "text-health-mood" },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center">
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <span className="text-xs text-muted-foreground">{feature.label}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="space-y-4"
            >
              <Button 
                size="lg" 
                onClick={() => navigate('/onboarding')} 
                className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25"
              >
                {t("landing.startQuiz")}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <p className="text-xs text-muted-foreground">
                {t("landing.quizDuration")}
              </p>
            </motion.div>

            {/* Login Link */}
            <div className="pt-4">
              <button
                onClick={() => navigate('/auth')}
                className="text-sm text-primary hover:underline"
              >
                {t("landing.alreadyHaveAccount")}
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    );
  }

  // Authenticated user view
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Onboarding Tour - automatically shows for new users */}
      <OnboardingTour />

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
