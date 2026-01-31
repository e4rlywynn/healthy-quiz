import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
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
  Clock
} from 'lucide-react';

interface StepProductRecommendationProps {
  onContinue: () => void;
}

export default function StepProductRecommendation({ onContinue }: StepProductRecommendationProps) {
  const { t } = useTranslation();

  const benefits = [
    { icon: Zap, text: t('quiz.productRecommendation.benefits.painReduction'), color: 'text-yellow-500' },
    { icon: Shield, text: t('quiz.productRecommendation.benefits.cartilage'), color: 'text-blue-500' },
    { icon: Leaf, text: t('quiz.productRecommendation.benefits.natural'), color: 'text-green-500' },
    { icon: Award, text: t('quiz.productRecommendation.benefits.clinicallyProven'), color: 'text-purple-500' },
  ];

  const stats = [
    { value: '97%', label: t('quiz.productRecommendation.stats.satisfied') },
    { value: '30', label: t('quiz.productRecommendation.stats.firstResults') },
    { value: '50,000+', label: t('quiz.productRecommendation.stats.successfulCourses') },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5">
      {/* Hero section with product */}
      <motion.div 
        className="relative text-center pt-4 pb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Badge */}
        <motion.div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-4"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-primary">{t('quiz.productRecommendation.badge')}</span>
        </motion.div>

        <motion.h1 
          className="text-3xl font-bold text-foreground mb-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {t('quiz.productRecommendation.title')}
        </motion.h1>
        
        <motion.p 
          className="text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {t('quiz.productRecommendation.subtitle')}
        </motion.p>
      </motion.div>

      {/* Product card */}
      <motion.div 
        className="relative rounded-3xl bg-gradient-to-br from-primary/10 via-card to-accent/10 border border-primary/30 p-6 mb-6 overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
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
              </div>
              <h2 className="text-2xl font-bold text-foreground">{t('quiz.productRecommendation.productName')}</h2>
              <p className="text-sm text-muted-foreground">{t('quiz.productRecommendation.productDescription')}</p>
            </div>
            
            {/* Rating */}
            <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded-lg">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-bold text-yellow-600">{t('quiz.productRecommendation.rating')}</span>
            </div>
          </div>

          {/* Benefits list */}
          <div className="space-y-3 mb-6">
            {benefits.map((benefit, index) => (
              <motion.div 
                key={index}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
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
                transition={{ delay: 1.1 + index * 0.1 }}
              >
                <div className="text-lg font-bold text-primary">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Manager contact info */}
      <motion.div 
        className="rounded-2xl bg-gradient-to-r from-accent/20 to-primary/10 border border-accent/30 p-4 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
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

      {/* Guarantee */}
      <motion.div 
        className="flex items-center gap-3 p-3 rounded-xl bg-green-500/10 border border-green-500/30 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <Shield className="w-8 h-8 text-green-500" />
        <div>
          <p className="text-sm font-medium text-foreground">{t('quiz.productRecommendation.guaranteeTitle')}</p>
          <p className="text-xs text-muted-foreground">{t('quiz.productRecommendation.guaranteeDescription')}</p>
        </div>
      </motion.div>

      {/* CTA Button */}
      <motion.div 
        className="mt-auto pb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7 }}
      >
        <Button 
          onClick={onContinue}
          className="w-full h-14 text-lg font-semibold rounded-2xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/25"
        >
          {t('quiz.productRecommendation.cta')}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
        
        <p className="text-center text-xs text-muted-foreground mt-3">
          {t('quiz.productRecommendation.stepsLeft')}
        </p>
      </motion.div>
    </div>
  );
}