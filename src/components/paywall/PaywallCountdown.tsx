import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { Timer, ArrowRight, X, Zap, CheckCircle2, Shield, Star, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const PaywallCountdown = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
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
    <div className="min-h-screen bg-background px-6 py-8 max-w-md mx-auto flex flex-col">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'countdown' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button></div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-5">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-2">
          <Zap className="w-12 h-12 text-primary mx-auto" />
          <h1 className="text-2xl font-bold text-foreground">{t('paywall.countdown.title', 'Специальное предложение')}</h1>
          <p className="text-sm text-muted-foreground">{t('paywall.countdown.subtitle', 'Получите полный доступ к программе восстановления со скидкой 45%')}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-destructive/10 border border-destructive/20 rounded-2xl p-5 text-center w-full">
          <Timer className="w-6 h-6 text-destructive mx-auto mb-2 animate-pulse" />
          <p className="text-4xl font-mono font-bold text-foreground">{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}</p>
          <p className="text-sm text-muted-foreground mt-1">{t('paywall.countdown.expires', 'до окончания скидки')}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="space-y-2 w-full">
          {[
            t('paywall.countdown.feat1', 'Персональный план упражнений и питания'),
            t('paywall.countdown.feat2', 'Онлайн-консультации с экспертами'),
            t('paywall.countdown.feat3', 'Контроль лекарств и напоминания'),
            t('paywall.countdown.feat4', 'Аналитика прогресса и здоровья'),
            t('paywall.countdown.feat5', 'Доступ к сообществу поддержки'),
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground">{text}</span>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-center">
          <p className="text-sm text-muted-foreground line-through">{fmt(pricing.yearly.originalPrice)}/{t('paywall.perYear', 'год')}</p>
          <p className="text-4xl font-bold text-foreground">{fmt(pricing.yearly.price)}<span className="text-base text-muted-foreground">/{t('paywall.perYear', 'год')}</span></p>
          <p className="text-primary text-sm font-medium">{pricing.yearly.perDay}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="flex items-center gap-1 text-xs text-muted-foreground">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
          <span className="ml-1">47K+ {t('paywall.countdown.users', 'пользователей')}</span>
        </motion.div>

        <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'countdown' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-bold rounded-2xl group">
          {t('paywall.countdown.cta', 'Получить скидку')} <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
        <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> {t('paywall.countdown.guarantee', '30 дней гарантия')}</span>
          <span>•</span>
          <span>{t('paywall.countdown.cancel', 'Отмена в 1 клик')}</span>
        </div>
        <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'countdown' }); navigate('/'); }} className="text-sm text-muted-foreground">{t('paywall.skip', 'Пропустить')}</button>
      </div>
    </div>
  );
};

export default PaywallCountdown;