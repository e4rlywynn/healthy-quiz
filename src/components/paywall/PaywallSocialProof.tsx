import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { ArrowRight, Star, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import { useTranslation } from 'react-i18next';

const PaywallSocialProof = () => {
  const navigate = useNavigate();
  const { region } = useRegion();
  const { i18n } = useTranslation();
  const pricing = getRegionalPricing(region);

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'social_proof' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  const reviews = [
    { name: 'Анна К.', text: 'Наконец-то приложение, которое реально помогает!', rating: 5 },
    { name: 'Дмитрий П.', text: 'За месяц боли ушли. Рекомендую!', rating: 5 },
    { name: 'Елена В.', text: 'Лучшие деньги, что я потратила на здоровье.', rating: 5 },
  ];

  return (
    <div className="min-h-screen bg-background px-6 py-8 max-w-md mx-auto space-y-6">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'social_proof' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button></div>
      <div className="text-center space-y-2">
        <Sparkles className="w-8 h-8 text-primary mx-auto" />
        <h1 className="text-2xl font-bold text-foreground">50 000+ довольных пользователей</h1>
      </div>
      <div className="space-y-3">
        {reviews.map((r, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-3 mb-2">
              <img src={getTestimonialAvatar(i18n.language, i)} alt="" className="w-9 h-9 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold text-foreground">{r.name}</p>
                <div className="flex gap-0.5">{[...Array(r.rating)].map((_, j) => <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />)}</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">"{r.text}"</p>
          </motion.div>
        ))}
      </div>
      <div className="text-center">
        <p className="text-sm text-muted-foreground">от</p>
        <p className="text-3xl font-bold text-foreground">{pricing.yearly.perDay}</p>
      </div>
      <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'social_proof' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-bold rounded-2xl group">
        Присоединиться <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
      </Button>
      <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'social_proof' }); navigate('/'); }} className="w-full text-sm text-muted-foreground text-center">Может позже</button>
    </div>
  );
};

export default PaywallSocialProof;
