import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing, formatPrice } from '@/lib/regionalPricing';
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
  const { t } = useTranslation();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);
  const fmt = (v: number) => formatPrice(v, pricing.currencySymbol, pricing.currency);
  const [selectedPlan, setSelectedPlan] = useState<"monthly" | "yearly">("yearly");
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 47, seconds: 33 });
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Trigger animations on mount and mark paywall as visited
  useEffect(() => {
    setIsVisible(true);
    localStorage.setItem('paywall_visited', 'true');
    trackEvent('paywall_view');
  }, []);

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
      name: t('paywall.original.testimonial1Name', 'Анна М.'),
      avatar: t('paywall.original.testimonial1Avatar', 'АМ'),
      rating: 5,
      text: t('paywall.original.testimonial1Text', 'За 2 месяца сбросила 8 кг! Трекер активности и консультации диетолога — это то, что мне было нужно.'),
      result: t('paywall.original.testimonial1Result', '-8 кг за 2 месяца')
    },
    {
      name: t('paywall.original.testimonial2Name', 'Дмитрий К.'),
      avatar: t('paywall.original.testimonial2Avatar', 'ДК'),
      rating: 5,
      text: t('paywall.original.testimonial2Text', 'Наконец-то не пропускаю приём лекарств. Напоминания работают идеально, врач доволен моими анализами!'),
      result: t('paywall.original.testimonial2Result', '100% соблюдение курса')
    },
    {
      name: t('paywall.original.testimonial3Name', 'Елена С.'),
      avatar: t('paywall.original.testimonial3Avatar', 'ЕС'),
      rating: 5,
      text: t('paywall.original.testimonial3Text', 'Консультация с кардиологом за 15 минут вместо 3-х часов в поликлинике. Это бесценно!'),
      result: t('paywall.original.testimonial3Result', 'Экономия 3+ часов')
    }
  ];

  const painPoints = [
    { icon: AlertCircle, text: t('paywall.original.pain1', 'Забываете принимать лекарства вовремя?'), color: "text-red-500" },
    { icon: Clock, text: t('paywall.original.pain2', 'Нет времени на походы к врачам?'), color: "text-orange-500" },
    { icon: TrendingUp, text: t('paywall.original.pain3', 'Хотите улучшить своё здоровье, но не знаете как?'), color: "text-yellow-500" },
  ];

  const guarantees = [
    { icon: Shield, text: t('paywall.original.guarantee1', '7 дней бесплатно'), description: t('paywall.original.guarantee1Desc', 'Попробуйте все функции без оплаты') },
    { icon: Lock, text: t('paywall.original.guarantee2', 'Отмена в любой момент'), description: t('paywall.original.guarantee2Desc', 'Без скрытых платежей и обязательств') },
    { icon: BadgeCheck, text: t('paywall.original.guarantee3', 'Гарантия возврата'), description: t('paywall.original.guarantee3Desc', '100% возврат в течение 30 дней') },
  ];

  const comparisonItems = [
    { feature: t('paywall.original.compare1Feature', 'Контроль приёма лекарств'), free: t('paywall.original.compare1Free', 'Базовый'), premium: t('paywall.original.compare1Premium', 'Умные напоминания + аналитика') },
    { feature: t('paywall.original.compare2Feature', 'Консультации врачей'), free: false, premium: t('paywall.original.compare2Premium', 'Безлимитные онлайн-консультации') },
    { feature: t('paywall.original.compare3Feature', 'Трекер активности'), free: t('paywall.original.compare3Free', 'Только шаги'), premium: t('paywall.original.compare3Premium', 'Полная аналитика + цели') },
    { feature: t('paywall.original.compare4Feature', 'Персональные рекомендации'), free: false, premium: t('paywall.original.compare4Premium', 'ИИ-советы на основе ваших данных') },
    { feature: t('paywall.original.compare5Feature', 'Программы упражнений'), free: t('paywall.original.compare5Free', '3 базовых'), premium: t('paywall.original.compare5Premium', '100+ персональных планов') },
    { feature: t('paywall.original.compare6Feature', 'Сообщество поддержки'), free: t('paywall.original.compare6Free', 'Просмотр'), premium: t('paywall.original.compare6Premium', 'Полный доступ + эксперты') },
  ];

  const stats = [
    { value: "50K+", label: t('paywall.original.statUsers', 'Активных пользователей') },
    { value: "4.9", label: t('paywall.original.statRating', 'Рейтинг в App Store'), icon: Star },
    { value: "92%", label: t('paywall.original.statGoals', 'Достигают целей') },
  ];

  const plans = {
    monthly: {
      price: pricing.monthly.price,
      originalPrice: pricing.monthly.originalPrice,
      period: t('paywall.original.perMonth', 'в месяц'),
      perDay: pricing.monthly.perDay,
      savings: null
    },
    yearly: {
      price: pricing.yearly.price,
      originalPrice: pricing.yearly.originalPrice,
      period: t('paywall.original.perYear', 'в год'),
      perDay: pricing.yearly.perDay,
      savings: `${t('paywall.original.savings', 'Экономия')} ${fmt(pricing.yearly.savings)}`,
      popular: true
    }
  };

  const handleClose = () => {
    setShowExitIntent(true);
  };

  const handleSubscribe = () => {
    const paywallVariant = sessionStorage.getItem('ab_variant_paywall') || 'original';
    trackEvent('paywall_subscribe', { ab_variant: paywallVariant, page: 'paywall' });
    navigate("/subscription");
  };

  // Animation delay helper
  const getDelay = (index: number, base: number = 100) => ({
    animationDelay: `${index * base}ms`,
    opacity: 0
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5 overflow-hidden">
      {/* Exit Intent Modal */}
      {showExitIntent && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <Card className="max-w-sm w-full p-6 space-y-4 animate-scale-bounce">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center animate-float">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">{t('paywall.original.exitWait', 'Подождите!')} 🎁</h3>
              <p className="text-muted-foreground mt-2">
                {t('paywall.original.exitOffer', 'Специально для вас — дополнительная скидка')} <span className="text-primary font-bold">{pricing.discount.percent}%</span> {t('paywall.original.exitOnFirst', 'на первый месяц!')}
              </p>
            </div>
            <div className="bg-primary/10 rounded-xl p-4 text-center">
              <p className="text-sm text-muted-foreground line-through">{fmt(pricing.monthly.price)}/{t('paywall.original.monthShort', 'мес')}</p>
              <p className="text-3xl font-bold text-primary">{fmt(pricing.discount.monthlyPrice)}<span className="text-base font-normal text-muted-foreground">/{t('paywall.original.monthShort', 'мес')}</span></p>
            </div>
            <Button 
              onClick={handleSubscribe} 
              className="w-full h-12 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
            >
              {t('paywall.original.getDiscount', 'Получить скидку')} {pricing.discount.percent}%
            </Button>
            <button 
              onClick={() => { trackEvent('paywall_dismiss'); navigate("/"); }}
              className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {t('paywall.original.noThanks', 'Нет, спасибо')}
            </button>
          </Card>
        </div>
      )}

      {/* Urgency Banner */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white py-2.5 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" 
             style={{ backgroundSize: '200% 100%' }} />
        <div className="max-w-lg mx-auto flex items-center justify-center gap-2 text-sm relative z-10">
          <Timer className="w-4 h-4 animate-pulse" />
          <span className="font-medium">{t('paywall.original.discountExpires', 'Скидка 50% истекает через:')}</span>
          <span className="font-mono font-bold animate-countdown">
            {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Header */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
          <button onClick={handleClose} className="p-2 -ml-2 transition-transform duration-200 hover:scale-110">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500 animate-float" />
            <span className="font-semibold text-foreground">{t('paywall.original.premium', 'Премиум')}</span>
          </div>
          <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-0 animate-pulse">
            {t('paywall.original.freeDays', '7 дней FREE')}
          </Badge>
        </div>
      </div>

      <div className="px-4 py-6 max-w-lg mx-auto space-y-8">
        {/* Hero Section with Value Proposition */}
        <div className={`text-center space-y-4 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 mb-2 shadow-lg shadow-orange-500/30 animate-float">
            <Crown className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground leading-tight">
            {t('paywall.original.heroTitle', 'Ваше здоровье в')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">{t('paywall.original.heroHighlight', 'одном приложении')}</span>
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            {t('paywall.original.heroSubtitle', 'Присоединяйтесь к')} <span className="text-primary font-semibold">50,000+</span> {t('paywall.original.heroSubtitle2', 'пользователям, которые уже улучшили своё здоровье')}
          </p>
          
          {/* Social Proof Stats */}
          <div className="flex justify-center gap-6 pt-2">
            {stats.map((stat, i) => (
              <div 
                key={i} 
                className={`text-center transition-all duration-500 hover:scale-110 ${isVisible ? 'animate-scale-bounce' : 'opacity-0'}`}
                style={getDelay(i, 150)}
              >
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
        <Card 
          className={`p-4 border-2 border-red-200 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20 transition-all duration-500 hover:shadow-lg hover:shadow-red-500/10 ${isVisible ? 'animate-slide-in-bottom' : 'opacity-0'}`}
          style={getDelay(1, 200)}
        >
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-500 animate-pulse" />
            {t('paywall.original.familiar', 'Знакомо?')}
          </h3>
          <div className="space-y-3">
            {painPoints.map((point, i) => (
              <div 
                key={i} 
                className={`flex items-center gap-3 transition-all duration-300 hover:translate-x-2 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
                style={getDelay(i + 2, 100)}
              >
                <point.icon className={`w-5 h-5 ${point.color} transition-transform duration-300`} />
                <span className="text-sm text-foreground">{point.text}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 animate-fade-in" style={getDelay(5, 100)}>
            <p className="text-sm text-green-700 dark:text-green-400 font-medium flex items-center gap-2">
              <Check className="w-4 h-4" />
              {t('paywall.original.painSolved', 'С Премиумом эти проблемы останутся в прошлом!')}
            </p>
          </div>
        </Card>

        {/* Before/After Transformation */}
        <div className="grid grid-cols-2 gap-3">
          <Card 
            className={`p-4 border-red-200 dark:border-red-900/50 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 transition-all duration-500 hover:scale-[1.02] hover:shadow-lg ${isVisible ? 'animate-slide-in-bottom' : 'opacity-0'}`}
            style={getDelay(2, 200)}
          >
            <div className="flex items-center gap-2 mb-3">
              <X className="w-5 h-5 text-red-500" />
              <span className="font-semibold text-red-600 dark:text-red-400">{t('paywall.original.withoutPremium', 'Без Премиума')}</span>
            </div>
            <ul className="space-y-2 text-xs text-muted-foreground">
              {[
                t('paywall.original.without1', 'Пропущенные лекарства'),
                t('paywall.original.without2', 'Очереди к врачам'),
                t('paywall.original.without3', 'Нет понимания прогресса'),
                t('paywall.original.without4', 'Хаотичные тренировки')
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 transition-all duration-300 hover:translate-x-1">
                  <X className="w-3 h-3 mt-0.5 text-red-400" />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
          
          <Card 
            className={`p-4 border-green-200 dark:border-green-900/50 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 transition-all duration-500 hover:scale-[1.02] hover:shadow-lg ${isVisible ? 'animate-slide-in-bottom' : 'opacity-0'}`}
            style={getDelay(3, 200)}
          >
            <div className="flex items-center gap-2 mb-3">
              <Check className="w-5 h-5 text-green-500" />
              <span className="font-semibold text-green-600 dark:text-green-400">{t('paywall.original.withPremium', 'С Премиумом')}</span>
            </div>
            <ul className="space-y-2 text-xs text-muted-foreground">
              {[
                t('paywall.original.with1', '100% соблюдение курса'),
                t('paywall.original.with2', 'Врач за 15 минут'),
                t('paywall.original.with3', 'Детальная аналитика'),
                t('paywall.original.with4', 'Персональный план')
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 transition-all duration-300 hover:translate-x-1">
                  <Check className="w-3 h-3 mt-0.5 text-green-500" />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Video/Image Showcase - Features */}
        <div className="space-y-3">
          <h2 
            className={`text-xl font-bold text-foreground flex items-center gap-2 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
            style={getDelay(4, 200)}
          >
            <Sparkles className="w-5 h-5 text-yellow-500 animate-pulse" />
            {t('paywall.original.allForHealth', 'Всё для вашего здоровья')}
          </h2>
          
          {/* Feature Cards with Benefits */}
          <div className="space-y-3">
            {/* Consultations - Key Selling Point */}
            <Card 
              className={`p-4 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent overflow-hidden relative transition-all duration-500 hover:shadow-xl hover:shadow-primary/20 hover:scale-[1.01] ${isVisible ? 'animate-slide-in-bottom' : 'opacity-0'}`}
              style={getDelay(5, 200)}
            >
              <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground animate-pulse">
                {t('paywall.original.bestSeller', 'Хит продаж')}
              </Badge>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center transition-transform duration-300 hover:scale-110 hover:rotate-3">
                  <Stethoscope className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">{t('paywall.original.consultTitle', 'Онлайн-консультации 24/7')}</h3>
                  <p className="text-sm text-muted-foreground">{t('paywall.original.consultDesc', 'Специалист ответит в течение 15 минут')}</p>
                </div>
              </div>
              <div className="bg-card/60 rounded-xl p-3 space-y-2 transition-all duration-300 hover:bg-card/80">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm transition-transform duration-300 hover:scale-110">
                    {t('paywall.original.doctorAvatar', 'ДК')}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground text-sm">{t('paywall.original.doctorName', 'Др. Ковалёв А.С.')}</span>
                      <Badge className="bg-green-500/20 text-green-600 border-0 text-[10px] animate-pulse">{t('paywall.original.online', 'Онлайн')}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{t('paywall.original.doctorSpec', 'Кардиолог • 15 лет опыта')}</p>
                  </div>
                  <Button size="sm" className="bg-primary transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    {t('paywall.original.writeDoctor', 'Написать врачу')}
                  </Button>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1 transition-colors duration-300 hover:text-foreground">
                  <Clock className="w-3 h-3" />
                  {t('paywall.original.response15', 'Ответ за 15 мин')}
                </span>
                <span className="flex items-center gap-1 transition-colors duration-300 hover:text-foreground">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  {t('paywall.original.rating49', '4.9 рейтинг')}
                </span>
                <span className="flex items-center gap-1 transition-colors duration-300 hover:text-foreground">
                  <Users className="w-3 h-3" />
                  {t('paywall.original.doctors200', '200+ врачей')}
                </span>
              </div>
            </Card>

            {/* Smart Medication Tracking */}
            <Card 
              className={`p-4 border-2 border-health-medicine/30 bg-gradient-to-br from-health-medicine/5 to-transparent transition-all duration-500 hover:shadow-lg hover:scale-[1.01] ${isVisible ? 'animate-slide-in-bottom' : 'opacity-0'}`}
              style={getDelay(6, 200)}
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-health-medicine/10 flex items-center justify-center transition-transform duration-300 hover:scale-110 hover:rotate-3">
                  <Pill className="w-6 h-6 text-health-medicine" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">{t('paywall.original.medTitle', 'Умный контроль лекарств')}</h3>
                  <p className="text-sm text-muted-foreground">{t('paywall.original.medDesc', 'Никогда не пропустите приём')}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 transition-all duration-300 hover:scale-[1.02]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-foreground">{t('paywall.original.vitaminD', 'Витамин D3')}</span>
                  </div>
                  <span className="text-xs text-green-600">08:00 ✓</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900/50 transition-all duration-300 hover:scale-[1.02] animate-pulse">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-medium text-foreground">{t('paywall.original.omega3', 'Омега-3')}</span>
                  </div>
                  <span className="text-xs text-yellow-600">{t('paywall.original.now', 'Сейчас!')}</span>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <Zap className="w-4 h-4 text-yellow-500 animate-pulse" />
                <span className="text-muted-foreground">{t('paywall.original.aiReminder', 'ИИ напоминает о приёме с учётом вашего расписания')}</span>
              </div>
            </Card>

            {/* Activity + Goals Grid */}
            <div className="grid grid-cols-2 gap-3">
              <Card 
                className={`p-3 border-2 border-health-activity/30 bg-gradient-to-br from-health-activity/5 to-transparent transition-all duration-500 hover:shadow-lg hover:scale-[1.03] ${isVisible ? 'animate-slide-in-bottom' : 'opacity-0'}`}
                style={getDelay(7, 200)}
              >
                <Activity className="w-6 h-6 text-health-activity mb-2 transition-transform duration-300 hover:scale-110" />
                <h3 className="font-semibold text-foreground text-sm">{t('paywall.original.activityTracker', 'Трекер активности')}</h3>
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{t('paywall.original.steps', 'Шаги')}</span>
                    <span className="font-medium text-health-activity">8,542</span>
                  </div>
                  <Progress value={85} className="h-1.5 transition-all duration-1000" />
                </div>
                <p className="text-[10px] text-muted-foreground mt-2">{t('paywall.original.goalsCharts', 'Цели, графики, аналитика')}</p>
              </Card>
              
              <Card 
                className={`p-3 border-2 border-health-exercise/30 bg-gradient-to-br from-health-exercise/5 to-transparent transition-all duration-500 hover:shadow-lg hover:scale-[1.03] ${isVisible ? 'animate-slide-in-bottom' : 'opacity-0'}`}
                style={getDelay(8, 200)}
              >
                <Dumbbell className="w-6 h-6 text-health-exercise mb-2 transition-transform duration-300 hover:scale-110 hover:rotate-12" />
                <h3 className="font-semibold text-foreground text-sm">{t('paywall.original.workouts100', '100+ тренировок')}</h3>
                <div className="mt-2 flex items-center gap-1">
                  <span className="text-2xl font-bold text-health-exercise">7</span>
                  <span className="text-xs text-muted-foreground">{t('paywall.original.daysInRow', 'дней подряд')} 🔥</span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-1">{t('paywall.original.personalPrograms', 'Персональные программы')}</p>
              </Card>
            </div>
          </div>
        </div>

        {/* Testimonials - Social Proof */}
        <div className="space-y-3">
          <h2 
            className={`text-xl font-bold text-foreground flex items-center gap-2 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
            style={getDelay(9, 200)}
          >
            <Quote className="w-5 h-5 text-primary" />
            {t('paywall.original.testimonialTitle', 'Что говорят пользователи')}
          </h2>
          
          <div className="space-y-3">
            {testimonials.map((tItem, i) => (
              <Card 
                key={i} 
                className={`p-4 border border-border/50 transition-all duration-500 hover:shadow-lg hover:scale-[1.01] hover:border-primary/30 ${isVisible ? 'animate-slide-in-bottom' : 'opacity-0'}`}
                style={getDelay(10 + i, 150)}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-sm transition-transform duration-300 hover:scale-110">
                    {tItem.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground text-sm">{tItem.name}</span>
                      <div className="flex">
                        {[...Array(tItem.rating)].map((_, j) => (
                          <Star key={j} className="w-3 h-3 text-yellow-500 fill-yellow-500 transition-transform duration-200 hover:scale-125" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{tItem.text}</p>
                    <Badge className="mt-2 bg-green-500/10 text-green-600 border-0 text-xs">
                      {tItem.result}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div 
          className={`space-y-3 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={getDelay(13, 200)}
        >
          <h2 className="text-xl font-bold text-foreground">{t('paywall.original.comparePlans', 'Сравнение планов')}</h2>
          
          <Card className="overflow-hidden">
            <div className="grid grid-cols-3 gap-0 text-center text-sm font-medium bg-muted/50 p-2">
              <div className="text-muted-foreground">{t('paywall.original.feature', 'Функция')}</div>
              <div className="text-muted-foreground">{t('paywall.original.free', 'Бесплатно')}</div>
              <div className="text-primary flex items-center justify-center gap-1">
                <Crown className="w-3 h-3" />
                {t('paywall.original.premium', 'Премиум')}
              </div>
            </div>
            <div className="divide-y divide-border">
              {comparisonItems.map((item, i) => (
                <div 
                  key={i} 
                  className="grid grid-cols-3 gap-0 p-3 text-xs transition-all duration-300 hover:bg-muted/30"
                >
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
        <div 
          className={`space-y-4 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
          style={getDelay(14, 200)}
        >
          <div className="text-center">
            <h2 className="text-xl font-bold text-foreground">{t('paywall.original.choosePlan', 'Выберите свой план')}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t('paywall.original.trialInfo', '7 дней бесплатно, отмена в любой момент')}</p>
          </div>
          
          <div className="grid grid-cols-1 gap-3">
            {/* Yearly - Recommended */}
            <button
              onClick={() => setSelectedPlan("yearly")}
              className={`relative p-4 rounded-2xl border-2 transition-all duration-300 text-left hover:shadow-xl ${
                selectedPlan === "yearly" 
                  ? "border-primary bg-primary/5 shadow-lg shadow-primary/20 scale-[1.02]" 
                  : "border-border bg-card hover:border-primary/50 hover:scale-[1.01]"
              }`}
            >
              <Badge className="absolute -top-2.5 left-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 animate-pulse">
                🔥 {t('paywall.original.bestValue', 'Самый выгодный')}
              </Badge>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-muted-foreground">{t('paywall.original.yearlyPlan', 'Годовой план')}</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-bold text-foreground">{fmt(plans.yearly.price)}</span>
                    <span className="text-sm text-muted-foreground line-through">{fmt(plans.yearly.originalPrice)}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-0 text-xs">
                      {plans.yearly.savings}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{plans.yearly.perDay}</span>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                  selectedPlan === "yearly" ? "border-primary bg-primary scale-110" : "border-muted-foreground"
                }`}>
                  {selectedPlan === "yearly" && <Check className="w-4 h-4 text-primary-foreground" />}
                </div>
              </div>
            </button>

            {/* Monthly */}
            <button
              onClick={() => setSelectedPlan("monthly")}
              className={`p-4 rounded-2xl border-2 transition-all duration-300 text-left hover:shadow-lg ${
                selectedPlan === "monthly" 
                  ? "border-primary bg-primary/5 scale-[1.02]" 
                  : "border-border bg-card hover:border-primary/50 hover:scale-[1.01]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm text-muted-foreground">{t('paywall.original.monthlyPlan', 'Ежемесячно')}</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold text-foreground">{fmt(plans.monthly.price)}</span>
                    <span className="text-sm text-muted-foreground line-through">{fmt(plans.monthly.originalPrice)}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{plans.monthly.perDay}</span>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                  selectedPlan === "monthly" ? "border-primary bg-primary scale-110" : "border-muted-foreground"
                }`}>
                  {selectedPlan === "monthly" && <Check className="w-4 h-4 text-primary-foreground" />}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Guarantees */}
        <div 
          className={`flex justify-around py-3 border-y border-border/50 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
          style={getDelay(15, 200)}
        >
          {guarantees.map((g, i) => (
            <div key={i} className="text-center group cursor-default">
              <div className="w-10 h-10 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-1 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                <g.icon className="w-5 h-5 text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
              <span className="text-xs font-medium text-foreground block">{g.text}</span>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div 
          className={`space-y-4 pb-8 ${isVisible ? 'animate-slide-in-bottom' : 'opacity-0'}`}
          style={getDelay(16, 200)}
        >
          <Button 
            onClick={handleSubscribe}
            className="w-full h-14 text-base font-bold bg-gradient-to-r from-primary via-primary to-orange-500 hover:opacity-90 rounded-2xl shadow-lg shadow-primary/30 group transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/40 relative overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" 
                  style={{ backgroundSize: '200% 100%' }} />
            <span className="flex items-center gap-2 relative z-10">
              {t('paywall.original.startFree', 'Начать бесплатно')}
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Button>
          
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Lock className="w-3 h-3" />
            <span>{t('paywall.original.securePayment', 'Безопасная оплата • Отмена в любое время')}</span>
          </div>
          
          <button 
            onClick={handleClose}
            className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            {t('paywall.original.continueFree', 'Продолжить бесплатно с ограничениями')}
          </button>
          
          <p className="text-[10px] text-center text-muted-foreground">
            {t('paywall.original.termsText', 'Нажимая "Начать бесплатно", вы соглашаетесь с Условиями и Политикой конфиденциальности. После 7-дневного бесплатного периода взимается плата согласно выбранному плану.')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Paywall;
