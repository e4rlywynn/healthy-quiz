import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { ArrowRight, X, Sparkles, CheckCircle2, Shield, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const PaywallMinimalist = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'minimalist' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 py-8">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'minimalist' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button></div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-sm mx-auto flex-1 flex flex-col items-center justify-center text-center space-y-6">
        <Sparkles className="w-14 h-14 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">{t('paywall.minimalist.title', 'Раскройте полный потенциал')}</h1>
        <p className="text-muted-foreground">{t('paywall.minimalist.subtitle', 'Персональный план восстановления суставов, онлайн-консультации и контроль прогресса — всё в одном месте.')}</p>

        <div className="space-y-2 text-left w-full">
          {[
            t('paywall.minimalist.feat1', 'Индивидуальный план упражнений и питания'),
            t('paywall.minimalist.feat2', 'Персональная консультация от экспертов с 15+ лет опыта'),
            t('paywall.minimalist.feat3', 'Контроль лекарств с напоминаниями'),
            t('paywall.minimalist.feat4', 'Аналитика здоровья и отслеживание прогресса'),
            t('paywall.minimalist.feat5', 'Сообщество 47K+ единомышленников'),
          ].map((text, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.08 }} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground">{text}</span>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
          <span className="text-xs text-muted-foreground ml-1">4.9 • 47K+ {t('paywall.minimalist.users', 'пользователей')}</span>
        </div>

        <div>
          <p className="text-sm text-muted-foreground line-through">{fmt(pricing.yearly.originalPrice)}/{t('paywall.perYear', 'год')}</p>
          <p className="text-4xl font-bold text-foreground mt-1">{pricing.yearly.perDay}</p>
          <p className="text-sm text-muted-foreground">{t('paywall.minimalist.perDay', 'в день • 7 дней бесплатно')}</p>
        </div>

        <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'minimalist' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-semibold rounded-2xl group">
          {t('paywall.minimalist.cta', 'Попробовать 7 дней бесплатно')} <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
        <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> {t('paywall.guarantee30', '30 дней гарантия')}</span>
        </div>
        <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'minimalist' }); navigate('/'); }} className="text-sm text-muted-foreground">{t('paywall.notNow', 'Не сейчас')}</button>
      </motion.div>
    </div>
  );
};

export default PaywallMinimalist;