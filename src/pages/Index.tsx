import { 
  Pill, 
  Stethoscope, 
  Activity, 
  Heart, 
  Dumbbell, 
  Users 
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { HealthCard } from "@/components/HealthCard";
import { Header } from "@/components/Header";
import { Progress } from "@/components/ui/progress";

const healthFeatures = [
  {
    title: "Приём лекарств",
    description: "Контроль расписания приёма лекарств и питания",
    icon: Pill,
    variant: "medicine" as const,
    path: "/medicine",
  },
  {
    title: "Консультации",
    description: "Онлайн-помощь врачей-специалистов",
    icon: Stethoscope,
    variant: "doctor" as const,
    path: "/consultations",
  },
  {
    title: "Трекер активности",
    description: "Аналитика подвижности и физической активности",
    icon: Activity,
    variant: "activity" as const,
    path: "/activity",
  },
  {
    title: "Самочувствие",
    description: "Опросы и трекинг изменений состояния",
    icon: Heart,
    variant: "mood" as const,
    path: "/wellbeing",
  },
  {
    title: "Упражнения",
    description: "Подбор персональных упражнений для вас",
    icon: Dumbbell,
    variant: "exercise" as const,
    path: "/exercises",
  },
  {
    title: "Комьюнити",
    description: "Общение и поддержка единомышленников",
    icon: Users,
    variant: "community" as const,
    path: "/community",
  },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Course Progress Section */}
      <div className="px-6 pt-6 pb-4">
        <div className="max-w-lg mx-auto space-y-4">
          {/* Medication Course Progress */}
          <div className="bg-card rounded-2xl p-4 border border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-health-medicine-light flex items-center justify-center">
                  <Pill className="w-4 h-4 text-health-medicine" />
                </div>
                <span className="font-medium text-foreground text-sm">Курс лечения</span>
              </div>
              <span className="text-xs text-muted-foreground">12 из 30 дней</span>
            </div>
            <Progress value={40} className="h-2 mb-1" />
            <p className="text-xs text-muted-foreground">Осталось 18 дней до завершения курса</p>
          </div>

          {/* Activity During Course */}
          <div className="bg-card rounded-2xl p-4 border border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-health-activity-light flex items-center justify-center">
                  <Activity className="w-4 h-4 text-health-activity" />
                </div>
                <span className="font-medium text-foreground text-sm">Активность за курс</span>
              </div>
              <span className="text-xs font-semibold text-health-activity">+15%</span>
            </div>
            <Progress value={65} className="h-2 mb-1 [&>div]:bg-health-activity" />
            <p className="text-xs text-muted-foreground">Средняя активность: 6 500 шагов/день</p>
          </div>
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
                onClick={() => navigate(feature.path)}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
