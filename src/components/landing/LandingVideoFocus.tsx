import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, Users, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LandingVideoFocus = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <div className="px-6 py-8 max-w-md mx-auto space-y-8">
        {/* Video Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative aspect-video rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 overflow-hidden flex items-center justify-center cursor-pointer group"
          onClick={() => navigate('/quiz')}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center z-10 group-hover:scale-110 transition-transform shadow-lg shadow-primary/30">
            <Play className="w-7 h-7 text-primary-foreground ml-1" />
          </div>
          <p className="absolute bottom-3 left-0 right-0 text-center text-sm text-white font-medium z-10">
            Смотреть историю восстановления
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center space-y-3"
        >
          <h1 className="text-3xl font-bold text-foreground">
            «Я забыл про боль в суставах через 3 недели»
          </h1>
          <p className="text-muted-foreground">
            Узнайте свой персональный план восстановления — пройдите бесплатный тест
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-3 gap-4"
        >
          {[
            { icon: Users, value: '47K+', label: 'клиентов' },
            { icon: Star, value: '4.9', label: 'рейтинг' },
            { icon: Shield, value: '92%', label: 'результат' },
          ].map((s, i) => (
            <div key={i} className="text-center bg-card rounded-xl p-3 border border-border">
              <s.icon className="w-5 h-5 mx-auto text-primary mb-1" />
              <p className="text-xl font-bold text-foreground">{s.value}</p>
              <p className="text-[10px] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Button
            size="lg"
            onClick={() => navigate('/quiz')}
            className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group"
          >
            Пройти бесплатный тест
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3">
            ⏱️ 2 минуты • 🎬 Видео-рекомендация после теста
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingVideoFocus;
