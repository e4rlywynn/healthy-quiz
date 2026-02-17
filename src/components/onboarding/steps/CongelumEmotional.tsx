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

interface Props {
  onContinue?: () => void;
}

export default function CongelumEmotional({ onContinue }: Props) {
  const { i18n } = useTranslation();

  const stories = [
    {
      name: 'Мария К.',
      age: 62,
      text: 'Я снова могу играть с внуками в парке. Раньше каждый шаг давался с болью — теперь я живу полной жизнью.',
      avatar: 0,
      icon: Footprints,
    },
    {
      name: 'Андрей В.',
      age: 55,
      text: 'Вернулся к утренним пробежкам через 3 недели. Не верил, что это возможно без операции.',
      avatar: 1,
      icon: Sunrise,
    },
    {
      name: 'Елена Д.',
      age: 48,
      text: 'Наконец-то сплю всю ночь без боли. Просыпаюсь с улыбкой — это бесценно.',
      avatar: 2,
      icon: SmilePlus,
    },
  ];

  const lifeChanges = [
    { icon: Footprints, text: 'Прогулки без боли', color: 'text-emerald-500' },
    { icon: Sunrise, text: 'Лёгкое утро', color: 'text-amber-500' },
    { icon: TreePine, text: 'Активный отдых', color: 'text-green-500' },
    { icon: Heart, text: 'Радость движения', color: 'text-rose-500' },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      {/* Emotional header */}
      <motion.div 
        className="text-center mb-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div 
          className="text-4xl mb-3"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
        >
          🌅
        </motion.div>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Представьте жизнь без боли
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Каждый день — это шанс двигаться свободно, наслаждаться моментами с близкими и чувствовать себя молодым
        </p>
      </motion.div>

      {/* Product with warm glow */}
      <motion.div 
        className="relative rounded-3xl overflow-hidden mb-5"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="bg-gradient-to-br from-rose-50 via-amber-50 to-orange-50 dark:from-rose-950/40 dark:via-amber-950/30 dark:to-orange-950/30 p-6 flex flex-col items-center">
          <img 
            src={congelumBoxTube} 
            alt="Congelum"
            className="h-40 object-contain mb-3"
          />
          <p className="text-sm font-medium text-foreground/80 italic text-center">
            «Верните себе свободу движения»
          </p>
        </div>
      </motion.div>

      {/* What changes with Congelum */}
      <motion.div 
        className="grid grid-cols-2 gap-2.5 mb-5"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {lifeChanges.map((item, i) => (
          <motion.div
            key={i}
            className="p-3.5 rounded-2xl bg-card border border-border text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.08 }}
          >
            <item.icon className={`w-6 h-6 mx-auto mb-2 ${item.color}`} />
            <span className="text-xs font-medium text-foreground">{item.text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Real stories */}
      <motion.div 
        className="mb-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <h3 className="font-bold text-foreground mb-3 text-center">
          Истории наших клиентов
        </h3>
        <div className="space-y-3">
          {stories.map((story, i) => (
            <motion.div
              key={i}
              className="rounded-2xl bg-card border border-border p-4"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + i * 0.12 }}
            >
              <Quote className="w-5 h-5 text-primary/20 mb-2" />
              <p className="text-sm text-foreground leading-relaxed mb-3 italic">
                "{story.text}"
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={getTestimonialAvatar(i18n.language, story.avatar)} />
                  </Avatar>
                  <div>
                    <p className="text-xs font-semibold text-foreground">{story.name}, {story.age} лет</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Emotional stat */}
      <motion.div 
        className="rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 p-5 mb-5 text-center"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <p className="text-4xl font-bold text-primary mb-1">50,000+</p>
        <p className="text-sm text-muted-foreground">людей уже вернули радость движения</p>
        <div className="flex justify-center gap-1 mt-2">
          {[...Array(5)].map((_, i) => (
            <CheckCircle2 key={i} className="w-4 h-4 text-emerald-500" />
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button 
          onClick={onContinue}
          className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl"
        >
          <span className="flex items-center gap-2">
            Начать без боли
            <Heart className="w-5 h-5" />
          </span>
        </Button>
      </motion.div>
    </div>
  );
}
