import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useABTest } from '@/hooks/useABTest';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import Paywall from '@/pages/Paywall';
import PaywallAggressive from '@/components/paywall/PaywallAggressive';
import PaywallSoft from '@/components/paywall/PaywallSoft';
import PaywallStorytelling from '@/components/paywall/PaywallStorytelling';
import PaywallCountdown from '@/components/paywall/PaywallCountdown';
import PaywallSocialProof from '@/components/paywall/PaywallSocialProof';
import PaywallMinimalist from '@/components/paywall/PaywallMinimalist';
import PaywallGuarantee from '@/components/paywall/PaywallGuarantee';
import PaywallComparison from '@/components/paywall/PaywallComparison';
import PaywallTrial from '@/components/paywall/PaywallTrial';
import PaywallPremium from '@/components/paywall/PaywallPremium';

const PaywallRouter = () => {
  const { variant, loading } = useABTest('paywall');
  const { user } = useAuth();
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!user) { setChecking(false); return; }
    supabase.rpc('has_active_subscription', { _user_id: user.id }).then(({ data }) => {
      if (data) { navigate('/', { replace: true }); }
      else { setChecking(false); }
    });
  }, [user, navigate]);

  if (loading || checking) {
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
    case 'countdown': return <PaywallCountdown />;
    case 'social_proof': return <PaywallSocialProof />;
    case 'minimalist': return <PaywallMinimalist />;
    case 'guarantee': return <PaywallGuarantee />;
    case 'comparison': return <PaywallComparison />;
    case 'trial': return <PaywallTrial />;
    case 'premium': return <PaywallPremium />;
    default: return <Paywall />;
  }
};

export default PaywallRouter;
