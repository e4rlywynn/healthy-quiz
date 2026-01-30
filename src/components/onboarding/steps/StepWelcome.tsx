import { Heart, Activity, Brain, Sparkles } from 'lucide-react';
import { AppLogo } from '@/components/AppLogo';

const StepWelcome = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center">
      <div className="mb-8">
        <AppLogo size="lg" />
      </div>

      <h1 className="text-3xl font-bold text-foreground mb-4">
        Добро пожаловать!
      </h1>
      
      <p className="text-muted-foreground text-lg mb-8 max-w-sm">
        Давайте узнаем о вас немного больше, чтобы создать персонализированный план здоровья
      </p>

      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
        <FeatureCard
          icon={<Heart className="w-6 h-6 text-rose-500" />}
          title="Здоровье"
          description="Следите за показателями"
        />
        <FeatureCard
          icon={<Activity className="w-6 h-6 text-emerald-500" />}
          title="Активность"
          description="Достигайте целей"
        />
        <FeatureCard
          icon={<Brain className="w-6 h-6 text-violet-500" />}
          title="Консультации"
          description="Онлайн с врачами"
        />
        <FeatureCard
          icon={<Sparkles className="w-6 h-6 text-amber-500" />}
          title="Прогресс"
          description="Видимые результаты"
        />
      </div>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => (
  <div className="bg-card rounded-xl p-4 border border-border/50 text-left">
    <div className="mb-2">{icon}</div>
    <h3 className="font-semibold text-foreground text-sm">{title}</h3>
    <p className="text-xs text-muted-foreground">{description}</p>
  </div>
);

export default StepWelcome;
