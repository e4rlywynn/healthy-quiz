import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { trackEvent } from '@/lib/analytics';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import { 
  ArrowRight, Shield, Clock, Target, Users, Sparkles,
  CheckCircle2, Star, Activity, Heart, Brain, LogIn
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLogo } from '@/components/AppLogo';

const LandingPage = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    trackEvent('page_visit', { page: 'landing' });
  }, []);

  const benefitKeys = [
    { icon: Target, key: 'personalPlan' },
    { icon: Clock, key: 'result30Days' },
    { icon: Shield, key: 'scientificApproach' },
    { icon: Users, key: 'clients47k' },
  ];

  const featureKeys = ['painReduction', 'mobilityImprovement', 'noPainkillers', 'sleepWithoutPain'] as const;

  const testimonials = [
    { nameKey: 'landing.testimonial1Name', locationKey: 'landing.testimonial1Location', textKey: 'landing.testimonial1Text', rating: 5, daysAgo: 3 },
    { nameKey: 'landing.testimonial2Name', locationKey: 'landing.testimonial2Location', textKey: 'landing.testimonial2Text', rating: 5, daysAgo: 7 },
    { nameKey: 'landing.testimonial3Name', locationKey: 'landing.testimonial3Location', textKey: 'landing.testimonial3Text', rating: 5, daysAgo: 12 },
    { nameKey: 'landing.testimonial4Name', locationKey: 'landing.testimonial4Location', textKey: 'landing.testimonial4Text', rating: 5, daysAgo: 5 },
  ];

  const howItWorksSteps = [
    { step: 1, icon: Brain, key: 'step1' },
    { step: 2, icon: Activity, key: 'step2' },
    { step: 3, icon: Heart, key: 'step3' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <header className="px-6 py-4 flex items-center justify-between">
        <AppLogo size="md" />
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>

      <main className="px-6 pb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-md mx-auto text-center space-y-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            {t('landing.freeBadge')}
          </motion.div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
            {t('landing.heroTitle')}{' '}
            <span className="text-primary">{t('landing.heroHighlight')}</span>
          </h1>

          <p className="text-lg text-muted-foreground">{t('landing.heroSubtitle')}</p>

          <div className="space-y-3 text-left py-4">
            {featureKeys.map((key, index) => (
              <motion.div key={key} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + index * 0.1 }} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-foreground">{t(`landing.featuresList.${key}`)}</span>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }}>
            <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
              {t('landing.ctaButton')}
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <p className="text-xs text-muted-foreground mt-3">{t('landing.ctaDuration')}</p>
            <p className="text-xs text-primary/70 mt-1 font-medium">{t('landing.ctaVideoHint')}</p>
          </motion.div>
        </motion.div>

        <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="max-w-md mx-auto mt-12">
          <h2 className="text-xl font-bold text-center mb-6">{t('landing.benefitsTitle')}</h2>
          <div className="grid grid-cols-2 gap-4">
            {benefitKeys.map((benefit, index) => (
              <motion.div key={benefit.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + index * 0.1 }} className="bg-card rounded-xl p-4 border border-border">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <benefit.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1">{t(`landing.benefitsList.${benefit.key}.title`)}</h3>
                <p className="text-xs text-muted-foreground">{t(`landing.benefitsList.${benefit.key}.description`)}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="max-w-md mx-auto mt-12">
          <h2 className="text-xl font-bold text-center mb-6">{t('landing.testimonialsTitle')}</h2>
          <div className="space-y-4">
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1 + index * 0.1 }} className="bg-card rounded-xl p-5 border border-border">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-muted-foreground/60">{testimonial.daysAgo}d ago</span>
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-3">"{t(testimonial.textKey)}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={getTestimonialAvatar(i18n.language, index)} alt="" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{t(testimonial.nameKey)}</p>
                      <p className="text-xs text-muted-foreground">{t(testimonial.locationKey)}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-primary/70 bg-primary/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {t('landing.verifiedBuyer')}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }} className="max-w-md mx-auto mt-12">
          <h2 className="text-xl font-bold text-center mb-6">{t('landing.howItWorksTitle')}</h2>
          <div className="space-y-4">
            {howItWorksSteps.map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 + index * 0.1 }} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{t(`landing.howItWorks.${item.key}.title`)}</h3>
                  <p className="text-sm text-muted-foreground">{t(`landing.howItWorks.${item.key}.description`)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }} className="max-w-md mx-auto mt-12 text-center">
          <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl p-6 border border-primary/30">
            <h3 className="text-xl font-bold text-foreground mb-2">{t('landing.bottomCtaTitle')}</h3>
            <p className="text-muted-foreground mb-4">{t('landing.bottomCtaSubtitle')}</p>
            <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold">
              {t('landing.ctaButton')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <p className="text-xs text-muted-foreground mt-3">{t('landing.ctaDuration')}</p>
            <p className="text-xs text-primary/70 mt-1 font-medium">{t('landing.ctaVideoHintEmoji')}</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="max-w-md mx-auto mt-8 text-center text-xs text-muted-foreground">
          <p>{t('landing.trustText')}</p>
        </motion.div>
      </main>
    </div>
  );
};

export default LandingPage;
