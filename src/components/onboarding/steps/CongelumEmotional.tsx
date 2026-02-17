import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { 
  Heart, Sunrise, ArrowRight, Star, Quote, 
  Footprints, SmilePlus, TreePine, CheckCircle2
} from 'lucide-react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';
import CongelumPersonalBadge from './CongelumPersonalBadge';

interface Props { onContinue?: () => void; }

export default function CongelumEmotional({ onContinue }: Props) {
  const { t, i18n } = useTranslation();

  const stories = [
    { key: 'story1', avatar: 0, icon: Footprints },
    { key: 'story2', avatar: 1, icon: Sunrise },
    { key: 'story3', avatar: 2, icon: SmilePlus },
  ];

  const lifeChanges = [
    { icon: Footprints, textKey: 'walk', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { icon: Sunrise, textKey: 'morning', color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { icon: TreePine, textKey: 'outdoor', color: 'text-green-500', bg: 'bg-green-500/10' },
    { icon: Heart, textKey: 'joy', color: 'text-rose-500', bg: 'bg-rose-500/10' },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <CongelumPersonalBadge variant="emotional" />

      <motion.div className="text-center mb-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <motion.div className="text-4xl mb-3" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>🌅</motion.div>
        <h1 className="text-2xl font-bold text-foreground mb-2">{t('congelum.emotional.title')}</h1>
        <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">{t('congelum.emotional.subtitle')}</p>
      </motion.div>

      <motion.div className="relative rounded-2xl overflow-hidden mb-5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
        <div className="bg-gradient-to-br from-rose-50 via-amber-50 to-orange-50 dark:from-rose-950/30 dark:via-amber-950/20 dark:to-orange-950/20 p-6 flex flex-col items-center border border-border rounded-2xl">
          <img src={congelumBoxTube} alt="Congelum" className="h-36 object-contain drop-shadow-lg mb-3" />
          <p className="text-sm font-medium text-foreground/80 italic text-center max-w-[260px]">«{t('congelum.emotional.productQuote')}»</p>
        </div>
      </motion.div>

      <motion.div className="grid grid-cols-2 gap-2.5 mb-5" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        {lifeChanges.map((item, i) => (
          <motion.div key={i} className={`p-3.5 rounded-2xl ${item.bg} border border-border text-center`} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.08 }}>
            <item.icon className={`w-6 h-6 mx-auto mb-2 ${item.color}`} />
            <span className="text-xs font-medium text-foreground">{t(`congelum.emotional.${item.textKey}`)}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div className="mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        <h3 className="font-bold text-foreground mb-3 text-center text-sm">{t('congelum.emotional.storiesTitle')}</h3>
        <div className="space-y-3">
          {stories.map((story, i) => (
            <motion.div key={i} className="rounded-2xl bg-card border border-border p-4" initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.1 }}>
              <Quote className="w-4 h-4 text-primary/20 mb-2" />
              <p className="text-sm text-foreground leading-relaxed mb-3 italic">
                "{t(`congelum.emotional.${story.key}.text`)}"
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar className="w-8 h-8 border border-border">
                    <AvatarImage src={getTestimonialAvatar(i18n.language, story.avatar)} />
                  </Avatar>
                  <p className="text-xs font-semibold text-foreground">
                    {t(`congelum.emotional.${story.key}.name`)}, {t(`congelum.emotional.${story.key}.age`)} {t('congelum.emotional.ageYears')}
                  </p>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div className="rounded-2xl bg-primary/5 border border-primary/20 p-5 mb-6 text-center" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
        <p className="text-4xl font-bold text-primary mb-1">{t('congelum.emotional.stat')}</p>
        <p className="text-sm text-muted-foreground">{t('congelum.emotional.statLabel')}</p>
        <div className="flex justify-center gap-1 mt-2">
          {[...Array(5)].map((_, i) => <CheckCircle2 key={i} className="w-4 h-4 text-emerald-500" />)}
        </div>
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg">
          <span className="flex items-center gap-2">
            {t('congelum.emotional.cta')}
            <Heart className="w-5 h-5" />
          </span>
        </Button>
      </motion.div>
    </div>
  );
}
