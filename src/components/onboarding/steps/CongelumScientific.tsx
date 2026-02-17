import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { 
  Beaker, Shield, Award, CheckCircle2, ArrowRight, 
  TrendingDown, TrendingUp, Microscope, FlaskConical, Atom
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import congelumBoxTube from '@/assets/products/congelum-box-tube.png';

interface Props {
  onContinue?: () => void;
}

export default function CongelumScientific({ onContinue }: Props) {
  const { t } = useTranslation();

  const chartData = [
    { day: 0, placebo: 90, congelum: 90 },
    { day: 7, placebo: 85, congelum: 65 },
    { day: 14, placebo: 82, congelum: 42 },
    { day: 21, placebo: 78, congelum: 22 },
    { day: 30, placebo: 75, congelum: 8 },
  ];

  const ingredients = [
    { name: 'Glucosamine HCl', dose: '1500mg', icon: Atom, desc: 'Восстановление хрящевой ткани' },
    { name: 'Chondroitin Sulfate', dose: '1200mg', icon: FlaskConical, desc: 'Защита суставов' },
    { name: 'MSM', dose: '500mg', icon: Microscope, desc: 'Противовоспалительный эффект' },
    { name: 'Menthol', dose: '5%', icon: Beaker, desc: 'Моментальное охлаждение' },
  ];

  return (
    <div className="flex-1 flex flex-col overflow-y-auto -mx-5 px-5 pb-24">
      {/* Scientific header */}
      <motion.div 
        className="text-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 mb-3">
          <Microscope className="w-4 h-4 text-blue-500" />
          <span className="text-xs font-semibold text-blue-600">Клинически доказано</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-1">
          Научный подход к здоровью суставов
        </h1>
        <p className="text-sm text-muted-foreground">
          Результаты двойного слепого плацебо-контролируемого исследования
        </p>
      </motion.div>

      {/* Product image - clean scientific style */}
      <motion.div 
        className="rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-950 border border-border p-6 mb-4 flex justify-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <img 
          src={congelumBoxTube} 
          alt="Congelum"
          className="h-44 object-contain"
        />
      </motion.div>

      {/* Comparative chart - Congelum vs Placebo */}
      <motion.div 
        className="rounded-2xl bg-card border border-border p-5 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="font-bold text-foreground mb-1 flex items-center gap-2">
          <Beaker className="w-4 h-4 text-blue-500" />
          Congelum vs Плацебо
        </h3>
        <p className="text-xs text-muted-foreground mb-3">Уровень боли (VAS шкала), n=340</p>
        
        <div className="flex items-center gap-4 mb-2">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 bg-blue-500 rounded" />
            <span className="text-[10px] text-muted-foreground">Congelum</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 bg-muted-foreground/30 rounded" />
            <span className="text-[10px] text-muted-foreground">Плацебо</span>
          </div>
        </div>

        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="congelumGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="day" 
                axisLine={false} tickLine={false}
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(v) => v === 0 ? 'Старт' : `${v}д`}
              />
              <YAxis 
                axisLine={false} tickLine={false}
                tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(v) => `${v}%`}
                domain={[0, 100]}
              />
              <Area type="monotone" dataKey="placebo" stroke="hsl(var(--muted-foreground))" strokeWidth={1.5} strokeDasharray="4 4" fill="none" />
              <Area type="monotone" dataKey="congelum" stroke="hsl(217, 91%, 60%)" strokeWidth={2.5} fill="url(#congelumGrad)" dot={{ fill: 'hsl(217, 91%, 60%)', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-3">
          <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center">
            <TrendingDown className="w-4 h-4 text-blue-500 mx-auto mb-1" />
            <span className="text-lg font-bold text-blue-600">-91%</span>
            <p className="text-[10px] text-muted-foreground">снижение боли</p>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
            <TrendingUp className="w-4 h-4 text-emerald-500 mx-auto mb-1" />
            <span className="text-lg font-bold text-emerald-600">p&lt;0.001</span>
            <p className="text-[10px] text-muted-foreground">статистическая значимость</p>
          </div>
        </div>
      </motion.div>

      {/* Active Ingredients */}
      <motion.div 
        className="rounded-2xl bg-card border border-border p-5 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-purple-500" />
          Активные компоненты
        </h3>
        <div className="space-y-3">
          {ingredients.map((ing, i) => (
            <motion.div 
              key={i}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-muted/30"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.08 }}
            >
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <ing.icon className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">{ing.name}</span>
                  <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">{ing.dose}</span>
                </div>
                <p className="text-xs text-muted-foreground">{ing.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Certifications */}
      <motion.div 
        className="flex flex-wrap gap-2 justify-center mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        {[
          { icon: Shield, text: 'ISO 9001:2015' },
          { icon: Award, text: 'GMP Certified' },
          { icon: CheckCircle2, text: 'FDA Registered' },
        ].map((badge, i) => (
          <div key={i} className="px-3 py-1.5 rounded-lg bg-muted/50 border border-border text-xs font-medium text-muted-foreground flex items-center gap-1.5">
            <badge.icon className="w-3.5 h-3.5 text-blue-500" />
            {badge.text}
          </div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button 
          onClick={onContinue}
          className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl"
        >
          <span className="flex items-center gap-2">
            Получить Congelum
            <ArrowRight className="w-5 h-5" />
          </span>
        </Button>
      </motion.div>
    </div>
  );
}
