import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { Timer, ArrowRight, X, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PaywallCountdown = () => {
  const navigate = useNavigate();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);
  const [timeLeft, setTimeLeft] = useState({ minutes: 9, seconds: 59 });

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'countdown' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { minutes: prev.minutes - 1, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'countdown' }); navigate('/'); }} className="absolute top-4 right-4 p-2"><X className="w-5 h-5 text-muted-foreground" /></button>
      <Zap className="w-12 h-12 text-primary mb-4" />
      <h1 className="text-2xl font-bold text-foreground text-center mb-2">Специальное предложение</h1>
      <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-6 text-center mb-6">
        <Timer className="w-6 h-6 text-destructive mx-auto mb-2 animate-pulse" />
        <p className="text-4xl font-mono font-bold text-foreground">{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}</p>
        <p className="text-sm text-muted-foreground mt-1">до окончания скидки</p>
      </div>
      <p className="text-sm text-muted-foreground line-through">{fmt(pricing.yearly.originalPrice)}/год</p>
      <p className="text-4xl font-bold text-foreground">{fmt(pricing.yearly.price)}<span className="text-base text-muted-foreground">/год</span></p>
      <p className="text-primary text-sm mb-6">{pricing.yearly.perDay}</p>
      <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'countdown' }); navigate('/subscription'); }} className="w-full max-w-sm h-14 text-lg font-bold rounded-2xl group">
        Получить скидку <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
      </Button>
      <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'countdown' }); navigate('/'); }} className="mt-4 text-sm text-muted-foreground">Пропустить</button>
    </div>
  );
};

export default PaywallCountdown;
