import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Stethoscope, Star, CheckCircle2 } from 'lucide-react';
import { useRegion } from '@/hooks/useRegion';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props { onContinue?: () => void; }

export default function CongelumDoctorEndorsed({ onContinue }: Props) {
  const { t } = useTranslation();
  const { doctor } = useRegion();

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-3">
          <Stethoscope className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold text-primary">Рекомендовано врачами</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground">{t('congelum.doctorEndorsed.title', 'Выбор специалистов')}</h1>
      </motion.div>

      <motion.div className="bg-card rounded-2xl border border-border p-5 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <div className="flex items-center gap-3 mb-3">
          <img src={doctor.image} alt="" className="w-14 h-14 rounded-xl object-cover border-2 border-primary/20" />
          <div>
            <p className="font-bold text-foreground">{doctor.name}</p>
            <p className="text-xs text-muted-foreground">{doctor.title}</p>
            <div className="flex gap-0.5 mt-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}</div>
          </div>
        </div>
        <p className="text-sm text-foreground italic">«Congelum — это то, что я рекомендую своим пациентам. Клинически доказанная эффективность.»</p>
      </motion.div>

      <motion.div className="flex justify-center mb-4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-40 object-contain" />
      </motion.div>

      <motion.div className="space-y-2 mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        {['Клинически доказано', 'Без побочных эффектов', 'Результат за 30 дней'].map((text, i) => (
          <div key={i} className="flex items-center gap-2 p-2">
            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-sm text-foreground">{text}</span>
          </div>
        ))}
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl">
          <span className="flex items-center gap-2">Попробовать <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
