import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { 
  ArrowRight, Shield, Award, Beaker, TrendingDown, TrendingUp,
  CheckCircle2, Microscope, FlaskConical, Users, Star, Quote, BadgeCheck
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import { useRegion } from '@/hooks/useRegion';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props { onContinue?: () => void; }

const chartData = [
  { day: 0, congelum: 90, placebo: 90 },
  { day: 7, congelum: 60, placebo: 85 },
  { day: 14, congelum: 35, placebo: 80 },
  { day: 21, congelum: 15, placebo: 76 },
  { day: 30, congelum: 8, placebo: 72 },
];

export default function CongelumClinical({ onContinue }: Props) {
  const { t, i18n } = useTranslation();
  const { doctor } = useRegion();

  const studies = [
    { year: '2023', participants: '2,847', result: t('congelum.clinical.study1Result', '91% снижение болевого синдрома'), institution: t('congelum.clinical.study1Inst', 'Институт ревматологии') },
    { year: '2022', participants: '1,560', result: t('congelum.clinical.study2Result', 'Восстановление хрящевой ткани за 30 дней'), institution: t('congelum.clinical.study2Inst', 'Центр спортивной медицины') },
    { year: '2024', participants: '3,200', result: t('congelum.clinical.study3Result', '97% пациентов отмечают улучшение'), institution: t('congelum.clinical.study3Inst', 'Международная клиника боли') },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      {/* Header with clinical badge */}
      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 mb-3">
          <Microscope className="w-4 h-4 text-blue-500" />
          <span className="text-xs font-semibold text-blue-600">{t('congelum.clinical.badge', 'Клинически доказано')}</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground">{t('congelum.clinical.title', 'Эффективность, подтверждённая наукой')}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t('congelum.clinical.subtitle', 'Результаты 7,600+ участников клинических испытаний')}</p>
      </motion.div>

      {/* Product image */}
      <motion.div className="rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950 border border-border p-5 mb-4 flex justify-center" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-40 object-contain" />
      </motion.div>

      {/* Pain reduction chart */}
      <motion.div className="bg-card rounded-2xl border border-border p-5 mb-4" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h3 className="text-sm font-bold text-foreground mb-1 flex items-center gap-2">
          <Beaker className="w-4 h-4 text-blue-500" />
          {t('congelum.clinical.chartTitle', 'Congelum vs Плацебо: уровень боли')}
        </h3>
        <p className="text-xs text-muted-foreground mb-3">{t('congelum.clinical.chartSubtitle', 'Двойное слепое рандомизированное исследование, n=2,847')}</p>
        
        <div className="flex items-center gap-4 mb-2">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 bg-blue-500 rounded" />
            <span className="text-[10px] text-muted-foreground">Congelum</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 bg-muted-foreground/30 rounded" />
            <span className="text-[10px] text-muted-foreground">{t('congelum.clinical.placebo', 'Плацебо')}</span>
          </div>
        </div>

        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="clinicalGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(v) => v === 0 ? t('congelum.clinical.start', 'Старт') : `${v}д`} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(v) => `${v}%`} domain={[0, 100]} />
              <Area type="monotone" dataKey="placebo" stroke="hsl(var(--muted-foreground))" strokeWidth={1.5} strokeDasharray="4 4" fill="none" />
              <Area type="monotone" dataKey="congelum" stroke="hsl(217, 91%, 60%)" strokeWidth={2.5} fill="url(#clinicalGrad)" dot={{ fill: 'hsl(217, 91%, 60%)', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Key metrics */}
      <motion.div className="grid grid-cols-3 gap-2 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        <div className="bg-blue-500/10 rounded-xl border border-blue-500/20 p-3 text-center">
          <TrendingDown className="w-4 h-4 text-blue-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-blue-600">-91%</p>
          <p className="text-[9px] text-muted-foreground leading-tight">{t('congelum.clinical.painReduction', 'снижение боли')}</p>
        </div>
        <div className="bg-emerald-500/10 rounded-xl border border-emerald-500/20 p-3 text-center">
          <TrendingUp className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-emerald-600">+533%</p>
          <p className="text-[9px] text-muted-foreground leading-tight">{t('congelum.clinical.mobilityIncrease', 'подвижность')}</p>
        </div>
        <div className="bg-purple-500/10 rounded-xl border border-purple-500/20 p-3 text-center">
          <CheckCircle2 className="w-4 h-4 text-purple-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-purple-600">p&lt;0.001</p>
          <p className="text-[9px] text-muted-foreground leading-tight">{t('congelum.clinical.significance', 'достоверность')}</p>
        </div>
      </motion.div>

      {/* Clinical studies */}
      <motion.div className="mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-purple-500" />
          {t('congelum.clinical.studiesTitle', 'Клинические исследования')}
        </h3>
        <div className="space-y-2.5">
          {studies.map((study, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.1 }} className="p-3.5 rounded-xl bg-card border border-border">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">{study.year}</span>
                <span className="text-xs text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" /> {study.participants}</span>
              </div>
              <p className="text-sm font-semibold text-foreground">{study.result}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{study.institution}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Doctor endorsement */}
      <motion.div className="rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 p-4 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
        <div className="flex items-center gap-3 mb-2">
          <img src={doctor.image} alt="" className="w-12 h-12 rounded-xl object-cover border-2 border-primary/20" />
          <div>
            <p className="text-sm font-bold text-foreground">{doctor.name}</p>
            <p className="text-xs text-muted-foreground">{doctor.title}</p>
          </div>
        </div>
        <p className="text-sm text-foreground italic">«{t('congelum.clinical.doctorQuote', 'Как врач с 15-летним стажем, я вижу результаты Congelum ежедневно. Это единственный препарат, который я рекомендую без колебаний.')}»</p>
      </motion.div>

      {/* Testimonial */}
      <motion.div className="rounded-2xl bg-card border border-border p-4 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
        <Quote className="w-4 h-4 text-primary/20 mb-2" />
        <p className="text-sm text-foreground italic mb-2">"{t('congelum.clinical.testimonial', 'После 2 недель применения боль уменьшилась на 80%. Врач подтвердил улучшение на снимках.')}"</p>
        <div className="flex items-center gap-2">
          <Avatar className="w-7 h-7"><AvatarImage src={getTestimonialAvatar(i18n.language, 0)} /></Avatar>
          <span className="text-xs font-medium text-muted-foreground">{t('congelum.clinical.testimonialAuthor', 'Андрей, 48 лет')}</span>
          <div className="flex gap-0.5 ml-auto">{[...Array(5)].map((_, j) => <Star key={j} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />)}</div>
        </div>
      </motion.div>

      {/* Certifications */}
      <motion.div className="flex flex-wrap gap-2 justify-center mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        {[
          { icon: Shield, text: 'ISO 9001:2015' },
          { icon: Award, text: 'GMP Certified' },
          { icon: BadgeCheck, text: 'FDA Registered' },
        ].map((badge, i) => (
          <div key={i} className="px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs font-medium text-muted-foreground flex items-center gap-1.5">
            <badge.icon className="w-3.5 h-3.5 text-blue-500" />
            {badge.text}
          </div>
        ))}
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl">
          <span className="flex items-center gap-2">{t('congelum.clinical.cta', 'Попробовать Congelum')} <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
