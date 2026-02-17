import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { Heart, ArrowRight, Check, Star, Shield, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

const PaywallSoft = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);

  useEffect(() => {
    trackEvent('paywall_view', { ab_variant: 'soft' });
    localStorage.setItem('paywall_visited', 'true');
  }, []);

  const handleSubscribe = () => {
    trackEvent('paywall_subscribe', { ab_variant: 'soft' });
    navigate('/subscription');
  };

  const benefits = [
    t('paywall.soft.benefit1', 'Консультации врачей без ожидания'),
    t('paywall.soft.benefit2', 'Умные напоминания о лекарствах'),
    t('paywall.soft.benefit3', 'Персональные программы тренировок'),
    t('paywall.soft.benefit4', 'Детальная аналитика здоровья'),
    t('paywall.soft.benefit5', 'Поддержка сообщества экспертов'),
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/3 via-background to-background">
      <div className="px-6 py-8 max-w-md mx-auto space-y-8">
        {/* Close */}
        <div className="flex justify-end">
          <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'soft' }); navigate('/'); }} className="p-2">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-pink-100 to-primary/20 dark:from-pink-900/30 dark:to-primary/20 flex items-center justify-center">
            <Heart className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground leading-tight">
            {t('paywall.soft.title', 'Ваше здоровье заслуживает внимания')}
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            {t('paywall.soft.subtitle', 'Попробуйте Премиум бесплатно в течение 7 дней. Без обязательств — отмените в любой момент.')}
          </p>
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="flex items-center gap-3 bg-card rounded-xl p-3 border border-border"
            >
              <Check className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground">{b}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Price */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <Card className="p-5 text-center border-primary/20 bg-primary/5">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs text-muted-foreground mb-3">{t('paywall.soft.ratingInfo', '4.9 из 5 • 50 000+ пользователей')}</p>
            <p className="text-sm text-muted-foreground">{t('paywall.soft.from', 'от')}</p>
            <p className="text-3xl font-bold text-foreground">{pricing.yearly.perDay}</p>
            <p className="text-sm text-muted-foreground mt-1">{t('paywall.soft.yearlyNote', 'при годовой подписке')}</p>
          </Card>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="space-y-4"
        >
          <Button
            onClick={handleSubscribe}
            className="w-full h-14 text-base font-semibold rounded-2xl group"
          >
            {t('paywall.soft.cta', 'Попробовать 7 дней бесплатно')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>

          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Shield className="w-3 h-3" />
            {t('paywall.soft.guaranteeCancel', 'Гарантия возврата 30 дней • Отмена в любой момент')}
          </div>

          <button
            onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'soft' }); navigate('/'); }}
            className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors text-center"
          >
            {t('paywall.soft.later', 'Может быть позже')}
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default PaywallSoft;
