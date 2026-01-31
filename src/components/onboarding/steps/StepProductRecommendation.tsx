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
  Quote
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface StepProductRecommendationProps {
  onContinue: () => void;
}

export default function StepProductRecommendation({ onContinue }: StepProductRecommendationProps) {
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 59 });
  const [viewersCount, setViewersCount] = useState(127);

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

  const benefits = [
    { icon: Zap, text: t('quiz.productRecommendation.benefits.painReduction'), color: 'text-yellow-500' },
    { icon: Shield, text: t('quiz.productRecommendation.benefits.cartilage'), color: 'text-blue-500' },
    { icon: Leaf, text: t('quiz.productRecommendation.benefits.natural'), color: 'text-green-500' },
    { icon: Award, text: t('quiz.productRecommendation.benefits.clinicallyProven'), color: 'text-purple-500' },
    { icon: Heart, text: t('quiz.productRecommendation.benefits.noSideEffects'), color: 'text-red-500' },
    { icon: TrendingUp, text: t('quiz.productRecommendation.benefits.longLastingEffect'), color: 'text-cyan-500' },
  ];

  const stats = [
    { value: '97%', label: t('quiz.productRecommendation.stats.satisfied') },
    { value: '30', label: t('quiz.productRecommendation.stats.firstResults') },
    { value: '50,000+', label: t('quiz.productRecommendation.stats.successfulCourses') },
  ];

  const reviews = [
    {
      name: t('quiz.productRecommendation.reviews.review1.name'),
      age: t('quiz.productRecommendation.reviews.review1.age'),
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      text: t('quiz.productRecommendation.reviews.review1.text'),
      rating: 5,
      verified: true,
    },
    {
      name: t('quiz.productRecommendation.reviews.review2.name'),
      age: t('quiz.productRecommendation.reviews.review2.age'),
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      text: t('quiz.productRecommendation.reviews.review2.text'),
      rating: 5,
      verified: true,
    },
    {
      name: t('quiz.productRecommendation.reviews.review3.name'),
      age: t('quiz.productRecommendation.reviews.review3.age'),
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
      text: t('quiz.productRecommendation.reviews.review3.text'),
      rating: 5,
      verified: true,
    },
  ];

  const doctorReviews = [
    {
      name: t('quiz.productRecommendation.doctorReviews.doctor1.name'),
      specialty: t('quiz.productRecommendation.doctorReviews.doctor1.specialty'),
      avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop&crop=face',
      text: t('quiz.productRecommendation.doctorReviews.doctor1.text'),
      experience: t('quiz.productRecommendation.doctorReviews.doctor1.experience'),
    },
    {
      name: t('quiz.productRecommendation.doctorReviews.doctor2.name'),
      specialty: t('quiz.productRecommendation.doctorReviews.doctor2.specialty'),
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face',
      text: t('quiz.productRecommendation.doctorReviews.doctor2.text'),
      experience: t('quiz.productRecommendation.doctorReviews.doctor2.experience'),
    },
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

      {/* Hero section with product */}
      <motion.div 
        className="relative text-center pb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Badge */}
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

      {/* Product card */}
      <motion.div 
        className="relative rounded-3xl bg-gradient-to-br from-primary/10 via-card to-accent/10 border border-primary/30 p-5 mb-4 overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
      >
        {/* Glow effect */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
        
        <div className="relative">
          {/* Product header */}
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
            
            {/* Rating */}
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded-lg">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold text-yellow-600">{t('quiz.productRecommendation.rating')}</span>
              </div>
              <span className="text-xs text-muted-foreground">{t('quiz.productRecommendation.reviewsCount')}</span>
            </div>
          </div>

          {/* Benefits list */}
          <div className="grid grid-cols-1 gap-2 mb-4">
            {benefits.map((benefit, index) => (
              <motion.div 
                key={index}
                className="flex items-center gap-3 bg-background/50 rounded-xl p-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.05 }}
              >
                <div className={`w-8 h-8 rounded-full bg-card flex items-center justify-center ${benefit.color}`}>
                  <benefit.icon className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-foreground">{benefit.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-background/50 backdrop-blur">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                <div className="text-lg font-bold text-primary">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Social proof - purchased recently */}
      <motion.div 
        className="flex items-center gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/30 mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        <Users className="w-5 h-5 text-green-500" />
        <p className="text-sm text-foreground">
          <span className="font-semibold text-green-600">{t('quiz.productRecommendation.socialProof.recentPurchases')}</span>
          {' '}{t('quiz.productRecommendation.socialProof.inYourCity')}
        </p>
      </motion.div>

      {/* Customer reviews */}
      <motion.div 
        className="mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <MessageCircle className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">{t('quiz.productRecommendation.reviews.title')}</h3>
        </div>
        
        <div className="space-y-3">
          {reviews.map((review, index) => (
            <motion.div 
              key={index}
              className="p-3 rounded-xl bg-card border border-border"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 + index * 0.1 }}
            >
              <div className="flex items-start gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={review.avatar} alt={review.name} />
                  <AvatarFallback>{review.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-foreground text-sm">{review.name}, {review.age}</span>
                    {review.verified && (
                      <span className="flex items-center gap-1 text-xs text-green-600">
                        <BadgeCheck className="w-3.5 h-3.5" />
                        {t('quiz.productRecommendation.reviews.verified')}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-0.5 mb-2">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">{review.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Doctor reviews */}
      <motion.div 
        className="mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Award className="w-5 h-5 text-blue-500" />
          <h3 className="font-semibold text-foreground">{t('quiz.productRecommendation.doctorReviews.title')}</h3>
        </div>
        
        <div className="space-y-3">
          {doctorReviews.map((doctor, index) => (
            <motion.div 
              key={index}
              className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 + index * 0.1 }}
            >
              <div className="flex items-start gap-3">
                <Avatar className="w-12 h-12 border-2 border-blue-500/30">
                  <AvatarImage src={doctor.avatar} alt={doctor.name} />
                  <AvatarFallback>{doctor.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-foreground">{doctor.name}</span>
                    <BadgeCheck className="w-4 h-4 text-blue-500" />
                  </div>
                  <p className="text-xs text-blue-600 mb-1">{doctor.specialty}</p>
                  <p className="text-xs text-muted-foreground mb-2">{doctor.experience}</p>
                  <div className="relative">
                    <Quote className="w-4 h-4 text-blue-500/30 absolute -left-1 -top-1" />
                    <p className="text-sm text-foreground pl-4 italic">{doctor.text}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Certificates & trust badges */}
      <motion.div 
        className="flex flex-wrap gap-2 justify-center mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7 }}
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

      {/* Manager contact info */}
      <motion.div 
        className="rounded-2xl bg-gradient-to-r from-accent/20 to-primary/10 border border-accent/30 p-4 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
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
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{t('quiz.productRecommendation.callTime')}</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                <span>{t('quiz.productRecommendation.free')}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Free gift */}
      <motion.div 
        className="flex items-center gap-3 p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.9 }}
      >
        <Gift className="w-8 h-8 text-purple-500" />
        <div>
          <p className="text-sm font-medium text-foreground">{t('quiz.productRecommendation.freeGift.title')}</p>
          <p className="text-xs text-muted-foreground">{t('quiz.productRecommendation.freeGift.description')}</p>
        </div>
      </motion.div>

      {/* Guarantee */}
      <motion.div 
        className="flex items-center gap-3 p-3 rounded-xl bg-green-500/10 border border-green-500/30 mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <Shield className="w-8 h-8 text-green-500" />
        <div>
          <p className="text-sm font-medium text-foreground">{t('quiz.productRecommendation.guaranteeTitle')}</p>
          <p className="text-xs text-muted-foreground">{t('quiz.productRecommendation.guaranteeDescription')}</p>
        </div>
      </motion.div>

      {/* CTA Button - Fixed at bottom */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.1 }}
      >
        <Button 
          onClick={onContinue}
          className="w-full h-14 text-lg font-semibold rounded-2xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/25"
        >
          {t('quiz.productRecommendation.cta')}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
        
        <p className="text-center text-xs text-muted-foreground mt-2">
          {t('quiz.productRecommendation.stepsLeft')}
        </p>
      </motion.div>
    </div>
  );
}
