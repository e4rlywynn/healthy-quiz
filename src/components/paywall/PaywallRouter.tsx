import { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { useABTest } from '@/hooks/useABTest';
import { useSubscription } from '@/hooks/useSubscription';
import Paywall from '@/pages/Paywall';

// Lazy-load all variants for smaller initial bundle
const PaywallAggressive = lazy(() => import('@/components/paywall/PaywallAggressive'));
const PaywallSoft = lazy(() => import('@/components/paywall/PaywallSoft'));
const PaywallStorytelling = lazy(() => import('@/components/paywall/PaywallStorytelling'));
const PaywallCountdown = lazy(() => import('@/components/paywall/PaywallCountdown'));
const PaywallSocialProof = lazy(() => import('@/components/paywall/PaywallSocialProof'));
const PaywallMinimalist = lazy(() => import('@/components/paywall/PaywallMinimalist'));
const PaywallGuarantee = lazy(() => import('@/components/paywall/PaywallGuarantee'));
const PaywallComparison = lazy(() => import('@/components/paywall/PaywallComparison'));
const PaywallTrial = lazy(() => import('@/components/paywall/PaywallTrial'));
const PaywallPremium = lazy(() => import('@/components/paywall/PaywallPremium'));

const Loader = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
  </div>
);

const PaywallRouter = () => {
  const { variant, loading } = useABTest('paywall');
  const { hasSubscription, loading: subLoading } = useSubscription();
  const navigate = useNavigate();

  if (hasSubscription) {
    navigate('/', { replace: true });
    return null;
  }

  if (loading || subLoading) return <Loader />;

  const VariantComponent = (() => {
    switch (variant) {
      case 'aggressive': return PaywallAggressive;
      case 'soft': return PaywallSoft;
      case 'storytelling': return PaywallStorytelling;
      case 'countdown': return PaywallCountdown;
      case 'social_proof': return PaywallSocialProof;
      case 'minimalist': return PaywallMinimalist;
      case 'guarantee': return PaywallGuarantee;
      case 'comparison': return PaywallComparison;
      case 'trial': return PaywallTrial;
      case 'premium': return PaywallPremium;
      default: return null;
    }
  })();

  return (
    <Suspense fallback={<Loader />}>
      {VariantComponent ? <VariantComponent /> : <Paywall />}
    </Suspense>
  );
};

export default PaywallRouter;
