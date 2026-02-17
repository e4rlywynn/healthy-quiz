import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
import { ArrowRight, Shield, CheckCircle2, X, RefreshCw, Star, Lock, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const PaywallGuarantee = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'guarantee' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  return (
    <div className="min-h-screen bg-background px-6 py-8 max-w-md mx-auto space-y-5">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'guarantee' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button></div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-3">
        <Shield className="w-16 h-16 text-primary mx-auto" />
        <h1 className="text-2xl font-bold text-foreground">{t('paywall.guarantee.title', '100% гарантия возврата денег')}</h1>
        <p className="text-muted-foreground">{t('paywall.guarantee.subtitle', 'Если не увидите результат за 30 дней — вернём деньги без вопросов. Ваш риск = 0.')}</p>
      </motion.div>

      {/* Guarantee steps */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-primary/5 rounded-2xl border border-primary/20 p-5 space-y-3">
        {[
          { icon: '🎁', title: t('paywall.guarantee.step1Title', '7 дней бесплатно'), desc: t('paywall.guarantee.step1Desc', 'Полный доступ ко всем функциям без оплаты') },
          { icon: '🔄', title: t('paywall.guarantee.step2Title', 'Отмена в 1 клик'), desc: t('paywall.guarantee.step2Desc', 'Отмените подписку в любой момент из настроек') },
          { icon: '🛡️', title: t('paywall.guarantee.step3Title', '30 дней гарантия возврата'), desc: t('paywall.guarantee.step3Desc', 'Если не довольны — полный возврат средств, без объяснений') },
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="text-xl">{item.icon}</span>
            <div>
              <p className="text-sm font-bold text-foreground">{item.title}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* What you get */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="space-y-2">
        <h3 className="text-sm font-bold text-foreground">{t('paywall.guarantee.includesTitle', 'Что входит в подписку:')}</h3>
        {[
          t('paywall.guarantee.feat1', 'Персональный план восстановления суставов'),
          t('paywall.guarantee.feat2', 'Видео-анализ от эксперта с 15+ лет опыта'),
          t('paywall.guarantee.feat3', 'Онлайн-консультации со специалистами'),
          t('paywall.guarantee.feat4', 'Контроль лекарств и аналитика прогресса'),
          t('paywall.guarantee.feat5', 'Сообщество 47K+ единомышленников'),
        ].map((text, i) => (
          <div key={i} className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-sm text-foreground">{text}</span>
          </div>
        ))}
      </motion.div>

      <div className="text-center">
        <p className="text-sm text-muted-foreground line-through">{fmt(pricing.yearly.originalPrice)}/{t('paywall.perYear', 'год')}</p>
        <p className="text-4xl font-bold text-foreground">{fmt(pricing.yearly.price)}<span className="text-base text-muted-foreground">/{t('paywall.perYear', 'год')}</span></p>
        <p className="text-primary text-sm font-medium">{pricing.yearly.perDay}</p>
      </div>

      <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'guarantee' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-bold rounded-2xl group">
        {t('paywall.guarantee.cta', 'Начать без риска')} <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
      </Button>

      <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3" /> {t('paywall.guarantee.refund', 'Возврат 30 дней')}</span>
        <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> {t('paywall.guarantee.secure', 'Безопасная оплата')}</span>
      </div>
      <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'guarantee' }); navigate('/'); }} className="w-full text-sm text-muted-foreground text-center">{t('paywall.skip', 'Пропустить')}</button>
    </div>
  );
};

export default PaywallGuarantee;