import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { 
  ArrowRight, Atom, FlaskConical, Leaf, Droplets, 
  Shield, Award, CheckCircle2, TrendingDown, Star, Quote, Beaker
} from 'lucide-react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';
import { useRegion } from '@/hooks/useRegion';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props { onContinue?: () => void; }

const ingredients = [
  { 
    name: 'Glucosamine HCl', dose: '1500mg', icon: Atom, 
    descKey: 'Восстановление хрящевой ткани',
    detailKey: 'Стимулирует выработку коллагена и гиалуроновой кислоты для регенерации суставного хряща',
    color: 'text-blue-500', bg: 'bg-blue-500/10'
  },
  { 
    name: 'Chondroitin Sulfate', dose: '1200mg', icon: FlaskConical,
    descKey: 'Защита суставов от разрушения',
    detailKey: 'Удерживает воду в хрящевой ткани, обеспечивая амортизацию и эластичность суставов',
    color: 'text-purple-500', bg: 'bg-purple-500/10'
  },
  { 
    name: 'MSM', dose: '500mg', icon: Leaf,
    descKey: 'Мощное противовоспалительное действие',
    detailKey: 'Органическая сера снижает воспаление и отёчность, ускоряет восстановление тканей',
    color: 'text-green-500', bg: 'bg-green-500/10'
  },
  { 
    name: 'Menthol', dose: '5%', icon: Droplets,
    descKey: 'Мгновенное охлаждение и обезболивание',
    detailKey: 'Активирует холодовые рецепторы, блокируя болевые сигналы в течение 30 секунд',
    color: 'text-cyan-500', bg: 'bg-cyan-500/10'
  },
];

export default function CongelumIngredients({ onContinue }: Props) {
  const { t, i18n } = useTranslation();
  const { doctor } = useRegion();

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 mb-3">
          <Beaker className="w-4 h-4 text-purple-500" />
          <span className="text-xs font-semibold text-purple-600">{t('congelum.ingredients.badge', 'Научная формула')}</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground">{t('congelum.ingredients.title', 'Что внутри Congelum')}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t('congelum.ingredients.subtitle', '4 активных компонента в оптимальной дозировке')}</p>
      </motion.div>

      {/* Product */}
      <motion.div className="rounded-2xl bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/30 dark:to-blue-950/30 border border-border p-5 mb-4 flex justify-center" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-36 object-contain" />
      </motion.div>

      {/* Synergy note */}
      <motion.div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-3 mb-4 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
        <p className="text-xs font-medium text-foreground">{t('congelum.ingredients.synergy', '🔬 Синергетическая формула — компоненты усиливают действие друг друга в 3 раза')}</p>
      </motion.div>

      {/* Ingredients detailed */}
      <div className="space-y-3 mb-4">
        {ingredients.map((ing, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="rounded-xl bg-card border border-border p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-lg ${ing.bg} flex items-center justify-center flex-shrink-0`}>
                <ing.icon className={`w-5 h-5 ${ing.color}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-foreground">{ing.name}</span>
                  <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">{ing.dose}</span>
                </div>
                <p className="text-xs font-medium text-foreground/80">{t(`congelum.ingredients.${ing.name.toLowerCase().replace(/\s/g, '')}.desc`, ing.descKey)}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed pl-[52px]">{t(`congelum.ingredients.${ing.name.toLowerCase().replace(/\s/g, '')}.detail`, ing.detailKey)}</p>
          </motion.div>
        ))}
      </div>

      {/* Comparison with analogs */}
      <motion.div className="rounded-2xl bg-card border border-border p-4 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
        <h3 className="font-bold text-foreground mb-3 text-sm">{t('congelum.ingredients.vsTitle', 'Congelum vs Обычные средства')}</h3>
        <div className="space-y-2">
          {[
            { label: t('congelum.ingredients.vs1Label', 'Глюкозамин'), congelum: '1500mg', others: '500-800mg' },
            { label: t('congelum.ingredients.vs2Label', 'Хондроитин'), congelum: '1200mg', others: '400-600mg' },
            { label: t('congelum.ingredients.vs3Label', 'MSM'), congelum: '500mg', others: t('congelum.ingredients.vs3Others', 'Отсутствует') },
            { label: t('congelum.ingredients.vs4Label', 'Охлаждающий эффект'), congelum: '✓ Menthol 5%', others: '✗' },
          ].map((row, i) => (
            <div key={i} className="grid grid-cols-3 gap-2 text-xs py-1.5 border-b border-border last:border-0">
              <span className="text-muted-foreground">{row.label}</span>
              <span className="text-primary font-semibold text-center">{row.congelum}</span>
              <span className="text-destructive/60 text-center">{row.others}</span>
            </div>
          ))}
          <div className="grid grid-cols-3 gap-2 text-[10px] text-muted-foreground">
            <span></span>
            <span className="text-center font-medium">Congelum</span>
            <span className="text-center">{t('congelum.ingredients.othersLabel', 'Аналоги')}</span>
          </div>
        </div>
      </motion.div>

      {/* Doctor note */}
      <motion.div className="rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 p-4 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <div className="flex items-center gap-3 mb-2">
          <img src={doctor.image} alt="" className="w-10 h-10 rounded-lg object-cover border border-primary/20" />
          <div>
            <p className="text-xs font-bold text-foreground">{doctor.name}</p>
            <p className="text-[10px] text-muted-foreground">{doctor.title}</p>
          </div>
        </div>
        <p className="text-xs text-foreground italic">«{t('congelum.ingredients.doctorNote', 'Дозировки в Congelum соответствуют международным стандартам. Это именно те концентрации, которые доказали эффективность в клинических испытаниях.')}»</p>
      </motion.div>

      {/* Stats + certifications */}
      <motion.div className="grid grid-cols-2 gap-3 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        <div className="bg-primary/10 rounded-xl border border-primary/20 p-3 text-center">
          <TrendingDown className="w-4 h-4 text-primary mx-auto mb-1" />
          <p className="text-lg font-bold text-primary">-91%</p>
          <p className="text-[10px] text-muted-foreground">{t('congelum.ingredients.painStat', 'боли за 30 дней')}</p>
        </div>
        <div className="bg-emerald-500/10 rounded-xl border border-emerald-500/20 p-3 text-center">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-emerald-600">97%</p>
          <p className="text-[10px] text-muted-foreground">{t('congelum.ingredients.effectStat', 'эффективность')}</p>
        </div>
      </motion.div>

      <motion.div className="flex flex-wrap gap-2 justify-center mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
        {[{ icon: Shield, text: 'ISO 9001' }, { icon: Award, text: 'GMP' }, { icon: Leaf, text: t('congelum.ingredients.naturalBadge', '100% натуральный') }].map((b, i) => (
          <div key={i} className="px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs font-medium text-muted-foreground flex items-center gap-1.5">
            <b.icon className="w-3.5 h-3.5 text-primary" /> {b.text}
          </div>
        ))}
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl">
          <span className="flex items-center gap-2">{t('congelum.ingredients.cta', 'Попробовать Congelum')} <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
