import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { ArrowRight, MoveRight, TrendingDown } from 'lucide-react';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props { onContinue?: () => void; }

export default function CongelumBeforeAfter({ onContinue }: Props) {
  const { t } = useTranslation();

  const comparisons = [
    { before: '😣 Боль при движении', after: '😊 Свобода движения' },
    { before: '😴 Скованность по утрам', after: '⚡ Бодрое пробуждение' },
    { before: '🚶 Ограниченная активность', after: '🏃 Полная подвижность' },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground mb-1">{t('congelum.beforeAfter.title', 'До и после Congelum')}</h1>
        <p className="text-sm text-muted-foreground">{t('congelum.beforeAfter.subtitle', 'Результаты за 30 дней применения')}</p>
      </motion.div>

      <motion.div className="flex justify-center mb-5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-36 object-contain" />
      </motion.div>

      <div className="space-y-3 mb-5">
        {comparisons.map((c, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.12 }} className="flex items-center gap-2 bg-card rounded-xl border border-border p-3">
            <span className="flex-1 text-sm text-destructive/80">{c.before}</span>
            <MoveRight className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="flex-1 text-sm text-primary font-medium">{c.after}</span>
          </motion.div>
        ))}
      </div>

      <motion.div className="bg-primary/10 rounded-2xl border border-primary/20 p-4 text-center mb-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
        <TrendingDown className="w-6 h-6 text-primary mx-auto mb-1" />
        <p className="text-2xl font-bold text-primary">-91%</p>
        <p className="text-xs text-muted-foreground">снижение болевых ощущений</p>
      </motion.div>

      <motion.div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Button onClick={onContinue} className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl">
          <span className="flex items-center gap-2">{t('congelum.beforeAfter.cta', 'Получить результат')} <ArrowRight className="w-5 h-5" /></span>
        </Button>
      </motion.div>
    </div>
  );
}
