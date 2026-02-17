import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/hooks/useTheme";
import { AuthProvider } from "@/hooks/useAuth";
import { HomeLayoutProvider } from "@/hooks/useHomeLayout";
import Index from "./pages/Index";

// Lazy-loaded pages for faster initial load
const Profile = lazy(() => import("./pages/Profile"));
const Settings = lazy(() => import("./pages/Settings"));
const Subscription = lazy(() => import("./pages/Subscription"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Help = lazy(() => import("./pages/Help"));
const Notifications = lazy(() => import("./pages/Notifications"));
const Medicine = lazy(() => import("./pages/Medicine"));
const Consultations = lazy(() => import("./pages/Consultations"));
const ActivityTracker = lazy(() => import("./pages/ActivityTracker"));
const Wellbeing = lazy(() => import("./pages/Wellbeing"));
const Exercises = lazy(() => import("./pages/Exercises"));
const Community = lazy(() => import("./pages/Community"));
const Auth = lazy(() => import("./pages/Auth"));
const Admin = lazy(() => import("./pages/Admin"));
const PaywallRouter = lazy(() => import("./components/paywall/PaywallRouter"));
const Onboarding = lazy(() => import("./pages/Onboarding"));
const OnboardingSimplified = lazy(() => import("./pages/OnboardingSimplified"));
const MyPlan = lazy(() => import("./pages/MyPlan"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Achievements = lazy(() => import("./pages/Achievements"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <HomeLayoutProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/onboarding" element={<Onboarding />} />
                  <Route path="/quiz" element={<OnboardingSimplified />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/subscription" element={<Subscription />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/help" element={<Help />} />
                  <Route path="/notifications" element={<Notifications />} />
                  <Route path="/medicine" element={<Medicine />} />
                  <Route path="/consultations" element={<Consultations />} />
                  <Route path="/activity" element={<ActivityTracker />} />
                  <Route path="/wellbeing" element={<Wellbeing />} />
                  <Route path="/exercises" element={<Exercises />} />
                  <Route path="/community" element={<Community />} />
                  <Route path="/paywall" element={<PaywallRouter />} />
                  <Route path="/my-plan" element={<MyPlan />} />
                  <Route path="/achievements" element={<Achievements />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </TooltipProvider>
        </HomeLayoutProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
