import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Pill, 
  Stethoscope, 
  Activity, 
  Heart, 
  Dumbbell, 
  Users,
  Check,
  Crown,
  Sparkles,
  TrendingUp,
  Bell,
  Shield,
  X,
  Star,
  Clock,
  Zap,
  Gift,
  ChevronRight,
  BadgeCheck,
  Lock,
  AlertCircle,
  Timer,
  ArrowRight,
  Quote
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const Paywall = () => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "yearly">("yearly");
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 47, seconds: 33 });
  const [showExitIntent, setShowExitIntent] = useState(false);

  // Countdown timer for urgency
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const testimonials = [
    {
      name: "Анна М.",
      avatar: "АМ",
      rating: 5,
      text: "За 2 месяца сбросила 8 кг! Трекер активности и консультации диетолога — это то, что мне было нужно.",
      result: "-8 кг за 2 месяца"
    },
    {
      name: "Дмитрий К.",
      avatar: "ДК",
      rating: 5,
      text: "Наконец-то не пропускаю приём лекарств. Напоминания работают идеально, врач доволен моими анализами!",
      result: "100% соблюдение курса"
    },
    {
      name: "Елена С.",
      avatar: "ЕС",
      rating: 5,
      text: "Консультация с кардиологом за 15 минут вместо 3-х часов в поликлинике. Это бесценно!",
      result: "Экономия 3+ часов"
    }
  ];

  const painPoints = [
    { icon: AlertCircle, text: "Забываете принимать лекарства вовремя?", color: "text-red-500" },
    { icon: Clock, text: "Нет времени на походы к врачам?", color: "text-orange-500" },
    { icon: TrendingUp, text: "Хотите улучшить своё здоровье, но не знаете как?", color: "text-yellow-500" },
  ];

  const guarantees = [
    { icon: Shield, text: "7 дней бесплатно", description: "Попробуйте все функции без оплаты" },
    { icon: Lock, text: "Отмена в любой момент", description: "Без скрытых платежей и обязательств" },
    { icon: BadgeCheck, text: "Гарантия возврата", description: "100% возврат в течение 30 дней" },
  ];

  const comparisonItems = [
    { feature: "Контроль приёма лекарств", free: "Базовый", premium: "Умные напоминания + аналитика" },
    { feature: "Консультации врачей", free: false, premium: "Безлимитные онлайн-консультации" },
    { feature: "Трекер активности", free: "Только шаги", premium: "Полная аналитика + цели" },
    { feature: "Персональные рекомендации", free: false, premium: "ИИ-советы на основе ваших данных" },
    { feature: "Программы упражнений", free: "3 базовых", premium: "100+ персональных планов" },
    { feature: "Сообщество поддержки", free: "Просмотр", premium: "Полный доступ + эксперты" },
  ];

  const stats = [
    { value: "50K+", label: "Активных пользователей" },
    { value: "4.9", label: "Рейтинг в App Store", icon: Star },
    { value: "92%", label: "Достигают целей" },
  ];

  const plans = {
    monthly: {
      price: 990,
      originalPrice: 1490,
      period: "в месяц",
      perDay: "33₽/день",
      savings: null
    },
    yearly: {
      price: 4990,
      originalPrice: 11880,
      period: "в год",
      perDay: "14₽/день",
      savings: "Экономия 6 890₽",
      popular: true
    }
  };

  const handleClose = () => {
    setShowExitIntent(true);
  };

  const handleSubscribe = () => {
    navigate("/subscription");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
      {/* Exit Intent Modal */}
      {showExitIntent && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="max-w-sm w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Подождите! 🎁</h3>
              <p className="text-muted-foreground mt-2">
                Специально для вас — дополнительная скидка <span className="text-primary font-bold">20%</span> на первый месяц!
              </p>
            </div>
            <div className="bg-primary/10 rounded-xl p-4 text-center">
              <p className="text-sm text-muted-foreground line-through">990₽/мес</p>
              <p className="text-3xl font-bold text-primary">790₽<span className="text-base font-normal text-muted-foreground">/мес</span></p>
            </div>
            <Button onClick={handleSubscribe} className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
              Получить скидку 20%
            </Button>
            <button 
              onClick={() => navigate("/")}
              className="w-full text-sm text-muted-foreground hover:text-foreground"
            >
              Нет, спасибо
            </button>
          </Card>
        </div>
      )}

      {/* Urgency Banner */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white py-2 px-4">
        <div className="max-w-lg mx-auto flex items-center justify-center gap-2 text-sm">
          <Timer className="w-4 h-4 animate-pulse" />
          <span className="font-medium">Скидка 50% истекает через:</span>
          <span className="font-mono font-bold">
            {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
          <button onClick={handleClose} className="p-2 -ml-2">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            <span className="font-semibold text-foreground">Премиум</span>
          </div>
          <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-0">
            7 дней FREE
          </Badge>
        </div>
      </div>

      <div className="px-4 py-6 max-w-lg mx-auto space-y-8">
        {/* Hero Section with Value Proposition */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 mb-2 shadow-lg shadow-orange-500/30">
            <Crown className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground leading-tight">
            Ваше здоровье в <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">одном приложении</span>
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Присоединяйтесь к <span className="text-primary font-semibold">50,000+</span> пользователям, которые уже улучшили своё здоровье
          </p>
          
          {/* Social Proof Stats */}
          <div className="flex justify-center gap-6 pt-2">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="flex items-center justify-center gap-1">
                  {stat.icon && <stat.icon className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                  <span className="text-xl font-bold text-foreground">{stat.value}</span>
                </div>
                <span className="text-[10px] text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pain Points - Problem Agitation */}
        <Card className="p-4 border-2 border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            Знакомо?
          </h3>
          <div className="space-y-3">
            {painPoints.map((point, i) => (
              <div key={i} className="flex items-center gap-3">
                <point.icon className={`w-5 h-5 ${point.color}`} />
                <span className="text-sm text-foreground">{point.text}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50">
            <p className="text-sm text-green-700 dark:text-green-400 font-medium flex items-center gap-2">
              <Check className="w-4 h-4" />
              С Премиумом эти проблемы останутся в прошлом!
            </p>
          </div>
        </Card>

        {/* Before/After Transformation */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 border-red-200 dark:border-red-900/50 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20">
            <div className="flex items-center gap-2 mb-3">
              <X className="w-5 h-5 text-red-500" />
              <span className="font-semibold text-red-600 dark:text-red-400">Без Премиума</span>
            </div>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex items-start gap-2">
                <X className="w-3 h-3 mt-0.5 text-red-400" />
                Пропущенные лекарства
              </li>
              <li className="flex items-start gap-2">
                <X className="w-3 h-3 mt-0.5 text-red-400" />
                Очереди к врачам
              </li>
              <li className="flex items-start gap-2">
                <X className="w-3 h-3 mt-0.5 text-red-400" />
                Нет понимания прогресса
              </li>
              <li className="flex items-start gap-2">
                <X className="w-3 h-3 mt-0.5 text-red-400" />
                Хаотичные тренировки
              </li>
            </ul>
          </Card>
          
          <Card className="p-4 border-green-200 dark:border-green-900/50 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
            <div className="flex items-center gap-2 mb-3">
              <Check className="w-5 h-5 text-green-500" />
              <span className="font-semibold text-green-600 dark:text-green-400">С Премиумом</span>
            </div>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="w-3 h-3 mt-0.5 text-green-500" />
                100% соблюдение курса
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3 h-3 mt-0.5 text-green-500" />
                Врач за 15 минут
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3 h-3 mt-0.5 text-green-500" />
                Детальная аналитика
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3 h-3 mt-0.5 text-green-500" />
                Персональный план
              </li>
            </ul>
          </Card>
        </div>

        {/* Video/Image Showcase - Features */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-500" />
            Всё для вашего здоровья
          </h2>
          
          {/* Feature Cards with Benefits */}
          <div className="space-y-3">
            {/* Consultations - Key Selling Point */}
            <Card className="p-4 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent overflow-hidden relative">
              <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
                Хит продаж
              </Badge>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Stethoscope className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">Онлайн-консультации 24/7</h3>
                  <p className="text-sm text-muted-foreground">Врачи всех специальностей за 15 минут</p>
                </div>
              </div>
              <div className="bg-card/60 rounded-xl p-3 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    ДК
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground text-sm">Др. Ковалёв А.С.</span>
                      <Badge className="bg-green-500/20 text-green-600 border-0 text-[10px]">Онлайн</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">Кардиолог • 15 лет опыта</p>
                  </div>
                  <Button size="sm" className="bg-primary">
                    Записаться
                  </Button>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Ответ за 15 мин
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  4.9 рейтинг
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  200+ врачей
                </span>
              </div>
            </Card>

            {/* Smart Medication Tracking */}
            <Card className="p-4 border-2 border-health-medicine/30 bg-gradient-to-br from-health-medicine/5 to-transparent">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-health-medicine/10 flex items-center justify-center">
                  <Pill className="w-6 h-6 text-health-medicine" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">Умный контроль лекарств</h3>
                  <p className="text-sm text-muted-foreground">Никогда не пропустите приём</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-foreground">Витамин D3</span>
                  </div>
                  <span className="text-xs text-green-600">08:00 ✓</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900/50">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-yellow-500 animate-pulse" />
                    <span className="text-sm font-medium text-foreground">Омега-3</span>
                  </div>
                  <span className="text-xs text-yellow-600">Сейчас!</span>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <Zap className="w-4 h-4 text-yellow-500" />
                <span className="text-muted-foreground">ИИ напоминает о приёме с учётом вашего расписания</span>
              </div>
            </Card>

            {/* Activity + Goals Grid */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-3 border-2 border-health-activity/30 bg-gradient-to-br from-health-activity/5 to-transparent">
                <Activity className="w-6 h-6 text-health-activity mb-2" />
                <h3 className="font-semibold text-foreground text-sm">Трекер активности</h3>
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Шаги</span>
                    <span className="font-medium text-health-activity">8,542</span>
                  </div>
                  <Progress value={85} className="h-1.5" />
                </div>
                <p className="text-[10px] text-muted-foreground mt-2">Цели, графики, аналитика</p>
              </Card>
              
              <Card className="p-3 border-2 border-health-exercise/30 bg-gradient-to-br from-health-exercise/5 to-transparent">
                <Dumbbell className="w-6 h-6 text-health-exercise mb-2" />
                <h3 className="font-semibold text-foreground text-sm">100+ тренировок</h3>
                <div className="mt-2 flex items-center gap-1">
                  <span className="text-2xl font-bold text-health-exercise">7</span>
                  <span className="text-xs text-muted-foreground">дней подряд 🔥</span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">Персональные программы</p>
              </Card>
            </div>
          </div>
        </div>

        {/* Testimonials - Social Proof */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Quote className="w-5 h-5 text-primary" />
            Что говорят пользователи
          </h2>
          
          <div className="space-y-3">
            {testimonials.map((t, i) => (
              <Card key={i} className="p-4 border border-border/50">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground text-sm">{t.name}</span>
                      <div className="flex">
                        {[...Array(t.rating)].map((_, j) => (
                          <Star key={j} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{t.text}</p>
                    <Badge className="mt-2 bg-green-500/10 text-green-600 border-0 text-xs">
                      {t.result}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">Сравнение планов</h2>
          
          <Card className="overflow-hidden">
            <div className="grid grid-cols-3 gap-0 text-center text-sm font-medium bg-muted/50 p-2">
              <div className="text-muted-foreground">Функция</div>
              <div className="text-muted-foreground">Бесплатно</div>
              <div className="text-primary flex items-center justify-center gap-1">
                <Crown className="w-3 h-3" />
                Премиум
              </div>
            </div>
            <div className="divide-y divide-border">
              {comparisonItems.map((item, i) => (
                <div key={i} className="grid grid-cols-3 gap-0 p-3 text-xs">
                  <div className="text-foreground font-medium pr-2">{item.feature}</div>
                  <div className="text-center">
                    {item.free === false ? (
                      <X className="w-4 h-4 text-muted-foreground mx-auto" />
                    ) : (
                      <span className="text-muted-foreground">{item.free}</span>
                    )}
                  </div>
                  <div className="text-center">
                    <Check className="w-4 h-4 text-green-500 mx-auto" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Pricing Section */}
        <div className="space-y-4">
          <div className="text-center">
            <h2 className="text-xl font-bold text-foreground">Выберите свой план</h2>
            <p className="text-sm text-muted-foreground mt-1">7 дней бесплатно, отмена в любой момент</p>
          </div>
          
          <div className="grid grid-cols-1 gap-3">
            {/* Yearly - Recommended */}
            <button
              onClick={() => setSelectedPlan("yearly")}
              className={`relative p-4 rounded-2xl border-2 transition-all text-left ${
                selectedPlan === "yearly" 
                  ? "border-primary bg-primary/5 shadow-lg shadow-primary/20" 
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <Badge className="absolute -top-2.5 left-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                🔥 Самый выгодный
              </Badge>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-muted-foreground">Годовой план</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-bold text-foreground">{plans.yearly.price}₽</span>
                    <span className="text-sm text-muted-foreground line-through">{plans.yearly.originalPrice}₽</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-0 text-xs">
                      {plans.yearly.savings}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{plans.yearly.perDay}</span>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedPlan === "yearly" ? "border-primary bg-primary" : "border-muted-foreground"
                }`}>
                  {selectedPlan === "yearly" && <Check className="w-4 h-4 text-primary-foreground" />}
                </div>
              </div>
            </button>

            {/* Monthly */}
            <button
              onClick={() => setSelectedPlan("monthly")}
              className={`p-4 rounded-2xl border-2 transition-all text-left ${
                selectedPlan === "monthly" 
                  ? "border-primary bg-primary/5" 
                  : "border-border bg-card hover:border-primary/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-muted-foreground">Ежемесячно</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold text-foreground">{plans.monthly.price}₽</span>
                    <span className="text-sm text-muted-foreground line-through">{plans.monthly.originalPrice}₽</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{plans.monthly.perDay}</span>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedPlan === "monthly" ? "border-primary bg-primary" : "border-muted-foreground"
                }`}>
                  {selectedPlan === "monthly" && <Check className="w-4 h-4 text-primary-foreground" />}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Guarantees */}
        <div className="flex justify-around py-3 border-y border-border/50">
          {guarantees.map((g, i) => (
            <div key={i} className="text-center">
              <div className="w-10 h-10 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-1">
                <g.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs font-medium text-foreground block">{g.text}</span>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="space-y-4 pb-8">
          <Button 
            onClick={handleSubscribe}
            className="w-full h-14 text-base font-bold bg-gradient-to-r from-primary via-primary to-orange-500 hover:opacity-90 rounded-2xl shadow-lg shadow-primary/30 group"
          >
            <span className="flex items-center gap-2">
              Начать бесплатно
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
          
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Lock className="w-3 h-3" />
            <span>Безопасная оплата • Отмена в любое время</span>
          </div>
          
          <button 
            onClick={handleClose}
            className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Продолжить бесплатно с ограничениями
          </button>
          
          <p className="text-[10px] text-center text-muted-foreground">
            Нажимая "Начать бесплатно", вы соглашаетесь с <span className="underline">Условиями</span> и <span className="underline">Политикой конфиденциальности</span>. 
            После 7-дневного бесплатного периода взимается плата согласно выбранному плану.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Paywall;
