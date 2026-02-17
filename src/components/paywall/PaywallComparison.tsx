import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing } from '@/lib/regionalPricing';
import { ArrowRight, Check, X, Crown, Shield, Star, Video, Activity, Heart, Brain, Users, Pill } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const useFeatures = () => {
  const { t } = useTranslation();
  return [
    { name: t('paywall.comparison.feat1', 'Personal recovery plan'), free: false, premium: true },
    { name: t('paywall.comparison.feat2', 'Expert video analysis'), free: false, premium: true },
    { name: t('paywall.comparison.feat3', 'Basic exercises (5)'), free: true, premium: true },
    { name: t('paywall.comparison.feat4', 'Specialist consultations'), free: false, premium: true },
    { name: t('paywall.comparison.feat5', 'Medication control'), free: false, premium: true },
    { name: t('paywall.comparison.feat6', 'Progress analytics'), free: 'limited' as const, premium: true },
    { name: t('paywall.comparison.feat7', 'Nutrition recommendations'), free: false, premium: true },
    { name: t('paywall.comparison.feat8', 'Support community'), free: 'limited' as const, premium: true },
  ];
};

const PaywallComparison = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);

  const features = useFeatures();

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'comparison' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  return (
    <div className="min-h-screen bg-background px-6 py-8 max-w-md mx-auto space-y-5">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'comparison' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button></div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <Crown className="w-10 h-10 text-primary mx-auto mb-2" />
        <h1 className="text-2xl font-bold text-foreground">{t('paywall.comparison.title', 'Бесплатно vs Премиум')}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t('paywall.comparison.subtitle', 'Получите максимум от программы восстановления')}</p>
      </motion.div>

      <div className="rounded-2xl border border-border overflow-hidden">
        <div className="grid grid-cols-[1fr_70px_70px] bg-muted/50 p-3 text-center text-xs font-medium text-muted-foreground">
          <span></span><span>{t('paywall.comparison.free', 'Бесплатно')}</span><span className="text-primary font-bold">{t('paywall.comparison.premium', 'Премиум')}</span>
        </div>
        {features.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05 }} className="grid grid-cols-[1fr_70px_70px] p-3 border-t border-border items-center">
            <span className="text-xs text-foreground">{f.name}</span>
            <div className="flex justify-center">
              {f.free === true ? <Check className="w-4 h-4 text-muted-foreground/40" /> : f.free === 'limited' ? <span className="text-[10px] text-muted-foreground">~</span> : <X className="w-4 h-4 text-muted-foreground/20" />}
            </div>
            <div className="flex justify-center"><Check className="w-4 h-4 text-primary" /></div>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="grid grid-cols-3 gap-2">
        {[
          { value: '94%', label: t('paywall.comparison.stat1', 'довольны') },
          { value: '47K+', label: t('paywall.comparison.stat2', 'пользователей') },
          { value: '4.9★', label: t('paywall.comparison.stat3', 'рейтинг') },
        ].map((s, i) => (
          <div key={i} className="bg-primary/5 rounded-lg border border-primary/20 p-2 text-center">
            <p className="text-sm font-bold text-primary">{s.value}</p>
            <p className="text-[10px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </motion.div>

      <div className="text-center">
        <p className="text-3xl font-bold text-foreground">{pricing.yearly.perDay}</p>
        <p className="text-sm text-muted-foreground">{t('paywall.comparison.priceNote', 'в день при годовой подписке • 7 дней бесплатно')}</p>
      </div>

      <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'comparison' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-bold rounded-2xl group">
        {t('paywall.comparison.cta', 'Перейти на Премиум')} <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
      </Button>
      <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> {t('paywall.guarantee30', '30 дней гарантия')}</span>
      </div>
      <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'comparison' }); navigate('/'); }} className="w-full text-sm text-muted-foreground text-center">{t('paywall.comparison.stayFree', 'Остаться на бесплатном')}</button>
    </div>
  );
};

export default PaywallComparison;