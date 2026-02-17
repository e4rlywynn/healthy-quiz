import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, Star, CheckCircle2, Sparkles, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';

const LandingSocialProof = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const reviews = [
    { nameKey: 'landing.testimonial1Name', textKey: 'landing.testimonial1Text', rating: 5, resultKey: 'landing.socialProof.result1' },
    { nameKey: 'landing.testimonial2Name', textKey: 'landing.testimonial2Text', rating: 5, resultKey: 'landing.socialProof.result2' },
    { nameKey: 'landing.testimonial3Name', textKey: 'landing.testimonial3Text', rating: 5, resultKey: 'landing.socialProof.result3' },
    { nameKey: 'landing.testimonial4Name', textKey: 'landing.testimonial4Text', rating: 5, resultKey: 'landing.socialProof.result4' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="px-6 py-4 flex items-center justify-end max-w-md mx-auto">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto space-y-8">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            {t('landing.socialProof.badge')}
          </div>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-3xl font-bold text-foreground text-center leading-tight">
          {t('landing.socialProof.title')}{' '}
          <span className="text-primary">{t('landing.socialProof.titleHighlight')}</span>
        </motion.h1>

        <div className="space-y-3">
          {reviews.map((review, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="bg-card rounded-xl p-4 border border-border">
              <div className="flex items-center gap-3 mb-2">
                <img src={getTestimonialAvatar(i18n.language, i)} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div className="flex-1">
                  <p className="font-semibold text-foreground text-sm">{t(review.nameKey)}</p>
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                  {t(review.resultKey)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">"{t(review.textKey)}"</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="space-y-3">
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.socialProof.cta')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="w-3 h-3" />
            {t('landing.socialProof.ctaHint')}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingSocialProof;
