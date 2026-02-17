import { useABTest } from '@/hooks/useABTest';
import LandingPage from '@/components/landing/LandingPage';
import LandingMinimalist from '@/components/landing/LandingMinimalist';
import LandingSocialProof from '@/components/landing/LandingSocialProof';
import LandingStorytelling from '@/components/landing/LandingStorytelling';
import LandingUrgency from '@/components/landing/LandingUrgency';
import LandingBenefitList from '@/components/landing/LandingBenefitList';
import LandingBeforeAfter from '@/components/landing/LandingBeforeAfter';
import LandingQuizTeaser from '@/components/landing/LandingQuizTeaser';
import LandingTrustSignals from '@/components/landing/LandingTrustSignals';
import LandingFearAppeal from '@/components/landing/LandingFearAppeal';
import LandingComparison from '@/components/landing/LandingComparison';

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
    case 'urgency': return <LandingUrgency />;
    case 'benefit_list': return <LandingBenefitList />;
    case 'before_after': return <LandingBeforeAfter />;
    case 'quiz_teaser': return <LandingQuizTeaser />;
    case 'trust_signals': return <LandingTrustSignals />;
    case 'fear_appeal': return <LandingFearAppeal />;
    case 'comparison': return <LandingComparison />;
    default: return <LandingPage />;
  }
};

export default LandingRouter;
