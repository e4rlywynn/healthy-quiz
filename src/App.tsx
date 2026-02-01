import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/hooks/useTheme";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Subscription from "./pages/Subscription";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Help from "./pages/Help";
import Notifications from "./pages/Notifications";
import Medicine from "./pages/Medicine";
import Consultations from "./pages/Consultations";
import ActivityTracker from "./pages/ActivityTracker";
import Wellbeing from "./pages/Wellbeing";
import Exercises from "./pages/Exercises";
import Community from "./pages/Community";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";
import Paywall from "./pages/Paywall";
import Onboarding from "./pages/Onboarding";
import OnboardingSimplified from "./pages/OnboardingSimplified";
import MyPlan from "./pages/MyPlan";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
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
              <Route path="/paywall" element={<Paywall />} />
              <Route path="/my-plan" element={<MyPlan />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
