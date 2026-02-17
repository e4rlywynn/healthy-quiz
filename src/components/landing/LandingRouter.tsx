import { useABTest } from '@/hooks/useABTest';
import LandingPage from '@/components/landing/LandingPage';
import LandingMinimalist from '@/components/landing/LandingMinimalist';
import LandingVideoFocus from '@/components/landing/LandingVideoFocus';
import LandingSocialProof from '@/components/landing/LandingSocialProof';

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
    case 'video_focus': return <LandingVideoFocus />;
    case 'social_proof': return <LandingSocialProof />;
    default: return <LandingPage />;
  }
};

export default LandingRouter;
