import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LandingMinimalist = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-sm mx-auto text-center space-y-8"
      >
        <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-4xl">🩺</span>
        </div>

        <h1 className="text-4xl font-bold text-foreground leading-tight tracking-tight">
          Здоровье без боли
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed">
          Персональная программа восстановления суставов. Бесплатный тест за 2 минуты.
        </p>

        <div className="space-y-3 text-left">
          {['Научный подход', 'Результат за 30 дней', 'Без медикаментов'].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.15 }}
              className="flex items-center gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-primary" />
              <span className="text-foreground font-medium">{item}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <Button
            size="lg"
            onClick={() => navigate('/quiz')}
            className="w-full h-14 text-lg font-semibold group"
          >
            Начать тест
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground mt-4">100% бесплатно • Без регистрации</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LandingMinimalist;
