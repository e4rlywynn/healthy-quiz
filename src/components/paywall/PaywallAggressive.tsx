import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { Crown, Timer, ArrowRight, Check, X, Zap, Shield, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const PaywallAggressive = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });

  useEffect(() => {
    trackEvent('paywall_view', { ab_variant: 'aggressive' });
    localStorage.setItem('paywall_visited', 'true');
  }, []);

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

  const handleSubscribe = () => {
    trackEvent('paywall_subscribe', { ab_variant: 'aggressive' });
    navigate('/subscription');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-950/20 via-background to-background">
      {/* Urgency Banner */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white py-3 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-center gap-3 text-sm">
          <Timer className="w-5 h-5 animate-pulse" />
          <span className="font-bold">{t('paywall.aggressive.lastChance', 'ПОСЛЕДНИЙ ШАНС!')}</span>
          <span className="font-mono text-lg font-bold">
            {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="px-4 py-6 max-w-lg mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <button onClick={() => navigate('/')} className="p-2">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
          <Badge className="bg-red-500 text-white border-0 animate-pulse">{t('paywall.aggressive.discountBadge', 'Скидка 60%')}</Badge>
        </div>

        {/* Hero */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-xl shadow-red-500/30">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-foreground">
            {t('paywall.aggressive.title', 'Не упустите')} <span className="text-red-500">{t('paywall.aggressive.titleHighlight', '60% скидку!')}</span>
          </h1>
          <p className="text-muted-foreground">
            {t('paywall.aggressive.subtitle', 'Ваш персональный план готов. Начните прямо сейчас или потеряете скидку навсегда.')}
          </p>
        </div>

        {/* What you lose */}
        <Card className="p-4 border-2 border-red-300 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20">
          <h3 className="font-bold text-foreground mb-3 text-sm">❌ {t('paywall.aggressive.loseTitle', 'Без Премиума вы потеряете:')}</h3>
          <div className="space-y-2">
            {[
              t('paywall.aggressive.lose1', 'Персональные консультации врачей'),
              t('paywall.aggressive.lose2', 'Умный контроль лекарств'),
              t('paywall.aggressive.lose3', 'Персональный план тренировок'),
              t('paywall.aggressive.lose4', 'Аналитику здоровья')
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <X className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span className="text-muted-foreground line-through">{item}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Price */}
        <Card className="p-6 border-2 border-primary bg-gradient-to-br from-primary/5 to-transparent text-center">
          <Badge className="bg-gradient-to-r from-red-500 to-orange-500 text-white border-0 mb-3">
            🔥 {t('paywall.aggressive.onlyNow', 'Только сейчас')}
          </Badge>
          <p className="text-sm text-muted-foreground line-through">{fmt(pricing.yearly.originalPrice)}/{t('paywall.perYear', 'год')}</p>
          <p className="text-4xl font-black text-foreground mt-1">{fmt(pricing.yearly.price)}<span className="text-base font-normal text-muted-foreground">/{t('paywall.perYear', 'год')}</span></p>
          <p className="text-sm text-primary mt-1">{pricing.yearly.perDay}</p>
        </Card>

        {/* CTA */}
        <Button
          onClick={handleSubscribe}
          className="w-full h-14 text-lg font-bold bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 rounded-2xl shadow-xl shadow-red-500/30 group"
        >
          {t('paywall.aggressive.cta', 'Получить скидку 60%')}
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>

        <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> {t('paywall.aggressive.trialDays', '7 дней бесплатно')}</span>
          <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> {t('paywall.aggressive.cancelAnytime', 'Отмена в любой момент')}</span>
        </div>

        <button
          onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'aggressive' }); navigate('/'); }}
          className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors text-center"
        >
          {t('paywall.aggressive.continueWithout', 'Продолжить без скидки →')}
        </button>
      </div>
    </div>
  );
};

export default PaywallAggressive;
