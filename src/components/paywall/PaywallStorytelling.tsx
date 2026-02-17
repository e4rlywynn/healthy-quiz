import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { ArrowRight, Quote, Star, Shield, X, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

const PaywallStorytelling = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);

  useEffect(() => {
    trackEvent('paywall_view', { ab_variant: 'storytelling' });
    localStorage.setItem('paywall_visited', 'true');
  }, []);

  const handleSubscribe = () => {
    trackEvent('paywall_subscribe', { ab_variant: 'storytelling' });
    navigate('/subscription');
  };

  const timeline = [
    { day: t('paywall.storytelling.day1', 'День 1'), text: t('paywall.storytelling.day1Text', 'Получите персональный план и начните первые упражнения'), emoji: '🎯' },
    { day: t('paywall.storytelling.week1', 'Неделя 1'), text: t('paywall.storytelling.week1Text', 'Почувствуете снижение скованности по утрам'), emoji: '🌅' },
    { day: t('paywall.storytelling.week2', 'Неделя 2'), text: t('paywall.storytelling.week2Text', 'Заметное уменьшение болевых ощущений'), emoji: '📉' },
    { day: t('paywall.storytelling.month1', 'Месяц 1'), text: t('paywall.storytelling.month1Text', 'Полноценное восстановление подвижности'), emoji: '🏃' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="px-6 py-8 max-w-md mx-auto space-y-8">
        {/* Close */}
        <div className="flex justify-end">
          <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'storytelling' }); navigate('/'); }} className="p-2">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Story intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <Card className="p-5 border-primary/20 bg-primary/5">
            <Quote className="w-8 h-8 text-primary/40 mb-2" />
            <p className="text-foreground leading-relaxed italic">
              {t('paywall.storytelling.quote', '«Я думала, что боль в суставах — это навсегда. Через 3 недели с персональным планом я впервые за годы прошла 5 км без остановки»')}
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-sm">
                {t('paywall.storytelling.quoteAvatar', 'МК')}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{t('paywall.storytelling.quoteName', 'Мария К., 54 года')}</p>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <Badge className="ml-auto text-[10px] bg-primary/10 text-primary border-0">
                <CheckCircle2 className="w-3 h-3 mr-1" /> {t('paywall.storytelling.verified', 'Реальный отзыв')}
              </Badge>
            </div>
          </Card>
        </motion.div>

        {/* Your journey */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-bold text-foreground text-center">{t('paywall.storytelling.journeyTitle', 'Ваш путь к здоровью')}</h2>
          <div className="space-y-4 relative">
            <div className="absolute left-5 top-6 bottom-6 w-0.5 bg-gradient-to-b from-primary to-primary/20" />
            {timeline.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.15 }}
                className="flex items-start gap-4 relative"
              >
                <div className="w-10 h-10 rounded-full bg-card border-2 border-primary flex items-center justify-center text-lg z-10 flex-shrink-0">
                  {step.emoji}
                </div>
                <div className="pt-1">
                  <p className="font-semibold text-foreground text-sm">{step.day}</p>
                  <p className="text-sm text-muted-foreground">{step.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Price */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center space-y-3"
        >
          <p className="text-sm text-muted-foreground">{t('paywall.storytelling.startSuccess', 'Начните свою историю успеха')}</p>
          <p className="text-sm text-muted-foreground line-through">{fmt(pricing.yearly.originalPrice)}/{t('paywall.perYear', 'год')}</p>
          <p className="text-4xl font-bold text-foreground">{fmt(pricing.yearly.price)}<span className="text-base font-normal text-muted-foreground">/{t('paywall.perYear', 'год')}</span></p>
          <p className="text-primary text-sm font-medium">{pricing.yearly.perDay} — {t('paywall.storytelling.cheaperCoffee', 'дешевле чашки кофе')}</p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="space-y-4"
        >
          <Button
            onClick={handleSubscribe}
            className="w-full h-14 text-base font-semibold rounded-2xl shadow-lg shadow-primary/25 group"
          >
            {t('paywall.storytelling.cta', 'Начать свой путь')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Shield className="w-3 h-3" /> {t('paywall.storytelling.trialCancel', '7 дней бесплатно • Отмена в любой момент')}
          </div>
          <button
            onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'storytelling' }); navigate('/'); }}
            className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors text-center"
          >
            {t('paywall.skip', 'Пропустить')}
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default PaywallStorytelling;
