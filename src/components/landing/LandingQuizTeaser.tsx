import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, ClipboardList, Clock, BarChart3, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  { icon: ClipboardList, label: 'Ответьте на вопросы' },
  { icon: BarChart3, label: 'Получите анализ' },
  { icon: UserCheck, label: 'Персональный план' },
];

const LandingQuizTeaser = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-6 py-4 flex items-center justify-end max-w-md mx-auto w-full">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>
      <div className="px-6 pb-8 max-w-md mx-auto flex-1 flex flex-col justify-center space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center">
            <ClipboardList className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">{t('landing.quizTeaser.title', 'Пройдите тест здоровья')}</h1>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{t('landing.quizTeaser.time', '2 минуты')}</span>
          </div>
        </motion.div>

        <div className="space-y-4">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.15 }}
              className="flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 relative">
                <s.icon className="w-5 h-5 text-primary" />
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">{i + 1}</span>
              </div>
              <p className="font-medium text-foreground">{t(`landing.quizTeaser.step${i + 1}`, s.label)}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.quizTeaser.cta', 'Начать тест')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3">{t('landing.quizTeaser.ctaHint', 'Бесплатно и анонимно')}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingQuizTeaser;
