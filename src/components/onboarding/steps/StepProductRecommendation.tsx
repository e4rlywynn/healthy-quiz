import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Shield, 
  Zap, 
  Leaf, 
  Star, 
  Phone, 
  CheckCircle2,
  ArrowRight,
  Award,
  Clock,
  Users,
  TrendingUp,
  Gift,
  BadgeCheck,
  Timer,
  Flame,
  Heart,
  MessageCircle,
  Quote,
  Play,
  Target,
  Calendar
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import i18n from '@/i18n';

// Import doctor images
import doctorRuImage from '@/assets/doctors/doctor-ru.png';
import doctorEnImage from '@/assets/doctors/doctor-en.png';

interface StepProductRecommendationProps {
  onContinue: () => void;
}

export default function StepProductRecommendation({ onContinue }: StepProductRecommendationProps) {
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });
  const [viewersCount, setViewersCount] = useState(127);
  const [progressWeek, setProgressWeek] = useState(0);

  const currentLanguage = i18n.language;
  const isRussian = currentLanguage === 'ru' || currentLanguage.startsWith('ru-');

  // Countdown timer for urgency
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate live viewers
  useEffect(() => {
    const interval = setInterval(() => {
      setViewersCount(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Animate progress visualization
  useEffect(() => {
    const timer = setTimeout(() => setProgressWeek(1), 500);
    const timer2 = setTimeout(() => setProgressWeek(2), 1000);
    const timer3 = setTimeout(() => setProgressWeek(3), 1500);
    const timer4 = setTimeout(() => setProgressWeek(4), 2000);
    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const benefits = [
    { icon: Zap, text: t('quiz.productRecommendation.benefits.painReduction'), color: 'text-yellow-500' },
    { icon: Shield, text: t('quiz.productRecommendation.benefits.cartilage'), color: 'text-blue-500' },
    { icon: Leaf, text: t('quiz.productRecommendation.benefits.natural'), color: 'text-green-500' },
    { icon: Award, text: t('quiz.productRecommendation.benefits.clinicallyProven'), color: 'text-purple-500' },
  ];

  const progressStages = [
    { week: 1, pain: 85, mobility: 20 },
    { week: 2, pain: 55, mobility: 45 },
    { week: 3, pain: 30, mobility: 70 },
    { week: 4, pain: 10, mobility: 95 },
  ];

  const stats = [
    { value: '97%', label: t('quiz.productRecommendation.stats.satisfied') },
    { value: '30', label: t('quiz.productRecommendation.stats.firstResults') },
    { value: '50,000+', label: t('quiz.productRecommendation.stats.successfulCourses') },
  ];

  // Get famous doctor based on language
  const famousDoctor = {
    name: t('quiz.productRecommendation.famousDoctor.name'),
    title: t('quiz.productRecommendation.famousDoctor.title'),
    credentials: t('quiz.productRecommendation.famousDoctor.credentials'),
    quote: t('quiz.productRecommendation.famousDoctor.quote'),
    image: isRussian ? doctorRuImage : doctorEnImage,
  };

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      {/* Live viewers badge */}
      <motion.div 
        className="flex justify-center mb-3"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-xs font-medium text-red-500">
            {t('quiz.productRecommendation.liveViewers', { count: viewersCount })}
          </span>
        </div>
      </motion.div>

      {/* Hero section */}
      <motion.div 
        className="relative text-center pb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-3"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-primary">{t('quiz.productRecommendation.badge')}</span>
        </motion.div>

        <motion.h1 
          className="text-2xl font-bold text-foreground mb-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {t('quiz.productRecommendation.title')}
        </motion.h1>
        
        <motion.p 
          className="text-muted-foreground text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {t('quiz.productRecommendation.subtitle')}
        </motion.p>
      </motion.div>

      {/* Limited time offer banner */}
      <motion.div 
        className="rounded-xl bg-gradient-to-r from-orange-500 to-red-500 p-3 mb-4 text-white"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Timer className="w-5 h-5" />
            <div>
              <p className="text-xs font-medium opacity-90">{t('quiz.productRecommendation.limitedOffer.title')}</p>
              <p className="text-sm font-bold">{t('quiz.productRecommendation.limitedOffer.discount')}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs opacity-90">{t('quiz.productRecommendation.limitedOffer.expires')}</p>
            <p className="text-lg font-mono font-bold">
              {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Famous Doctor Recommendation - Hero Section */}
      <motion.div 
        className="relative rounded-3xl overflow-hidden mb-4"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        
        <div className="relative p-5">
          <div className="flex items-start gap-4">
            {/* Doctor Image */}
            <motion.div 
              className="relative flex-shrink-0"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8, type: "spring" }}
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white/30 shadow-xl">
                <img 
                  src={famousDoctor.image} 
                  alt={famousDoctor.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-1.5 border-2 border-white">
                <BadgeCheck className="w-4 h-4 text-white" />
              </div>
            </motion.div>
            
            {/* Doctor Info */}
            <div className="flex-1 text-white">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium bg-white/20 px-2 py-0.5 rounded-full">
                  {t('quiz.productRecommendation.famousDoctor.badge')}
                </span>
              </div>
              <h3 className="font-bold text-lg leading-tight">{famousDoctor.name}</h3>
              <p className="text-sm text-white/80">{famousDoctor.title}</p>
              <p className="text-xs text-white/60 mt-1">{famousDoctor.credentials}</p>
            </div>
          </div>
          
          {/* Quote */}
          <motion.div 
            className="mt-4 relative"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <Quote className="absolute -left-1 -top-2 w-6 h-6 text-white/20" />
            <p className="text-white text-sm pl-5 italic leading-relaxed">
              "{famousDoctor.quote}"
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Progress Visualization */}
      <motion.div 
        className="rounded-2xl bg-card border border-border p-4 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">{t('quiz.productRecommendation.progressTitle')}</h3>
        </div>
        
        <div className="space-y-3">
          {progressStages.map((stage, index) => (
            <motion.div 
              key={stage.week}
              className={`p-3 rounded-xl transition-all ${
                progressWeek >= stage.week 
                  ? 'bg-primary/10 border border-primary/30' 
                  : 'bg-muted/30 border border-transparent'
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ 
                opacity: progressWeek >= stage.week ? 1 : 0.5, 
                x: 0 
              }}
              transition={{ delay: 0.8 + index * 0.2 }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">
                  {t('quiz.productRecommendation.week', { week: stage.week })}
                </span>
                {progressWeek >= stage.week && (
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-muted-foreground">{t('quiz.productRecommendation.painLevel')}</span>
                    <span className="text-red-500 font-medium">{stage.pain}%</span>
                  </div>
                  <Progress value={100 - stage.pain} className="h-1.5 [&>div]:bg-red-500" />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-muted-foreground">{t('quiz.productRecommendation.mobility')}</span>
                    <span className="text-green-500 font-medium">{stage.mobility}%</span>
                  </div>
                  <Progress value={stage.mobility} className="h-1.5 [&>div]:bg-green-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Product card with benefits */}
      <motion.div 
        className="relative rounded-3xl bg-gradient-to-br from-primary/10 via-card to-accent/10 border border-primary/30 p-5 mb-4 overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
      >
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
        
        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  {t('quiz.productRecommendation.expertChoice')}
                </span>
                <span className="text-xs font-medium text-green-600 bg-green-500/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  {t('quiz.productRecommendation.bestseller')}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-foreground">{t('quiz.productRecommendation.productName')}</h2>
              <p className="text-sm text-muted-foreground">{t('quiz.productRecommendation.productDescription')}</p>
            </div>
            
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded-lg">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold text-yellow-600">{t('quiz.productRecommendation.rating')}</span>
              </div>
              <span className="text-xs text-muted-foreground">{t('quiz.productRecommendation.reviewsCount')}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            {benefits.map((benefit, index) => (
              <motion.div 
                key={index}
                className="flex items-center gap-2 bg-background/50 rounded-xl p-2.5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.05 }}
              >
                <div className={`w-7 h-7 rounded-full bg-card flex items-center justify-center ${benefit.color}`}>
                  <benefit.icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-medium text-foreground leading-tight">{benefit.text}</span>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-background/50 backdrop-blur">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + index * 0.1 }}
              >
                <div className="text-lg font-bold text-primary">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Social proof */}
      <motion.div 
        className="flex items-center gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/30 mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <Users className="w-5 h-5 text-green-500" />
        <p className="text-sm text-foreground">
          <span className="font-semibold text-green-600">{t('quiz.productRecommendation.socialProof.recentPurchases')}</span>
          {' '}{t('quiz.productRecommendation.socialProof.inYourCity')}
        </p>
      </motion.div>

      {/* Free gift banner */}
      <motion.div 
        className="rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 p-4 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
      >
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
            <Gift className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">
              {t('quiz.productRecommendation.freeGift.title')}
            </h3>
            <p className="text-sm text-muted-foreground">
              {t('quiz.productRecommendation.freeGift.description')}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Certificates & trust badges */}
      <motion.div 
        className="flex flex-wrap gap-2 justify-center mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <div className="px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs font-medium text-muted-foreground flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
          {t('quiz.productRecommendation.badges.certified')}
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs font-medium text-muted-foreground flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
          {t('quiz.productRecommendation.badges.clinicalTrials')}
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs font-medium text-muted-foreground flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
          {t('quiz.productRecommendation.badges.gmp')}
        </div>
      </motion.div>

      {/* Guarantee */}
      <motion.div 
        className="rounded-2xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 p-4 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-green-500" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">
              {t('quiz.productRecommendation.guaranteeTitle')}
            </h3>
            <p className="text-sm text-muted-foreground">
              {t('quiz.productRecommendation.guaranteeDescription')}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Manager contact info */}
      <motion.div 
        className="rounded-2xl bg-gradient-to-r from-accent/20 to-primary/10 border border-accent/30 p-4 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
            <Phone className="w-6 h-6 text-accent-foreground" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground mb-1">
              {t('quiz.productRecommendation.managerTitle')}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              {t('quiz.productRecommendation.managerDescription')}
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {t('quiz.productRecommendation.callTime')}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-green-600">
                <CheckCircle2 className="w-3 h-3" />
                {t('quiz.productRecommendation.free')}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* CTA Button */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent z-50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7 }}
      >
        <Button 
          onClick={onContinue}
          size="lg"
          className="w-full btn-premium h-14 text-base font-semibold relative overflow-hidden group"
        >
          <span className="relative z-10 flex items-center gap-2">
            {t('quiz.productRecommendation.cta')}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        </Button>
        <p className="text-center text-xs text-muted-foreground mt-2">
          {t('quiz.productRecommendation.stepsLeft')}
        </p>
      </motion.div>
    </div>
  );
}
