import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { 
  ArrowRight, Gift, Check, Star, Quote, Shield, Award, CheckCircle2,
  Users, Timer, BadgeCheck, Truck
} from 'lucide-react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import { useRegion } from '@/hooks/useRegion';
import { useState, useEffect } from 'react';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';
import CongelumPersonalBadge from './CongelumPersonalBadge';

interface Props { onContinue?: () => void; }

export default function CongelumBundle({ onContinue }: Props) {
  const { t, i18n } = useTranslation();
  const { doctor } = useRegion();
  const [selectedBundle, setSelectedBundle] = useState(1);
  const [timeLeft, setTimeLeft] = useState({ minutes: 11, seconds: 42 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { minutes: prev.minutes - 1, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const bundles = [
    { title: t('congelum.bundle.opt1Title', '1 упаковка'), desc: t('congelum.bundle.opt1Desc', 'Пробный курс на 2 недели'), badge: '', savings: '', popular: false },
    { title: t('congelum.bundle.opt2Title', '2 + 1 в подарок'), desc: t('congelum.bundle.opt2Desc', 'Оптимальный курс на 6 недель'), badge: t('congelum.bundle.opt2Badge', 'Популярный'), savings: t('congelum.bundle.opt2Save', 'Экономия 33%'), popular: true },
    { title: t('congelum.bundle.opt3Title', '3 + 2 в подарок'), desc: t('congelum.bundle.opt3Desc', 'Полный курс восстановления 10 недель'), badge: t('congelum.bundle.opt3Badge', 'Лучшая цена'), savings: t('congelum.bundle.opt3Save', 'Экономия 40%'), popular: false },
  ];

  const benefits = [
    { icon: Truck, text: t('congelum.bundle.benefit1', 'Бесплатная экспресс-доставка') },
    { icon: Shield, text: t('congelum.bundle.benefit2', '30-дневная гарантия возврата') },
    { icon: BadgeCheck, text: t('congelum.bundle.benefit3', 'Оригинальная продукция GMP') },
    { icon: Gift, text: t('congelum.bundle.benefit4', 'Бесплатная консультация врача') },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <CongelumPersonalBadge variant="bundle" />

      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Gift className="w-8 h-8 text-primary mx-auto mb-2" />
        <h1 className="text-2xl font-bold text-foreground">{t('congelum.bundle.title', 'Выберите свой курс Congelum')}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t('congelum.bundle.subtitle', 'Чем дольше курс — тем лучше результат')}</p>
      </motion.div>

      {/* Timer */}
      <motion.div className="rounded-2xl bg-gradient-to-r from-destructive/90 to-destructive p-3.5 mb-5 text-destructive-foreground border border-destructive/20" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Timer className="w-5 h-5" />
            <div>
              <p className="text-xs font-medium opacity-90">{t('congelum.bundle.offerTitle', 'Специальное предложение')}</p>
              <p className="text-sm font-bold">{t('congelum.bundle.offerDiscount', 'Скидка до 40% на наборы')}</p>
            </div>
          </div>
          <p className="text-xl font-mono font-bold">{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}</p>
        </div>
      </motion.div>

      {/* Product */}
      <motion.div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 mb-5 flex justify-center border border-border" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-36 object-contain drop-shadow-[0_15px_30px_rgba(0,150,255,0.2)]" />
      </motion.div>

      {/* Bundle options */}
      <div className="space-y-2.5 mb-5">
        {bundles.map((opt, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.3 + i * 0.08 }} 
            className={`rounded-xl border-2 p-4 cursor-pointer transition-all ${
              selectedBundle === i 
                ? 'border-primary bg-primary/5 shadow-md shadow-primary/10' 
                : 'border-border bg-card hover:border-primary/30'
            }`}
            onClick={() => setSelectedBundle(i)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${selectedBundle === i ? 'border-primary bg-primary' : 'border-muted-foreground/30'}`}>
                  {selectedBundle === i && <Check className="w-3 h-3 text-primary-foreground" />}
                </div>
                <div>
                  <p className="font-bold text-foreground">{opt.title}</p>
                  <p className="text-xs text-muted-foreground">{opt.desc}</p>
                  {opt.savings && <p className="text-xs text-primary font-semibold mt-0.5">{opt.savings}</p>}
                </div>
              </div>
              {opt.badge && (
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                  i === 2 ? 'bg-primary text-primary-foreground' : 'bg-amber-500/15 text-amber-600 border border-amber-500/30'
                }`}>{opt.badge}</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Why full course */}
      <motion.div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        <h3 className="text-sm font-bold text-foreground mb-2">{t('congelum.bundle.whyFullTitle', '📊 Почему полный курс эффективнее?')}</h3>
        <div className="space-y-1.5">
          {[
            t('congelum.bundle.whyFull1', 'Неделя 1-2: Снятие боли и воспаления'),
            t('congelum.bundle.whyFull2', 'Неделя 3-6: Восстановление хрящевой ткани'),
            t('congelum.bundle.whyFull3', 'Неделя 7-10: Закрепление результата и профилактика'),
          ].map((text, i) => (
            <div key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
              <span className="text-xs text-foreground">{text}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Benefits */}
      <motion.div className="space-y-2 mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
        {benefits.map((b, i) => (
          <div key={i} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-muted/30">
            <b.icon className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-sm text-foreground">{b.text}</span>
          </div>
        ))}
      </motion.div>

      {/* Stats */}
      <motion.div className="flex justify-between items-center p-3.5 rounded-2xl bg-muted/30 border border-border mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        {[
          { val: '50K+', label: t('congelum.bundle.clientsStat', 'клиентов') },
          { val: '-91%', label: t('congelum.bundle.painStat', 'боли') },
          { val: '97%', label: t('congelum.bundle.satisfiedStat', 'довольны') },
        ].map((s, i) => (
          <div key={i} className="text-center flex-1">
            <p className="text-lg font-bold text-foreground">{s.val}</p>
            <p className="text-[9px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Testimonial */}
      <motion.div className="rounded-2xl bg-card border border-border p-4 mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        <Quote className="w-4 h-4 text-primary/20 mb-2" />
        <p className="text-sm text-foreground italic mb-2">"{t('congelum.bundle.testimonial', 'Взяла набор 3+2, потому что хотела пройти полный курс. Лучшее решение — боль ушла полностью к 8-й неделе!')}"</p>
        <div className="flex items-center gap-2">
          <Avatar className="w-7 h-7 border border-border"><AvatarImage src={getTestimonialAvatar(i18n.language, 3)} /></Avatar>
          <span className="text-xs font-medium text-muted-foreground">{t('congelum.bundle.testimonialAuthor', 'Мария, 61 год')}</span>
          <div className="flex gap-0.5 ml-auto">{[...Array(5)].map((_, j) => <Star key={j} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}</div>
        </div>
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg">
          <span className="flex items-center gap-2">{t('congelum.bundle.cta', 'Выбрать набор')} <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
