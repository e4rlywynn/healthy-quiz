import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { PageLayout } from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Crown, Sparkles, Loader2 } from "lucide-react";
import { useRegion } from "@/hooks/useRegion";
import { getRegionalPricing, formatPrice } from "@/lib/regionalPricing";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

const Subscription = () => {
  const { t } = useTranslation();
  const { region } = useRegion();
  const { user } = useAuth();
  const pricing = getRegionalPricing(region);
  const [hasPremium, setHasPremium] = useState(false);
  const [activePlan, setActivePlan] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    supabase
      .from('subscriptions')
      .select('plan, status, expires_at')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .maybeSingle()
      .then(({ data }) => {
        if (data && new Date(data.expires_at) > new Date()) {
          setHasPremium(true);
          setActivePlan(data.plan);
        }
        setLoading(false);
      });
  }, [user]);

  const isPlanActive = (planKey: string) => {
    if (!hasPremium) return planKey === 'basic';
    if (planKey === 'basic') return false;
    if (planKey === 'monthly') return activePlan === 'monthly';
    if (planKey === 'yearly') return ['yearly', 'lifetime'].includes(activePlan || '');
    return false;
  };

  const plans = [
    {
      key: 'basic',
      name: t('subscription.basic', 'Базовый'),
      price: t('subscription.free', 'Бесплатно'),
      period: "",
      features: [
        t('subscription.feature_medicine', 'Трекер приёма лекарств'),
        t('subscription.feature_activity', 'Базовый трекер активности'),
        t('subscription.feature_wellbeing', 'Опросы о самочувствии'),
        t('subscription.feature_community', 'Доступ к комьюнити'),
      ],
    },
    {
      key: 'monthly',
      name: t('subscription.premium', 'Премиум'),
      price: formatPrice(pricing.monthly.price, pricing.currencySymbol, pricing.currency),
      period: `/${t('subscription.month', 'месяц')}`,
      features: [
        t('subscription.feature_all_basic', 'Всё из базового плана'),
        t('subscription.feature_consultations', 'Онлайн-консультации врачей'),
        t('subscription.feature_exercises', 'Персональные упражнения'),
        t('subscription.feature_analytics', 'Расширенная аналитика'),
        t('subscription.feature_support', 'Приоритетная поддержка'),
        t('subscription.feature_no_ads', 'Без рекламы'),
      ],
      popular: true,
    },
    {
      key: 'yearly',
      name: t('subscription.yearly', 'Годовой'),
      price: formatPrice(pricing.yearly.price, pricing.currencySymbol, pricing.currency),
      period: `/${t('subscription.year', 'год')}`,
      features: [
        t('subscription.feature_all_premium', 'Всё из премиум плана'),
        t('subscription.feature_savings', `Экономия ${Math.round((1 - pricing.yearly.price / (pricing.monthly.price * 12)) * 100)}%`),
        t('subscription.feature_exclusive', 'Эксклюзивный контент'),
        t('subscription.feature_early_access', 'Ранний доступ к функциям'),
      ],
    },
  ];

  if (loading) {
    return (
      <PageLayout title={t('nav.subscription', 'Подписка')}>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title={t('nav.subscription', 'Подписка')}>
      <div className="space-y-6">
        {/* Current status */}
        <Card className="p-4 bg-primary/5 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              {hasPremium ? <Crown className="w-5 h-5 text-primary" /> : <Sparkles className="w-5 h-5 text-primary" />}
            </div>
            <div>
              <p className="font-medium text-foreground">
                {hasPremium
                  ? t('subscription.premium_plan', 'Премиум план')
                  : t('subscription.basic_plan', 'Базовый план')}
              </p>
              <p className="text-sm text-muted-foreground">{t('subscription.active', 'Активен')}</p>
            </div>
          </div>
        </Card>

        {/* Plans */}
        <div className="space-y-4">
          {plans.map((plan) => {
            const isActive = isPlanActive(plan.key);
            return (
              <Card 
                key={plan.key} 
                className={`p-5 relative ${plan.popular ? 'border-primary shadow-md' : ''} ${isActive ? 'ring-2 ring-primary' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
                    <Crown className="w-3 h-3" />
                    {t('subscription.popular', 'Популярный')}
                  </div>
                )}
                
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-display font-bold text-lg text-foreground">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-foreground">{plan.price}</span>
                      <span className="text-muted-foreground text-sm">{plan.period}</span>
                    </div>
                  </div>
                  {isActive && (
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                      {t('subscription.current', 'Текущий')}
                    </span>
                  )}
                </div>

                <ul className="space-y-2 mb-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-health-activity shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className="w-full" 
                  variant={isActive ? "outline" : plan.popular ? "default" : "secondary"}
                  disabled={isActive}
                >
                  {isActive ? t('subscription.active', 'Активен') : t('subscription.choose_plan', 'Выбрать план')}
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Restore purchases */}
        <div className="text-center space-y-2">
          <Button variant="ghost" className="text-sm text-muted-foreground">
            {t('subscription.restore', 'Восстановить покупки')}
          </Button>
          <p className="text-xs text-muted-foreground px-4">
            {t('subscription.auto_renew', 'Подписка автоматически продлевается. Вы можете отменить её в любое время в настройках App Store.')}
          </p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Subscription;
