import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props { onContinue?: () => void; }

export default function CongelumMinimalist({ onContinue }: Props) {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24 items-center justify-center text-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-xs">
        <img src={congelumBoxTube} alt="Congelum" className="h-44 object-contain mx-auto" />
        <h1 className="text-2xl font-bold text-foreground">Congelum</h1>
        <p className="text-muted-foreground">Профессиональное средство для здоровья суставов</p>
        <div className="space-y-2 text-left">
          {['Быстрое облегчение', 'Натуральный состав', 'Клинически доказано'].map((text, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground">{text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl">
          <span className="flex items-center gap-2">Узнать больше <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
