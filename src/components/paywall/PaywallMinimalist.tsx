import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { ArrowRight, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const PaywallMinimalist = () => {
  const navigate = useNavigate();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'minimalist' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 py-12">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'minimalist' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button></div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-sm mx-auto flex-1 flex flex-col items-center justify-center text-center space-y-8">
        <Sparkles className="w-16 h-16 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">Раскройте полный потенциал</h1>
        <p className="text-muted-foreground">Всё, что нужно для здоровья — в одном месте. Попробуйте бесплатно 7 дней.</p>
        <div>
          <p className="text-sm text-muted-foreground line-through">{fmt(pricing.yearly.originalPrice)}/год</p>
          <p className="text-4xl font-bold text-foreground mt-1">{pricing.yearly.perDay}</p>
          <p className="text-sm text-muted-foreground">в день</p>
        </div>
        <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'minimalist' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-semibold rounded-2xl group">
          Попробовать бесплатно <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
        <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'minimalist' }); navigate('/'); }} className="text-sm text-muted-foreground">Не сейчас</button>
      </motion.div>
    </div>
  );
};

export default PaywallMinimalist;
