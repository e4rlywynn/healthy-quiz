import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing } from '@/lib/regionalPricing';
import { ArrowRight, X, Gift, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const PaywallTrial = () => {
  const navigate = useNavigate();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'trial' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background px-6 py-8 max-w-md mx-auto space-y-8 flex flex-col">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'trial' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button></div>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center flex-1 flex flex-col items-center justify-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Gift className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">7 дней бесплатно</h1>
        <p className="text-muted-foreground">Попробуйте всё без ограничений. Оплата начнётся только через 7 дней.</p>
        <div className="flex gap-4 text-center">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground"><Clock className="w-4 h-4" /> 7 дней триала</div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground"><Shield className="w-4 h-4" /> Отмена в 1 клик</div>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">потом</p>
          <p className="text-2xl font-bold text-foreground">{pricing.yearly.perDay} / день</p>
        </div>
        <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'trial' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-bold rounded-2xl group">
          Начать бесплатно <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
        <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'trial' }); navigate('/'); }} className="text-sm text-muted-foreground">Не сейчас</button>
      </motion.div>
    </div>
  );
};

export default PaywallTrial;
