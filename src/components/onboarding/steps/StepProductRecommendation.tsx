import { motion, AnimatePresence } from 'framer-motion';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
  Quote,
  Play,
  Target,
  Calendar,
  X,
  TrendingDown
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { useRegion } from '@/hooks/useRegion';
import { formatPhoneByRegion, getPhoneMask, isPhoneValid } from '@/lib/phoneMask';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Area, AreaChart, ReferenceLine } from 'recharts';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface StepProductRecommendationProps {
  onContinue: () => void;
}

export default function StepProductRecommendation({ onContinue }: StepProductRecommendationProps) {
  const { t, i18n } = useTranslation();
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });
  const [viewersCount, setViewersCount] = useState(127);
  const [progressWeek, setProgressWeek] = useState(0);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [phone, setPhone] = useState('');
  
  // Phone mask based on region
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneByRegion(e.target.value, region);
    setPhone(formatted);
  };
  
  // Use regional doctor
  const { doctor: famousDoctor, region } = useRegion();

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

  // Data for the professional line chart
  const chartData = [
    { day: 0, pain: 90, mobility: 15, label: t('quiz.productRecommendation.chartLabels.start') },
    { day: 7, pain: 75, mobility: 30, label: '' },
    { day: 14, pain: 50, mobility: 55, label: '' },
    { day: 21, pain: 25, mobility: 80, label: '' },
    { day: 30, pain: 8, mobility: 95, label: t('quiz.productRecommendation.chartLabels.day30') },
  ];

  const stats = [
    { value: '97%', label: t('quiz.productRecommendation.stats.satisfied') },
    { value: '30', label: t('quiz.productRecommendation.stats.firstResults') },
    { value: '50,000+', label: t('quiz.productRecommendation.stats.successfulCourses') },
  ];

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

      {/* Professional Progress Chart */}
      <motion.div 
        className="rounded-2xl bg-gradient-to-br from-card via-card to-primary/5 border border-border p-5 mb-4 overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">{t('quiz.productRecommendation.progressTitle')}</h3>
              <p className="text-xs text-muted-foreground">{t('quiz.productRecommendation.progressSubtitle')}</p>
            </div>
          </div>
        </div>
        
        {/* Chart Legend */}
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-red-500 to-orange-400" />
            <span className="text-xs font-medium text-muted-foreground">{t('quiz.productRecommendation.painLevel')}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
            <span className="text-xs font-medium text-muted-foreground">{t('quiz.productRecommendation.mobility')}</span>
          </div>
        </div>

        {/* Professional Line Chart */}
        <motion.div 
          className="h-48 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="painGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="mobilityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="day" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(value) => value === 0 ? t('quiz.productRecommendation.chartLabels.start') : `${value}${t('quiz.productRecommendation.chartLabels.daySuffix')}`}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(value) => `${value}%`}
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
              />
              <Area
                type="monotone"
                dataKey="pain"
                stroke="hsl(0, 84%, 60%)"
                strokeWidth={3}
                fill="url(#painGradient)"
                dot={{ fill: 'hsl(0, 84%, 60%)', strokeWidth: 2, stroke: 'white', r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Area
                type="monotone"
                dataKey="mobility"
                stroke="hsl(160, 84%, 39%)"
                strokeWidth={3}
                fill="url(#mobilityGradient)"
                dot={{ fill: 'hsl(160, 84%, 39%)', strokeWidth: 2, stroke: 'white', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Result highlights */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <motion.div 
            className="p-3 rounded-xl bg-red-500/10 border border-red-500/20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1 }}
          >
            <div className="flex items-center gap-2 mb-1">
              <TrendingDown className="w-4 h-4 text-red-500" />
              <span className="text-xs font-medium text-red-600">{t('quiz.productRecommendation.painReductionLabel')}</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-red-500">-91%</span>
              <span className="text-xs text-muted-foreground">{t('quiz.productRecommendation.in30Days')}</span>
            </div>
          </motion.div>
          
          <motion.div 
            className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
          >
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-medium text-emerald-600">{t('quiz.productRecommendation.mobilityIncrease')}</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-emerald-500">+533%</span>
              <span className="text-xs text-muted-foreground">{t('quiz.productRecommendation.in30Days')}</span>
            </div>
          </motion.div>
        </div>

        {/* Clinical note */}
        <motion.p 
          className="text-xs text-muted-foreground text-center mt-3 italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          {t('quiz.productRecommendation.clinicalNote')}
        </motion.p>
      </motion.div>

      {/* Product Hero Image - Premium Marketing Block */}
      <motion.div 
        className="relative rounded-3xl overflow-hidden mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85 }}
      >
        {/* Gradient background */}
        <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700 p-6">
          {/* Floating glow effects */}
          <div className="absolute top-4 right-4 w-32 h-32 bg-cyan-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-4 left-4 w-24 h-24 bg-blue-400/20 rounded-full blur-2xl" />
          

          {/* Product image */}
          <motion.div
            className="flex justify-center my-4"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 150 }}
          >
            <img 
              src={congelumBoxTube} 
              alt="Congelum Gel Corporal Activo"
              className="h-52 object-contain drop-shadow-[0_20px_40px_rgba(0,200,255,0.3)]"
            />
          </motion.div>

          {/* Product name and tagline */}
          <div className="text-center">
            <h3 className="text-2xl font-extrabold text-white tracking-tight">CONGELUM</h3>
            <p className="text-sm text-cyan-200 font-medium mt-1">Gel Corporal Activo · Efecto Hielo</p>
            <div className="flex items-center justify-center gap-3 mt-3">
              <span className="text-xs text-white/80 bg-white/10 px-2.5 py-1 rounded-full flex items-center gap-1">
                <BadgeCheck className="w-3 h-3" /> GMP Certified
              </span>
              <span className="text-xs text-white/80 bg-white/10 px-2.5 py-1 rounded-full flex items-center gap-1">
                <Shield className="w-3 h-3" /> 3rd Party Tested
              </span>
            </div>
          </div>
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
          {/* Product Image in Card */}
          <div className="flex items-start gap-4 mb-4">
            <motion.div 
              className="relative flex-shrink-0"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.95, type: "spring" }}
            >
              <div className="w-20 h-24 rounded-xl overflow-hidden border-2 border-primary/20 shadow-lg bg-white">
                <img 
                  src={congelumBoxTube} 
                  alt="Congelum"
                  className="w-full h-full object-contain p-1"
                />
              </div>
            </motion.div>
            
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-foreground">{t('quiz.productRecommendation.productName')}</h2>
              <p className="text-sm text-muted-foreground">{t('quiz.productRecommendation.productDescription')}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded-lg">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-bold text-yellow-600">{t('quiz.productRecommendation.rating')}</span>
                </div>
                <span className="text-xs text-muted-foreground">{t('quiz.productRecommendation.reviewsCount')}</span>
              </div>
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
          <Shield className="w-3.5 h-3.5 text-blue-500" />
          {t('quiz.productRecommendation.badges.natural')}
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs font-medium text-muted-foreground flex items-center gap-1">
          <Award className="w-3.5 h-3.5 text-amber-500" />
          {t('quiz.productRecommendation.badges.gmp')}
        </div>
      </motion.div>

      {/* Manager contact */}
      <motion.div 
        className="rounded-2xl border border-border bg-card p-4 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-12 h-12 border-2 border-primary/30">
            <AvatarImage src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face" />
            <AvatarFallback>МК</AvatarFallback>
          </Avatar>
          <div>
            <h4 className="font-semibold text-foreground">{t('quiz.productRecommendation.manager.name')}</h4>
            <p className="text-sm text-muted-foreground">{t('quiz.productRecommendation.manager.title')}</p>
          </div>
          <div className="ml-auto">
            <span className="inline-flex items-center gap-1 text-xs text-green-600 bg-green-500/10 px-2 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              {t('quiz.productRecommendation.manager.status')}
            </span>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3">
          {t('quiz.productRecommendation.manager.message')}
        </p>

        <Button 
          variant="outline" 
          size="sm" 
          className="w-full gap-2"
          onClick={() => setShowPhoneModal(true)}
        >
          <Phone className="w-4 h-4" />
          {t('quiz.productRecommendation.manager.call')}
        </Button>
      </motion.div>

      {/* Customer Testimonials */}
      <motion.div
        className="space-y-3 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
      >
        <h3 className="text-base font-bold text-foreground text-center mb-3">
          {t('landing.testimonialsTitle')}
        </h3>
        {[
          { nameKey: 'landing.testimonial1Name', locationKey: 'landing.testimonial1Location', textKey: 'landing.testimonial1Text', daysAgo: 3 },
          { nameKey: 'landing.testimonial2Name', locationKey: 'landing.testimonial2Location', textKey: 'landing.testimonial2Text', daysAgo: 7 },
          { nameKey: 'landing.testimonial3Name', locationKey: 'landing.testimonial3Location', textKey: 'landing.testimonial3Text', daysAgo: 12 },
          { nameKey: 'landing.testimonial4Name', locationKey: 'landing.testimonial4Location', textKey: 'landing.testimonial4Text', daysAgo: 5 },
        ].map((testimonial, index) => (
          <motion.div
            key={index}
            className="rounded-xl bg-card border border-border p-4"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.7 + index * 0.1 }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-[10px] text-muted-foreground/60">{testimonial.daysAgo}d ago</span>
            </div>
            <p className="text-sm text-foreground leading-relaxed mb-2">"{t(testimonial.textKey)}"</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img 
                  src={getTestimonialAvatar(i18n.language, index)} 
                  alt="" 
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <p className="text-xs font-semibold text-foreground">{t(testimonial.nameKey)}</p>
                  <p className="text-[11px] text-muted-foreground">{t(testimonial.locationKey)}</p>
                </div>
              </div>
              <span className="text-[10px] text-primary/70 bg-primary/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                {t('landing.verifiedBuyer')}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Phone Registration Modal */}
      <AnimatePresence>
        {showPhoneModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPhoneModal(false)}
          >
            <motion.div
              className="w-full max-w-sm bg-card rounded-3xl p-6 shadow-2xl border border-border"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground">
                  {t('quiz.productRecommendation.phoneModal.title')}
                </h3>
                <button 
                  onClick={() => setShowPhoneModal(false)}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <p className="text-sm text-muted-foreground mb-4">
                {t('quiz.productRecommendation.phoneModal.description')}
              </p>

              <div className="space-y-4">
                <Input
                  type="tel"
                  placeholder={getPhoneMask(region).placeholder}
                  value={phone}
                  onChange={handlePhoneChange}
                  className="h-12 text-lg"
                />
                
                <Button 
                  onClick={onContinue}
                  disabled={!isPhoneValid(phone, region)}
                  className="w-full h-12 text-base font-semibold"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {t('quiz.productRecommendation.phoneModal.submit')}
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center mt-4">
                {t('quiz.productRecommendation.phoneModal.privacy')}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed bottom CTA */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button 
          onClick={onContinue}
          className="w-full h-14 text-lg font-bold rounded-2xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-xl shadow-primary/30"
        >
          <span className="flex items-center gap-2">
            {t('quiz.productRecommendation.cta')}
            <ArrowRight className="w-5 h-5" />
          </span>
        </Button>
      </motion.div>
    </div>
  );
}
