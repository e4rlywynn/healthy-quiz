import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { 
  Pill, 
  Stethoscope, 
  Activity, 
  Heart, 
  Dumbbell, 
  Users,
  Check,
  Crown,
  Sparkles,
  TrendingUp,
  Bell,
  Shield,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Paywall = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "yearly">("yearly");

  const features = [
    {
      icon: Pill,
      title: t("paywall.features.medications.title"),
      description: t("paywall.features.medications.description"),
      color: "text-health-medicine",
      bgColor: "bg-health-medicine/10",
      stats: "12/30",
      statsLabel: t("paywall.features.medications.stats"),
      preview: [
        { name: "Витамин D3", time: "08:00", status: "done" },
        { name: "Омега-3", time: "12:00", status: "pending" },
        { name: "Магний B6", time: "21:00", status: "upcoming" },
      ]
    },
    {
      icon: Activity,
      title: t("paywall.features.activity.title"),
      description: t("paywall.features.activity.description"),
      color: "text-health-activity",
      bgColor: "bg-health-activity/10",
      stats: "8,542",
      statsLabel: t("paywall.features.activity.stats"),
      chartData: [40, 65, 45, 80, 55, 90, 75]
    },
    {
      icon: Stethoscope,
      title: t("paywall.features.consultations.title"),
      description: t("paywall.features.consultations.description"),
      color: "text-health-doctor",
      bgColor: "bg-health-doctor/10",
      doctorPreview: {
        name: "Dr. Sarah Johnson",
        specialty: t("paywall.features.consultations.specialty"),
        rating: 4.9,
        available: true
      }
    },
    {
      icon: Heart,
      title: t("paywall.features.wellbeing.title"),
      description: t("paywall.features.wellbeing.description"),
      color: "text-health-mood",
      bgColor: "bg-health-mood/10",
      moodData: ["😊", "😐", "😊", "😄", "😊", "😄", "😊"]
    },
    {
      icon: Dumbbell,
      title: t("paywall.features.exercises.title"),
      description: t("paywall.features.exercises.description"),
      color: "text-health-exercise",
      bgColor: "bg-health-exercise/10",
      exerciseStats: { completed: 24, streak: 7 }
    },
    {
      icon: Users,
      title: t("paywall.features.community.title"),
      description: t("paywall.features.community.description"),
      color: "text-health-community",
      bgColor: "bg-health-community/10",
      communityStats: { members: "2.5K+", posts: 156 }
    },
  ];

  const plans = {
    monthly: {
      price: 9.99,
      period: t("paywall.plans.monthly.period"),
      savings: null
    },
    yearly: {
      price: 59.99,
      period: t("paywall.plans.yearly.period"),
      savings: t("paywall.plans.yearly.savings")
    }
  };

  const benefits = [
    { icon: Shield, text: t("paywall.benefits.privacy") },
    { icon: Bell, text: t("paywall.benefits.reminders") },
    { icon: TrendingUp, text: t("paywall.benefits.analytics") },
    { icon: Sparkles, text: t("paywall.benefits.personalized") },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            <span className="font-semibold text-foreground">{t("paywall.title")}</span>
          </div>
          <div className="w-9" />
        </div>
      </div>

      <div className="px-4 py-6 max-w-lg mx-auto space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 mb-2">
            <Crown className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            {t("paywall.hero.title")}
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t("paywall.hero.subtitle")}
          </p>
        </div>

        {/* Features Showcase */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground px-1">
            {t("paywall.featuresTitle")}
          </h2>
          
          {/* Medications Preview */}
          <Card className="p-4 border-2 border-health-medicine/30 bg-gradient-to-br from-health-medicine/5 to-transparent overflow-hidden">
            <div className="flex items-start gap-3 mb-4">
              <div className={`w-10 h-10 rounded-xl ${features[0].bgColor} flex items-center justify-center`}>
                <Pill className={`w-5 h-5 ${features[0].color}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{features[0].title}</h3>
                <p className="text-xs text-muted-foreground">{features[0].description}</p>
              </div>
            </div>
            <div className="space-y-2">
              {features[0].preview?.map((med, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-card/60 backdrop-blur">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      med.status === 'done' ? 'bg-health-activity' : 
                      med.status === 'pending' ? 'bg-health-mood' : 'bg-muted-foreground/30'
                    }`} />
                    <span className="text-sm font-medium text-foreground">{med.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{med.time}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{features[0].statsLabel}</span>
              <Badge variant="secondary" className="bg-health-medicine/20 text-health-medicine border-0">
                {features[0].stats}
              </Badge>
            </div>
          </Card>

          {/* Activity Preview */}
          <Card className="p-4 border-2 border-health-activity/30 bg-gradient-to-br from-health-activity/5 to-transparent overflow-hidden">
            <div className="flex items-start gap-3 mb-4">
              <div className={`w-10 h-10 rounded-xl ${features[1].bgColor} flex items-center justify-center`}>
                <Activity className={`w-5 h-5 ${features[1].color}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{features[1].title}</h3>
                <p className="text-xs text-muted-foreground">{features[1].description}</p>
              </div>
            </div>
            <div className="flex items-end justify-between h-20 px-2">
              {features[1].chartData?.map((value, i) => (
                <div 
                  key={i}
                  className="w-6 bg-health-activity/30 rounded-t-lg relative overflow-hidden"
                  style={{ height: `${value}%` }}
                >
                  <div 
                    className="absolute bottom-0 left-0 right-0 bg-health-activity rounded-t-lg"
                    style={{ height: `${Math.min(100, value + 20)}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{features[1].statsLabel}</span>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-health-activity" />
                <span className="text-sm font-bold text-health-activity">{features[1].stats}</span>
              </div>
            </div>
          </Card>

          {/* Consultations Preview */}
          <Card className="p-4 border-2 border-health-doctor/30 bg-gradient-to-br from-health-doctor/5 to-transparent overflow-hidden">
            <div className="flex items-start gap-3 mb-4">
              <div className={`w-10 h-10 rounded-xl ${features[2].bgColor} flex items-center justify-center`}>
                <Stethoscope className={`w-5 h-5 ${features[2].color}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{features[2].title}</h3>
                <p className="text-xs text-muted-foreground">{features[2].description}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-card/60 backdrop-blur">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-health-doctor to-health-doctor/60 flex items-center justify-center text-white font-bold">
                SJ
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground text-sm">{features[2].doctorPreview?.name}</span>
                  <Badge className="bg-health-activity/20 text-health-activity border-0 text-[10px] px-1.5 py-0">
                    {t("paywall.online")}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{features[2].doctorPreview?.specialty}</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-yellow-500">★</span>
                  <span className="text-xs font-medium text-foreground">{features[2].doctorPreview?.rating}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Grid for smaller features */}
          <div className="grid grid-cols-2 gap-3">
            {/* Wellbeing */}
            <Card className="p-3 border-2 border-health-mood/30 bg-gradient-to-br from-health-mood/5 to-transparent">
              <div className={`w-8 h-8 rounded-lg ${features[3].bgColor} flex items-center justify-center mb-2`}>
                <Heart className={`w-4 h-4 ${features[3].color}`} />
              </div>
              <h3 className="font-semibold text-foreground text-sm mb-1">{features[3].title}</h3>
              <div className="flex gap-0.5 mb-2">
                {features[3].moodData?.map((emoji, i) => (
                  <span key={i} className="text-base">{emoji}</span>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground">{features[3].description}</p>
            </Card>

            {/* Exercises */}
            <Card className="p-3 border-2 border-health-exercise/30 bg-gradient-to-br from-health-exercise/5 to-transparent">
              <div className={`w-8 h-8 rounded-lg ${features[4].bgColor} flex items-center justify-center mb-2`}>
                <Dumbbell className={`w-4 h-4 ${features[4].color}`} />
              </div>
              <h3 className="font-semibold text-foreground text-sm mb-1">{features[4].title}</h3>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg font-bold text-health-exercise">{features[4].exerciseStats?.streak}</span>
                <span className="text-[10px] text-muted-foreground">{t("paywall.dayStreak")}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">{features[4].description}</p>
            </Card>
          </div>

          {/* Community */}
          <Card className="p-4 border-2 border-health-community/30 bg-gradient-to-br from-health-community/5 to-transparent">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${features[5].bgColor} flex items-center justify-center`}>
                <Users className={`w-5 h-5 ${features[5].color}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{features[5].title}</h3>
                <p className="text-xs text-muted-foreground">{features[5].description}</p>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-health-community">{features[5].communityStats?.members}</span>
                <p className="text-[10px] text-muted-foreground">{t("paywall.members")}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-2 gap-2">
          {benefits.map((benefit, i) => (
            <div key={i} className="flex items-center gap-2 p-2">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                <benefit.icon className="w-3 h-3 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground">{benefit.text}</span>
            </div>
          ))}
        </div>

        {/* Plan Selection */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground px-1">
            {t("paywall.choosePlan")}
          </h2>
          
          <div className="grid grid-cols-2 gap-3">
            {/* Monthly */}
            <button
              onClick={() => setSelectedPlan("monthly")}
              className={`p-4 rounded-2xl border-2 transition-all text-left ${
                selectedPlan === "monthly" 
                  ? "border-primary bg-primary/5" 
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <span className="text-sm text-muted-foreground">{plans.monthly.period}</span>
              <div className="mt-1">
                <span className="text-2xl font-bold text-foreground">${plans.monthly.price}</span>
                <span className="text-xs text-muted-foreground">/{t("paywall.month")}</span>
              </div>
            </button>

            {/* Yearly */}
            <button
              onClick={() => setSelectedPlan("yearly")}
              className={`p-4 rounded-2xl border-2 transition-all text-left relative overflow-hidden ${
                selectedPlan === "yearly" 
                  ? "border-primary bg-primary/5" 
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              {plans.yearly.savings && (
                <Badge className="absolute -top-0 -right-0 bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 rounded-tl-none rounded-br-none text-[10px]">
                  {plans.yearly.savings}
                </Badge>
              )}
              <span className="text-sm text-muted-foreground">{plans.yearly.period}</span>
              <div className="mt-1">
                <span className="text-2xl font-bold text-foreground">${plans.yearly.price}</span>
                <span className="text-xs text-muted-foreground">/{t("paywall.year")}</span>
              </div>
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="space-y-3 pb-6">
          <Button 
            onClick={() => navigate("/subscription")}
            className="w-full h-14 text-base font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 rounded-2xl shadow-lg shadow-primary/25"
          >
            <Crown className="w-5 h-5 mr-2" />
            {t("paywall.cta")}
          </Button>
          
          <button 
            onClick={() => navigate("/")}
            className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {t("paywall.skipTrial")}
          </button>
          
          <p className="text-[10px] text-center text-muted-foreground">
            {t("paywall.terms")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Paywall;
