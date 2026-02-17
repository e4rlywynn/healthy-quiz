import { useABTest } from '@/hooks/useABTest';
import LandingPage from '@/components/landing/LandingPage';
import LandingMinimalist from '@/components/landing/LandingMinimalist';
import LandingSocialProof from '@/components/landing/LandingSocialProof';
import LandingStorytelling from '@/components/landing/LandingStorytelling';
import LandingGamification from '@/components/landing/LandingGamification';
import LandingAuthority from '@/components/landing/LandingAuthority';
import LandingUrgency from '@/components/landing/LandingUrgency';

const LandingRouter = () => {
  const { variant, loading } = useABTest('landing');

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  switch (variant) {
    case 'minimalist': return <LandingMinimalist />;
    case 'social_proof': return <LandingSocialProof />;
    case 'storytelling': return <LandingStorytelling />;
    case 'gamification': return <LandingGamification />;
    case 'authority': return <LandingAuthority />;
    case 'urgency': return <LandingUrgency />;
    default: return <LandingPage />;
  }
};

export default LandingRouter;
