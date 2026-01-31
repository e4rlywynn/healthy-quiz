import { Heart, Activity, Brain, Sparkles, ArrowRight } from 'lucide-react';
import { AppLogo } from '@/components/AppLogo';
import { motion } from 'framer-motion';

const StepWelcome = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
      {/* Logo with glow effect */}
      <motion.div 
        className="mb-8 relative"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="absolute inset-0 blur-2xl bg-primary/20 rounded-full scale-150" />
        <div className="relative">
          <AppLogo size="lg" />
        </div>
      </motion.div>

      <motion.h1 
        className="text-4xl font-extrabold text-foreground mb-4 leading-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Добро пожаловать!
      </motion.h1>
      
      <motion.p 
        className="text-muted-foreground text-lg mb-10 max-w-sm leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        Давайте узнаем о вас немного больше, чтобы создать{' '}
        <span className="text-gradient font-semibold">персонализированный план</span>
      </motion.p>

      <motion.div 
        className="grid grid-cols-2 gap-4 w-full max-w-sm"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <FeatureCard
          icon={<Heart className="w-6 h-6" />}
          title="Здоровье"
          description="Следите за показателями"
          color="rose"
          delay={0}
        />
        <FeatureCard
          icon={<Activity className="w-6 h-6" />}
          title="Активность"
          description="Достигайте целей"
          color="emerald"
          delay={0.1}
        />
        <FeatureCard
          icon={<Brain className="w-6 h-6" />}
          title="Консультации"
          description="Онлайн с врачами"
          color="violet"
          delay={0.2}
        />
        <FeatureCard
          icon={<Sparkles className="w-6 h-6" />}
          title="Прогресс"
          description="Видимые результаты"
          color="amber"
          delay={0.3}
        />
      </motion.div>

      <motion.div
        className="mt-8 flex items-center gap-2 text-muted-foreground text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <span>Нажмите «Далее» чтобы начать</span>
        <ArrowRight className="w-4 h-4 animate-bounce-subtle" />
      </motion.div>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: 'rose' | 'emerald' | 'violet' | 'amber';
  delay: number;
}

const colorStyles = {
  rose: 'from-rose-500/20 to-rose-500/5 text-rose-500 border-rose-500/20',
  emerald: 'from-emerald-500/20 to-emerald-500/5 text-emerald-500 border-emerald-500/20',
  violet: 'from-violet-500/20 to-violet-500/5 text-violet-500 border-violet-500/20',
  amber: 'from-amber-500/20 to-amber-500/5 text-amber-500 border-amber-500/20',
};

const FeatureCard = ({ icon, title, description, color, delay }: FeatureCardProps) => (
  <motion.div 
    className={`
      relative overflow-hidden rounded-2xl p-5 text-left
      bg-gradient-to-br ${colorStyles[color]}
      border border-border/50
      transition-all duration-300
      hover:scale-[1.02] hover:shadow-lg
      card-shine
    `}
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4, delay: 0.5 + delay }}
  >
    <div className={`mb-3 ${colorStyles[color].split(' ').find(c => c.startsWith('text-'))}`}>
      {icon}
    </div>
    <h3 className="font-bold text-foreground text-base mb-1">{title}</h3>
    <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
  </motion.div>
);

export default StepWelcome;
