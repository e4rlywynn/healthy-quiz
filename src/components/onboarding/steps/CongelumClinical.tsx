import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Shield, Award, Beaker, TrendingDown, CheckCircle2 } from 'lucide-react';
import { AreaChart, Area, XAxis, ResponsiveContainer } from 'recharts';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props { onContinue?: () => void; }

const chartData = [
  { day: 0, pain: 90 }, { day: 7, pain: 60 }, { day: 14, pain: 35 }, { day: 21, pain: 15 }, { day: 30, pain: 5 },
];

export default function CongelumClinical({ onContinue }: Props) {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      <motion.div className="text-center mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Beaker className="w-8 h-8 text-primary mx-auto mb-2" />
        <h1 className="text-2xl font-bold text-foreground">Клиническая эффективность</h1>
        <p className="text-sm text-muted-foreground mt-1">Подтверждено исследованиями</p>
      </motion.div>

      <motion.div className="flex justify-center mb-4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
        <img src={congelumBoxTube} alt="Congelum" className="h-32 object-contain" />
      </motion.div>

      <motion.div className="bg-card rounded-2xl border border-border p-4 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <h3 className="text-sm font-bold text-foreground mb-2">Снижение боли за 30 дней</h3>
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 0 }}>
              <defs>
                <linearGradient id="painGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
              <Area type="monotone" dataKey="pain" stroke="hsl(217, 91%, 60%)" strokeWidth={2} fill="url(#painGrad)" dot={{ fill: 'hsl(217, 91%, 60%)', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div className="grid grid-cols-2 gap-3 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        <div className="bg-primary/10 rounded-xl border border-primary/20 p-3 text-center">
          <TrendingDown className="w-5 h-5 text-primary mx-auto mb-1" />
          <p className="text-xl font-bold text-primary">-91%</p>
          <p className="text-[10px] text-muted-foreground">снижение боли</p>
        </div>
        <div className="bg-primary/10 rounded-xl border border-primary/20 p-3 text-center">
          <CheckCircle2 className="w-5 h-5 text-primary mx-auto mb-1" />
          <p className="text-xl font-bold text-primary">97%</p>
          <p className="text-[10px] text-muted-foreground">эффективность</p>
        </div>
      </motion.div>

      <motion.div className="flex flex-wrap gap-2 justify-center mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
        {[{ icon: Shield, text: 'ISO 9001' }, { icon: Award, text: 'GMP' }].map((b, i) => (
          <div key={i} className="px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs font-medium text-muted-foreground flex items-center gap-1.5">
            <b.icon className="w-3.5 h-3.5 text-primary" /> {b.text}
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
