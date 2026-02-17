import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Atom, FlaskConical, Leaf, Droplets } from 'lucide-react';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props { onContinue?: () => void; }

const ingredients = [
  { name: 'Glucosamine HCl', dose: '1500mg', icon: Atom, desc: 'Восстановление хряща' },
  { name: 'Chondroitin', dose: '1200mg', icon: FlaskConical, desc: 'Защита суставов' },
  { name: 'MSM', dose: '500mg', icon: Leaf, desc: 'Снятие воспаления' },
  { name: 'Menthol', dose: '5%', icon: Droplets, desc: 'Мгновенное охлаждение' },
];

export default function CongelumIngredients({ onContinue }: Props) {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Состав Congelum</h1>
        <p className="text-sm text-muted-foreground mt-1">Каждый ингредиент работает</p>
      </motion.div>

      <motion.div className="flex justify-center mb-5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-36 object-contain" />
      </motion.div>

      <div className="space-y-3 mb-5">
        {ingredients.map((ing, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <ing.icon className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">{ing.name}</span>
                <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">{ing.dose}</span>
              </div>
              <p className="text-xs text-muted-foreground">{ing.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl">
          <span className="flex items-center gap-2">Попробовать <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
