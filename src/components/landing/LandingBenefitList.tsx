import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, Heart, Activity, Brain, Shield, Salad, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';

const benefits = [
  { icon: Heart, color: 'text-rose-500 bg-rose-500/10' },
  { icon: Activity, color: 'text-emerald-500 bg-emerald-500/10' },
  { icon: Brain, color: 'text-violet-500 bg-violet-500/10' },
  { icon: Shield, color: 'text-blue-500 bg-blue-500/10' },
  { icon: Salad, color: 'text-amber-500 bg-amber-500/10' },
  { icon: Moon, color: 'text-indigo-500 bg-indigo-500/10' },
];

const LandingBenefitList = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <header className="px-6 py-4 flex items-center justify-end max-w-md mx-auto">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground">{t('landing.benefitList.title', '6 причин начать сегодня')}</h1>
          <p className="text-muted-foreground">{t('landing.benefitList.subtitle', 'Персональный план для вашего здоровья')}</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="bg-card rounded-2xl border border-border p-4 text-center space-y-2"
            >
              <div className={`w-12 h-12 rounded-xl ${b.color.split(' ')[1]} flex items-center justify-center mx-auto`}>
                <b.icon className={`w-6 h-6 ${b.color.split(' ')[0]}`} />
              </div>
              <p className="text-sm font-medium text-foreground">{t(`landing.benefitList.b${i + 1}`, `Преимущество ${i + 1}`)}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.benefitList.cta', 'Получить план')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3">{t('landing.benefitList.ctaHint', 'Бесплатно • 2 минуты')}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingBenefitList;
