import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Header } from "@/components/Header";
import { DailyTasks } from "@/components/DailyTasks";
import { PersonalizedRecommendations } from "@/components/PersonalizedRecommendations";
import { OnboardingTour } from "@/components/OnboardingTour";
import { DailyTasksTour } from "@/components/DailyTasksTour";
import { HeroMotivation } from "@/components/home/HeroMotivation";
import { TodayPlanCarousel } from "@/components/home/TodayPlanCarousel";
import { LargeFeatureCards } from "@/components/home/LargeFeatureCards";
import { FloatingPremiumCTA } from "@/components/home/FloatingPremiumCTA";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import LandingPage from "@/components/landing/LandingPage";

const Index = () => {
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

      <div className="max-w-lg mx-auto px-5 pt-4 space-y-6">
        {/* Hero Motivation */}
        <HeroMotivation />

        {/* Daily Tasks */}
        <DailyTasks />

        {/* Today Plan Carousel */}
        <TodayPlanCarousel />

        {/* Personalized Recommendations */}
        <PersonalizedRecommendations />

        {/* Large Feature Cards */}
        <LargeFeatureCards />
      </div>

      {/* Floating Premium CTA */}
      {hasSubscription === false && <FloatingPremiumCTA />}
    </div>
  );
};

export default Index;
