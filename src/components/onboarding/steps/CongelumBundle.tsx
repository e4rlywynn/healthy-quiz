import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Gift, Package, Check } from 'lucide-react';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props { onContinue?: () => void; }

export default function CongelumBundle({ onContinue }: Props) {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Gift className="w-10 h-10 text-primary mx-auto mb-2" />
        <h1 className="text-2xl font-bold text-foreground">Выгодный набор</h1>
        <p className="text-sm text-muted-foreground mt-1">Полный курс восстановления</p>
      </motion.div>

      <motion.div className="flex justify-center mb-5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-40 object-contain" />
      </motion.div>

      <div className="space-y-3 mb-5">
        {[
          { title: '1 упаковка', desc: 'На 2 недели', badge: '' },
          { title: '2 + 1 в подарок', desc: 'На 6 недель', badge: 'Популярный' },
          { title: '3 + 2 в подарок', desc: 'Полный курс 10 недель', badge: 'Лучшая цена' },
        ].map((opt, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className={`rounded-xl border p-4 ${i === 2 ? 'border-primary bg-primary/5' : 'border-border bg-card'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-foreground">{opt.title}</p>
                <p className="text-xs text-muted-foreground">{opt.desc}</p>
              </div>
              {opt.badge && (
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${i === 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>{opt.badge}</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div className="space-y-2 mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        {['Бесплатная доставка', 'Гарантия качества', 'Натуральный состав'].map((text, i) => (
          <div key={i} className="flex items-center gap-2">
            <Check className="w-4 h-4 text-primary" />
            <span className="text-sm text-foreground">{text}</span>
          </div>
        ))}
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl">
          <span className="flex items-center gap-2">Выбрать набор <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
