import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { DailyTasks } from "@/components/DailyTasks";
import { PersonalizedRecommendations } from "@/components/PersonalizedRecommendations";
import { OnboardingTour } from "@/components/OnboardingTour";
import { DailyTasksTour } from "@/components/DailyTasksTour";
import { GreetingHeader } from "@/components/home/GreetingHeader";
import { BentoGrid } from "@/components/home/BentoGrid";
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

      <div className="max-w-lg mx-auto px-5 pt-5 space-y-6">
        {/* Greeting */}
        <GreetingHeader />

        {/* Daily Tasks */}
        <DailyTasks />

        {/* Bento Grid */}
        <BentoGrid />

        {/* Personalized Recommendations */}
        <PersonalizedRecommendations />
      </div>

      {/* Floating Premium CTA */}
      {hasSubscription === false && <FloatingPremiumCTA />}
    </div>
  );
};

export default Index;
