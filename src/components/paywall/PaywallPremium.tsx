import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { ArrowRight, X, Crown, Sparkles, Gem, Star, Shield, Video, Activity, CheckCircle2, Users, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const PaywallPremium = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region, doctor } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'premium' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white px-6 py-8 max-w-md mx-auto space-y-5">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'premium' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-white/50" /></button></div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-2">
        <Crown className="w-12 h-12 text-amber-400 mx-auto" />
        <h1 className="text-3xl font-bold">{t('paywall.premium.title', 'Премиум доступ')}</h1>
        <p className="text-white/60">{t('paywall.premium.subtitle', 'Для тех, кто серьёзно относится к восстановлению суставов')}</p>
      </motion.div>

      {/* Expert card */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="bg-white/5 rounded-2xl border border-white/10 p-4 flex items-center gap-3">
        <img src={doctor.image} alt="" className="w-14 h-14 rounded-xl object-cover border-2 border-amber-400/30" />
        <div>
          <p className="text-sm font-bold">{doctor.name}</p>
          <p className="text-xs text-white/50">{doctor.title}</p>
          <div className="flex gap-0.5 mt-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}<span className="text-[10px] text-white/40 ml-1">47K+</span></div>
        </div>
      </motion.div>

      {/* Premium features */}
      <div className="space-y-2.5">
        {[
          { icon: Video, text: t('paywall.premium.feat1', 'Персональные рекомендации от эксперта с разбором вашей ситуации') },
          { icon: Brain, text: t('paywall.premium.feat2', 'Индивидуальный план восстановления, адаптированный под вас') },
          { icon: Activity, text: t('paywall.premium.feat3', '50+ упражнений с пошаговыми инструкциями') },
          { icon: Gem, text: t('paywall.premium.feat4', 'VIP-консультации со специалистами без очереди') },
          { icon: Sparkles, text: t('paywall.premium.feat5', 'Аналитика здоровья с рекомендациями по питанию') },
          { icon: Users, text: t('paywall.premium.feat6', 'Приоритетная поддержка и закрытое сообщество') },
        ].map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.07 }} className="flex items-start gap-3 bg-white/5 rounded-xl border border-white/10 p-3.5">
            <f.icon className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-white/90">{f.text}</span>
          </motion.div>
        ))}
      </div>

      <div className="text-center pt-2">
        <p className="text-sm text-white/40 line-through">{fmt(pricing.yearly.originalPrice)}/{t('paywall.perYear', 'год')}</p>
        <p className="text-4xl font-bold text-white">{fmt(pricing.yearly.price)}<span className="text-base text-white/50">/{t('paywall.perYear', 'год')}</span></p>
        <p className="text-amber-400 text-sm font-medium">{pricing.yearly.perDay} • {t('paywall.premium.trial', '7 дней бесплатно')}</p>
      </div>

      <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'premium' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-bold rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white group">
        {t('paywall.premium.cta', 'Получить Премиум доступ')} <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
      </Button>
      <div className="flex items-center justify-center gap-3 text-xs text-white/40">
        <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> {t('paywall.guarantee30', '30 дней гарантия')}</span>
        <span>•</span>
        <span>{t('paywall.cancelAnytime', 'Отмена в 1 клик')}</span>
      </div>
      <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'premium' }); navigate('/'); }} className="w-full text-sm text-white/40 text-center">{t('paywall.skip', 'Пропустить')}</button>
    </div>
  );
};

export default PaywallPremium;