import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { ArrowRight, Shield, CheckCircle2, X, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const PaywallGuarantee = () => {
  const navigate = useNavigate();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'guarantee' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  return (
    <div className="min-h-screen bg-background px-6 py-8 max-w-md mx-auto space-y-6">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'guarantee' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button></div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-3">
        <Shield className="w-16 h-16 text-primary mx-auto" />
        <h1 className="text-2xl font-bold text-foreground">100% гарантия возврата</h1>
        <p className="text-muted-foreground">Если не увидите результат за 30 дней — вернём деньги без вопросов</p>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-primary/5 rounded-2xl border border-primary/20 p-5 space-y-3">
        {['7 дней бесплатно', 'Отмена в 1 клик', '30 дней гарантия возврата'].map((text, i) => (
          <div key={i} className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
            <span className="text-sm text-foreground">{text}</span>
          </div>
        ))}
      </motion.div>

      <div className="text-center">
        <p className="text-sm text-muted-foreground line-through">{fmt(pricing.yearly.originalPrice)}/год</p>
        <p className="text-4xl font-bold text-foreground">{fmt(pricing.yearly.price)}<span className="text-base text-muted-foreground">/год</span></p>
        <p className="text-primary text-sm">{pricing.yearly.perDay}</p>
      </div>

      <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'guarantee' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-bold rounded-2xl group">
        Начать без риска <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
      </Button>
      <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
        <RefreshCw className="w-3 h-3" /> Гарантия возврата 30 дней
      </div>
      <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'guarantee' }); navigate('/'); }} className="w-full text-sm text-muted-foreground text-center">Пропустить</button>
    </div>
  );
};

export default PaywallGuarantee;
