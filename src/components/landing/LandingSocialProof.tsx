import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, Star, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';

const LandingSocialProof = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const reviews = [
    { nameKey: 'landing.testimonial1Name', textKey: 'landing.testimonial1Text', rating: 5, result: '-67% боли' },
    { nameKey: 'landing.testimonial2Name', textKey: 'landing.testimonial2Text', rating: 5, result: '+84% подвижность' },
    { nameKey: 'landing.testimonial3Name', textKey: 'landing.testimonial3Text', rating: 5, result: 'Без таблеток' },
    { nameKey: 'landing.testimonial4Name', textKey: 'landing.testimonial4Text', rating: 5, result: 'Сон без боли' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="px-6 py-8 max-w-md mx-auto space-y-8">
        {/* Header Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            47 000+ довольных клиентов
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-bold text-foreground text-center leading-tight"
        >
          Присоединяйтесь к тем, кто уже{' '}
          <span className="text-primary">живёт без боли</span>
        </motion.h1>

        {/* Reviews */}
        <div className="space-y-3">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="bg-card rounded-xl p-4 border border-border"
            >
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={getTestimonialAvatar(i18n.language, i)}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="font-semibold text-foreground text-sm">{t(review.nameKey)}</p>
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                  {review.result}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">"{t(review.textKey)}"</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="space-y-3"
        >
          <Button
            size="lg"
            onClick={() => navigate('/quiz')}
            className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group"
          >
            Получить свой план
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="w-3 h-3" />
            Бесплатный тест за 2 минуты
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingSocialProof;
