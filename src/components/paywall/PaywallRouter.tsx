import { useABTest } from '@/hooks/useABTest';
import Paywall from '@/pages/Paywall';
import PaywallAggressive from '@/components/paywall/PaywallAggressive';
import PaywallSoft from '@/components/paywall/PaywallSoft';
import PaywallStorytelling from '@/components/paywall/PaywallStorytelling';

const PaywallRouter = () => {
  const { variant, loading } = useABTest('paywall');

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  switch (variant) {
    case 'aggressive': return <PaywallAggressive />;
    case 'soft': return <PaywallSoft />;
    case 'storytelling': return <PaywallStorytelling />;
    default: return <Paywall />;
  }
};

export default PaywallRouter;
