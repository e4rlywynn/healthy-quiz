import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { 
  Crown, ArrowRight, Shield, Gem, Star, 
  CheckCircle2, Sparkles, Award, Zap
} from 'lucide-react';
import { useRegion } from '@/hooks/useRegion';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';
import CongelumPersonalBadge from './CongelumPersonalBadge';

interface Props { onContinue?: () => void; }

export default function CongelumPremium({ onContinue }: Props) {
  const { t } = useTranslation();
  const { doctor: famousDoctor } = useRegion();

  const features = [
    { icon: Zap, textKey: 'instant', subKey: 'instantSub' },
    { icon: Shield, textKey: 'restoration', subKey: 'restorationSub' },
    { icon: Gem, textKey: 'natural', subKey: 'naturalSub' },
    { icon: Award, textKey: 'certified', subKey: 'certifiedSub' },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <CongelumPersonalBadge variant="premium" />

      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/15 to-yellow-500/15 border border-amber-500/30 mb-3" initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
          <Crown className="w-4 h-4 text-amber-500" />
          <span className="text-sm font-bold text-amber-600">{t('congelum.premium.badge')}</span>
        </motion.div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">CONGELUM</h1>
        <p className="text-sm text-muted-foreground mt-1">{t('congelum.premium.subtitle')}</p>
      </motion.div>

      <motion.div className="relative rounded-2xl overflow-hidden mb-5 border border-border" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-amber-500/10 rounded-full blur-3xl" />
          <motion.div className="flex justify-center relative z-10" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, type: 'spring' }}>
            <img src={congelumBoxTube} alt="Congelum" className="h-48 object-contain drop-shadow-[0_20px_50px_rgba(251,191,36,0.15)]" />
          </motion.div>
          <div className="flex justify-center gap-1.5 mt-4 relative z-10">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
            <span className="text-xs text-white/60 ml-1">4.9 / 5</span>
          </div>
        </div>
      </motion.div>

      <motion.div className="rounded-2xl bg-primary/5 border border-primary/20 p-4 mb-5 flex items-center gap-3" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
        <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-primary/30 flex-shrink-0">
          <img src={famousDoctor.image} alt={famousDoctor.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="text-[11px] text-primary font-medium">{t('congelum.premium.recommends')}</p>
          <p className="text-sm font-bold text-foreground">{famousDoctor.name}</p>
          <p className="text-[11px] text-muted-foreground">{famousDoctor.title}</p>
        </div>
      </motion.div>

      <div className="space-y-2.5 mb-5">
        {features.map((f, i) => (
          <motion.div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-card border border-border" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.08 }}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/15 to-primary/15 flex items-center justify-center flex-shrink-0">
              <f.icon className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{t(`congelum.premium.${f.textKey}`)}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{t(`congelum.premium.${f.subKey}`)}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div className="flex justify-between items-center p-4 rounded-2xl bg-muted/30 border border-border mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
        {[
          { val: '50K+', label: t('congelum.premium.clients') },
          { val: '97%', label: t('congelum.premium.satisfied') },
          { val: '30', label: t('congelum.premium.daysResult') },
        ].map((s, i) => (
          <div key={i} className="text-center flex-1">
            <p className="text-lg font-bold text-foreground">{s.val}</p>
            <p className="text-[10px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </motion.div>

      <motion.div className="rounded-2xl bg-emerald-500/5 border border-emerald-500/20 p-4 mb-6 flex items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        <CheckCircle2 className="w-8 h-8 text-emerald-500 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-foreground">{t('congelum.premium.guaranteeTitle')}</p>
          <p className="text-xs text-muted-foreground">{t('congelum.premium.guaranteeDesc')}</p>
        </div>
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/25">
          <span className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            {t('congelum.premium.cta')}
            <ArrowRight className="w-5 h-5" />
          </span>
        </Button>
      </motion.div>
    </div>
  );
}
