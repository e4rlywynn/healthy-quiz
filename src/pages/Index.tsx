import { 
  Pill, 
  Stethoscope, 
  Activity, 
  Heart, 
  Dumbbell, 
  Users 
} from "lucide-react";
import { HealthCard } from "@/components/HealthCard";
import { Header } from "@/components/Header";

const healthFeatures = [
  {
    title: "Приём лекарств",
    description: "Контроль расписания приёма лекарств и питания",
    icon: Pill,
    variant: "medicine" as const,
  },
  {
    title: "Консультации",
    description: "Онлайн-помощь врачей-специалистов",
    icon: Stethoscope,
    variant: "doctor" as const,
  },
  {
    title: "Трекер активности",
    description: "Аналитика подвижности и физической активности",
    icon: Activity,
    variant: "activity" as const,
  },
  {
    title: "Самочувствие",
    description: "Опросы и трекинг изменений состояния",
    icon: Heart,
    variant: "mood" as const,
  },
  {
    title: "Упражнения",
    description: "Подбор персональных упражнений для вас",
    icon: Dumbbell,
    variant: "exercise" as const,
  },
  {
    title: "Комьюнити",
    description: "Общение и поддержка единомышленников",
    icon: Users,
    variant: "community" as const,
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Welcome section */}
      <div className="px-6 pt-8 pb-6">
        <div className="max-w-lg mx-auto">
          <p className="text-muted-foreground text-sm mb-1">Добро пожаловать 👋</p>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Ваше здоровье
          </h1>
        </div>
      </div>

      {/* Cards Grid */}
      <main className="px-6 pb-12">
        <div className="max-w-lg mx-auto">
          <div className="grid grid-cols-2 gap-4">
            {healthFeatures.map((feature, index) => (
              <HealthCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                variant={feature.variant}
                delay={index * 80}
                onClick={() => console.log(`Открыть: ${feature.title}`)}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
