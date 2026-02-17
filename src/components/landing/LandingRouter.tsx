import { lazy, Suspense } from 'react';
import { useABTest } from '@/hooks/useABTest';
import LandingPage from '@/components/landing/LandingPage';

// Lazy-load all AB variants for smaller initial bundle
const LandingMinimalist = lazy(() => import('@/components/landing/LandingMinimalist'));
const LandingSocialProof = lazy(() => import('@/components/landing/LandingSocialProof'));
const LandingStorytelling = lazy(() => import('@/components/landing/LandingStorytelling'));
const LandingUrgency = lazy(() => import('@/components/landing/LandingUrgency'));
const LandingBenefitList = lazy(() => import('@/components/landing/LandingBenefitList'));
const LandingBeforeAfter = lazy(() => import('@/components/landing/LandingBeforeAfter'));
const LandingQuizTeaser = lazy(() => import('@/components/landing/LandingQuizTeaser'));
const LandingTrustSignals = lazy(() => import('@/components/landing/LandingTrustSignals'));
const LandingFearAppeal = lazy(() => import('@/components/landing/LandingFearAppeal'));
const LandingComparison = lazy(() => import('@/components/landing/LandingComparison'));

const Loader = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
  </div>
);

const LandingRouter = () => {
  const { variant, loading } = useABTest('landing');

  if (loading) return <Loader />;

  // Default variant loaded eagerly, others lazy
  if (variant === 'original' || !variant) return <LandingPage />;

  const VariantComponent = (() => {
    switch (variant) {
      case 'minimalist': return LandingMinimalist;
      case 'social_proof': return LandingSocialProof;
      case 'storytelling': return LandingStorytelling;
      case 'urgency': return LandingUrgency;
      case 'benefit_list': return LandingBenefitList;
      case 'before_after': return LandingBeforeAfter;
      case 'quiz_teaser': return LandingQuizTeaser;
      case 'trust_signals': return LandingTrustSignals;
      case 'fear_appeal': return LandingFearAppeal;
      case 'comparison': return LandingComparison;
      default: return null;
    }
  })();

  return (
    <Suspense fallback={<Loader />}>
      {VariantComponent ? <VariantComponent /> : <LandingPage />}
    </Suspense>
  );
};

export default LandingRouter;
