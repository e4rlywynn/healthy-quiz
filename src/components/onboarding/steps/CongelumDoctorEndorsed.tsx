import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { 
  ArrowRight, Stethoscope, Star, CheckCircle2, Shield,
  Award, Users, TrendingDown, Quote, BadgeCheck, Heart
} from 'lucide-react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import { useRegion } from '@/hooks/useRegion';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';
import CongelumPersonalBadge from './CongelumPersonalBadge';

interface Props { onContinue?: () => void; }

export default function CongelumDoctorEndorsed({ onContinue }: Props) {
  const { t, i18n } = useTranslation();
  const { doctor } = useRegion();

  const doctorCredentials = [
    { text: t('congelum.doctorEndorsed.cred1', '15+ лет клинической практики'), icon: Award },
    { text: t('congelum.doctorEndorsed.cred2', '47,000+ успешных консультаций'), icon: Users },
    { text: t('congelum.doctorEndorsed.cred3', 'Автор 30+ научных публикаций'), icon: Stethoscope },
  ];

  const whyRecommends = [
    { title: t('congelum.doctorEndorsed.reason1Title', 'Доказанная формула'), desc: t('congelum.doctorEndorsed.reason1Desc', 'Глюкозамин 1500мг + Хондроитин 1200мг — золотой стандарт дозировки') },
    { title: t('congelum.doctorEndorsed.reason2Title', 'Быстрый результат'), desc: t('congelum.doctorEndorsed.reason2Desc', '91% пациентов отмечают облегчение уже в первую неделю') },
    { title: t('congelum.doctorEndorsed.reason3Title', 'Безопасность'), desc: t('congelum.doctorEndorsed.reason3Desc', 'Натуральный состав без побочных эффектов, совместим с другими препаратами') },
    { title: t('congelum.doctorEndorsed.reason4Title', 'Долгосрочный эффект'), desc: t('congelum.doctorEndorsed.reason4Desc', 'Восстановление хрящевой ткани, а не просто маскировка боли') },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <CongelumPersonalBadge variant="doctor" />

      <motion.div className="text-center mb-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-3">
          <Stethoscope className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold text-primary">{t('congelum.doctorEndorsed.badge', 'Рекомендация эксперта')}</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground">{t('congelum.doctorEndorsed.title', 'Почему врачи выбирают Congelum')}</h1>
      </motion.div>

      {/* Doctor hero */}
      <motion.div className="relative rounded-2xl overflow-hidden mb-5 border border-border" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <div className="bg-gradient-to-br from-primary via-primary/90 to-accent p-5">
          <div className="flex items-start gap-4">
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white/30 shadow-xl">
                <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 bg-emerald-500 rounded-full p-1 border-2 border-white">
                <BadgeCheck className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
            <div className="flex-1 text-primary-foreground">
              <span className="text-xs font-medium bg-white/20 px-2 py-0.5 rounded-full">{t('congelum.doctorEndorsed.expertBadge', 'Ведущий эксперт')}</span>
              <h3 className="font-bold text-lg mt-1">{doctor.name}</h3>
              <p className="text-sm opacity-80">{doctor.title}</p>
              <div className="flex gap-0.5 mt-1">{[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}</div>
            </div>
          </div>
          <motion.div className="mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <Quote className="w-5 h-5 text-white/20 mb-1" />
            <p className="text-primary-foreground text-sm italic leading-relaxed">"{t('congelum.doctorEndorsed.mainQuote', 'За 15 лет практики я перепробовал десятки средств для суставов. В 98% случаев Congelum помогает людям с такими же симптомами как у вас.')}"</p>
          </motion.div>
        </div>
      </motion.div>

      {/* Credentials */}
      <motion.div className="space-y-2 mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        {doctorCredentials.map((cred, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.08 }} className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border/50">
            <cred.icon className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-sm text-foreground">{cred.text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Product */}
      <motion.div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 mb-5 flex justify-center border border-border" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-36 object-contain drop-shadow-[0_15px_30px_rgba(0,150,255,0.2)]" />
      </motion.div>

      {/* Why recommends */}
      <motion.div className="mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
        <h3 className="font-bold text-foreground mb-3 text-sm">{t('congelum.doctorEndorsed.whyTitle', 'Почему я рекомендую Congelum:')}</h3>
        <div className="space-y-2.5">
          {whyRecommends.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + i * 0.08 }} className="p-3.5 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm font-semibold text-foreground">{r.title}</span>
              </div>
              <p className="text-xs text-muted-foreground pl-6">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div className="grid grid-cols-2 gap-3 mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
        <div className="bg-primary/10 rounded-xl border border-primary/20 p-3 text-center">
          <TrendingDown className="w-5 h-5 text-primary mx-auto mb-1" />
          <p className="text-xl font-bold text-primary">-91%</p>
          <p className="text-[10px] text-muted-foreground">{t('congelum.doctorEndorsed.painStat', 'снижение боли')}</p>
        </div>
        <div className="bg-emerald-500/10 rounded-xl border border-emerald-500/20 p-3 text-center">
          <Heart className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
          <p className="text-xl font-bold text-emerald-600">97%</p>
          <p className="text-[10px] text-muted-foreground">{t('congelum.doctorEndorsed.satisfiedStat', 'довольных пациентов')}</p>
        </div>
      </motion.div>

      {/* Testimonial */}
      <motion.div className="rounded-2xl bg-card border border-border p-4 mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        <p className="text-xs text-primary font-medium mb-1">{t('congelum.doctorEndorsed.patientLabel', 'Отзыв пациента:')}</p>
        <p className="text-sm text-foreground italic mb-2">"{t('congelum.doctorEndorsed.patientQuote', 'Доктор назначил Congelum после безуспешного лечения другими средствами. Через 3 недели я забыла о боли в коленях!')}"</p>
        <div className="flex items-center gap-2">
          <Avatar className="w-7 h-7 border border-border"><AvatarImage src={getTestimonialAvatar(i18n.language, 1)} /></Avatar>
          <span className="text-xs font-medium text-muted-foreground">{t('congelum.doctorEndorsed.patientName', 'Наталья, 52 года')}</span>
          <div className="flex gap-0.5 ml-auto">{[...Array(5)].map((_, j) => <Star key={j} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}</div>
        </div>
      </motion.div>

      {/* Trust */}
      <motion.div className="flex flex-wrap gap-2 justify-center mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
        {[{ icon: Shield, text: 'ISO 9001' }, { icon: Award, text: 'GMP' }, { icon: BadgeCheck, text: 'FDA' }].map((b, i) => (
          <div key={i} className="px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs font-medium text-muted-foreground flex items-center gap-1.5">
            <b.icon className="w-3.5 h-3.5 text-primary" /> {b.text}
          </div>
        ))}
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg">
          <span className="flex items-center gap-2">{t('congelum.doctorEndorsed.cta', 'Получить рекомендацию')} <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
