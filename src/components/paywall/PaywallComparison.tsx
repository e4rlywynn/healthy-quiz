import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { ArrowRight, Check, X, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const features = ['Персональный план', 'Консультации', 'Контроль лекарств', 'Аналитика', 'Сообщество'];

const PaywallComparison = () => {
  const navigate = useNavigate();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'comparison' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  return (
    <div className="min-h-screen bg-background px-6 py-8 max-w-md mx-auto space-y-6">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'comparison' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button></div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <Crown className="w-10 h-10 text-primary mx-auto mb-2" />
        <h1 className="text-2xl font-bold text-foreground">Бесплатно vs Премиум</h1>
      </motion.div>

      <div className="rounded-2xl border border-border overflow-hidden">
        <div className="grid grid-cols-3 bg-muted/50 p-3 text-center text-xs font-medium text-muted-foreground">
          <span></span><span>Бесплатно</span><span className="text-primary font-bold">Премиум</span>
        </div>
        {features.map((f, i) => (
          <div key={i} className="grid grid-cols-3 p-3 border-t border-border items-center">
            <span className="text-sm text-foreground">{f}</span>
            <div className="flex justify-center">{i < 1 ? <Check className="w-4 h-4 text-muted-foreground/40" /> : <X className="w-4 h-4 text-muted-foreground/20" />}</div>
            <div className="flex justify-center"><Check className="w-4 h-4 text-primary" /></div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <p className="text-3xl font-bold text-foreground">{pricing.yearly.perDay}</p>
        <p className="text-sm text-muted-foreground">в день при годовой подписке</p>
      </div>

      <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'comparison' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-bold rounded-2xl group">
        Перейти на Премиум <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
      </Button>
      <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'comparison' }); navigate('/'); }} className="w-full text-sm text-muted-foreground text-center">Остаться на бесплатном</button>
    </div>
  );
};

export default PaywallComparison;
