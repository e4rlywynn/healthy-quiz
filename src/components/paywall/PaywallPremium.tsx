import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { ArrowRight, X, Crown, Sparkles, Gem, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const PaywallPremium = () => {
  const navigate = useNavigate();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'premium' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white px-6 py-8 max-w-md mx-auto space-y-6">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'premium' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-white/50" /></button></div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-3">
        <Crown className="w-12 h-12 text-amber-400 mx-auto" />
        <h1 className="text-3xl font-bold">Эксклюзивный доступ</h1>
        <p className="text-white/60">Для тех, кто серьёзно относится к здоровью</p>
      </motion.div>

      <div className="space-y-3">
        {[{ icon: Sparkles, text: 'Персональный AI-ассистент' }, { icon: Gem, text: 'VIP-консультации специалистов' }, { icon: Star, text: 'Приоритетная поддержка 24/7' }].map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="flex items-center gap-3 bg-white/5 rounded-xl border border-white/10 p-4">
            <f.icon className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <span className="text-sm">{f.text}</span>
          </motion.div>
        ))}
      </div>

      <div className="text-center pt-4">
        <p className="text-sm text-white/40 line-through">{fmt(pricing.yearly.originalPrice)}/год</p>
        <p className="text-4xl font-bold text-white">{fmt(pricing.yearly.price)}<span className="text-base text-white/50">/год</span></p>
        <p className="text-amber-400 text-sm">{pricing.yearly.perDay}</p>
      </div>

      <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'premium' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-bold rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white group">
        Получить доступ <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
      </Button>
      <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'premium' }); navigate('/'); }} className="w-full text-sm text-white/40 text-center">Пропустить</button>
    </div>
  );
};

export default PaywallPremium;
