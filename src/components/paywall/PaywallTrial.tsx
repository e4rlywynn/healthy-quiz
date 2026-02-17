import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing } from '@/lib/regionalPricing';
import { ArrowRight, X, Gift, Clock, Shield, CheckCircle2, Star, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const PaywallTrial = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'trial' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background px-6 py-8 max-w-md mx-auto space-y-6 flex flex-col">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'trial' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button></div>

      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-3 flex-1 flex flex-col items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
          <Gift className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">{t('paywall.trial.title', '7 дней бесплатно')}</h1>
        <p className="text-muted-foreground">{t('paywall.trial.subtitle', 'Попробуйте программу восстановления суставов без ограничений. Оплата только через 7 дней.')}</p>

        {/* Timeline */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="bg-card rounded-2xl border border-border p-4 w-full text-left space-y-3">
          <h3 className="text-sm font-bold text-foreground text-center">{t('paywall.trial.timeline', 'Как работает триал:')}</h3>
          {[
            { day: t('paywall.trial.day0', 'Сегодня'), desc: t('paywall.trial.day0Desc', 'Полный доступ ко всем функциям. Оплата не списывается.'), active: true },
            { day: t('paywall.trial.day3', 'День 3'), desc: t('paywall.trial.day3Desc', 'Отслеживайте свой прогресс, получайте онлайн-консультации от ведущих специалистов.'), active: false },
            { day: t('paywall.trial.day7', 'День 7'), desc: t('paywall.trial.day7Desc', 'Решите, продолжать ли. Отмена — в 1 клик из настроек.'), active: false },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${item.active ? 'bg-primary' : 'bg-muted-foreground/30'}`} />
              <div>
                <p className="text-sm font-semibold text-foreground">{item.day}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* What's included */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="space-y-2 w-full text-left">
          {[
            t('paywall.trial.feat1', 'Персональный план восстановления суставов'),
            t('paywall.trial.feat2', 'Чаты с экспертами с 15+ лет опыта'),
            t('paywall.trial.feat3', 'Консультации со специалистами'),
            t('paywall.trial.feat4', 'Контроль лекарств и аналитика'),
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground">{text}</span>
            </div>
          ))}
        </motion.div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {t('paywall.trial.trialDays', '7 дней триала')}</span>
          <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5" /> {t('paywall.trial.cancelEasy', 'Отмена в 1 клик')}</span>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">{t('paywall.trial.then', 'потом')}</p>
          <p className="text-2xl font-bold text-foreground">{pricing.yearly.perDay} / {t('paywall.trial.day', 'день')}</p>
        </div>

        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
          <span className="text-xs text-muted-foreground ml-1">4.9 • 47K+</span>
        </div>

        <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'trial' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-bold rounded-2xl group">
          {t('paywall.trial.cta', 'Начать 7 дней бесплатно')} <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
        <p className="text-[10px] text-muted-foreground flex items-center gap-1"><CreditCard className="w-3 h-3" /> {t('paywall.trial.noCharge', 'Оплата не списывается до окончания триала')}</p>
        <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'trial' }); navigate('/'); }} className="text-sm text-muted-foreground">{t('paywall.notNow', 'Не сейчас')}</button>
      </motion.div>
    </div>
  );
};

export default PaywallTrial;