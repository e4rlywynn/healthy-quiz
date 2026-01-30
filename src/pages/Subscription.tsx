import { PageLayout } from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Crown, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Базовый",
    price: "Бесплатно",
    period: "",
    features: [
      "Трекер приёма лекарств",
      "Базовый трекер активности",
      "Опросы о самочувствии",
      "Доступ к комьюнити",
    ],
    current: true,
  },
  {
    name: "Премиум",
    price: "299 ₽",
    period: "/месяц",
    features: [
      "Всё из базового плана",
      "Онлайн-консультации врачей",
      "Персональные упражнения",
      "Расширенная аналитика",
      "Приоритетная поддержка",
      "Без рекламы",
    ],
    popular: true,
  },
  {
    name: "Годовой",
    price: "2 490 ₽",
    period: "/год",
    features: [
      "Всё из премиум плана",
      "Экономия 30%",
      "Эксклюзивный контент",
      "Ранний доступ к функциям",
    ],
  },
];

const Subscription = () => {
  return (
    <PageLayout title="Подписка">
      <div className="space-y-6">
        {/* Current status */}
        <Card className="p-4 bg-primary/5 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Базовый план</p>
              <p className="text-sm text-muted-foreground">Активен</p>
            </div>
          </div>
        </Card>

        {/* Plans */}
        <div className="space-y-4">
          {plans.map((plan) => (
            <Card 
              key={plan.name} 
              className={`p-5 relative ${plan.popular ? 'border-primary shadow-md' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
                  <Crown className="w-3 h-3" />
                  Популярный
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
                {plan.current && (
                  <span className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">
                    Текущий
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
                variant={plan.current ? "outline" : plan.popular ? "default" : "secondary"}
                disabled={plan.current}
              >
                {plan.current ? "Активен" : "Выбрать план"}
              </Button>
            </Card>
          ))}
        </div>

        {/* Restore purchases */}
        <div className="text-center space-y-2">
          <Button variant="ghost" className="text-sm text-muted-foreground">
            Восстановить покупки
          </Button>
          <p className="text-xs text-muted-foreground px-4">
            Подписка автоматически продлевается. Вы можете отменить её в любое время в настройках App Store.
          </p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Subscription;
