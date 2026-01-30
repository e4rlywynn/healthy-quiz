import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Activity, 
  Footprints, 
  Flame, 
  Timer,
  TrendingUp,
  TrendingDown,
  Target,
  Award,
  ChevronRight,
  MapPin
} from "lucide-react";

const todayStats = {
  steps: 7842,
  stepsGoal: 10000,
  calories: 324,
  caloriesGoal: 500,
  activeMinutes: 45,
  activeMinutesGoal: 60,
  distance: 5.2,
};

const weeklyData = [
  { day: "Пн", steps: 8500, goal: 10000 },
  { day: "Вт", steps: 12300, goal: 10000 },
  { day: "Ср", steps: 6800, goal: 10000 },
  { day: "Чт", steps: 9200, goal: 10000 },
  { day: "Пт", steps: 11000, goal: 10000 },
  { day: "Сб", steps: 4500, goal: 10000 },
  { day: "Вс", steps: 7842, goal: 10000 },
];

const achievements = [
  { title: "Первые 10К", icon: "🏆", unlocked: true, date: "15 янв" },
  { title: "7 дней подряд", icon: "🔥", unlocked: true, date: "20 янв" },
  { title: "Марафонец", icon: "🏃", unlocked: false, progress: 42 },
];

const recentActivities = [
  { type: "Прогулка", duration: "32 мин", distance: "2.8 км", time: "Сегодня, 08:30" },
  { type: "Бег", duration: "25 мин", distance: "3.5 км", time: "Вчера, 07:00" },
  { type: "Прогулка", duration: "45 мин", distance: "4.1 км", time: "24 янв, 18:00" },
];

const ActivityTracker = () => {
  const stepsPercent = (todayStats.steps / todayStats.stepsGoal) * 100;
  const caloriesPercent = (todayStats.calories / todayStats.caloriesGoal) * 100;
  const activePercent = (todayStats.activeMinutes / todayStats.activeMinutesGoal) * 100;

  const weeklyAverage = Math.round(weeklyData.reduce((sum, d) => sum + d.steps, 0) / 7);
  const weeklyTrend = weeklyAverage > 8000 ? "up" : "down";

  return (
    <PageLayout title="Трекер активности">
      <div className="space-y-6">
        {/* Main Steps Card */}
        <Card className="p-6 text-center">
          <div className="relative w-40 h-40 mx-auto mb-4">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="hsl(var(--secondary))"
                strokeWidth="12"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="hsl(var(--health-activity))"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${stepsPercent * 4.4} 440`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Footprints className="w-6 h-6 text-health-activity mb-1" />
              <span className="text-3xl font-bold text-foreground">{todayStats.steps.toLocaleString()}</span>
              <span className="text-sm text-muted-foreground">из {todayStats.stepsGoal.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div className="flex items-center justify-center gap-1 text-health-medicine mb-1">
                <Flame className="w-4 h-4" />
                <span className="font-semibold">{todayStats.calories}</span>
              </div>
              <p className="text-xs text-muted-foreground">ккал</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 text-health-doctor mb-1">
                <Timer className="w-4 h-4" />
                <span className="font-semibold">{todayStats.activeMinutes}</span>
              </div>
              <p className="text-xs text-muted-foreground">мин</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 text-health-community mb-1">
                <MapPin className="w-4 h-4" />
                <span className="font-semibold">{todayStats.distance}</span>
              </div>
              <p className="text-xs text-muted-foreground">км</p>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Калории</span>
              <Flame className="w-4 h-4 text-health-medicine" />
            </div>
            <Progress value={caloriesPercent} className="h-2 mb-1 [&>div]:bg-health-medicine" />
            <p className="text-xs text-muted-foreground">{todayStats.calories} / {todayStats.caloriesGoal}</p>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Активность</span>
              <Timer className="w-4 h-4 text-health-doctor" />
            </div>
            <Progress value={activePercent} className="h-2 mb-1 [&>div]:bg-health-doctor" />
            <p className="text-xs text-muted-foreground">{todayStats.activeMinutes} / {todayStats.activeMinutesGoal} мин</p>
          </Card>
        </div>

        {/* Weekly Chart */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-foreground">За неделю</h3>
            <div className={`flex items-center gap-1 text-sm ${weeklyTrend === "up" ? "text-health-activity" : "text-health-medicine"}`}>
              {weeklyTrend === "up" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>Ср. {weeklyAverage.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="flex items-end justify-between gap-2 h-32">
            {weeklyData.map((day, idx) => {
              const height = (day.steps / 15000) * 100;
              const isToday = idx === weeklyData.length - 1;
              const reachedGoal = day.steps >= day.goal;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col justify-end h-24">
                    <div 
                      className={`w-full rounded-t-lg transition-all ${
                        reachedGoal ? "bg-health-activity" : "bg-health-activity/40"
                      } ${isToday ? "ring-2 ring-health-activity ring-offset-2 ring-offset-card" : ""}`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className={`text-xs ${isToday ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                    {day.day}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Achievements */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">Достижения</h3>
            <Button variant="ghost" size="sm" className="text-primary">
              Все
            </Button>
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2">
            {achievements.map((ach, idx) => (
              <Card 
                key={idx} 
                className={`p-4 min-w-[120px] text-center ${
                  ach.unlocked ? "" : "opacity-50"
                }`}
              >
                <span className="text-3xl mb-2 block">{ach.icon}</span>
                <p className="text-xs font-medium text-foreground mb-1">{ach.title}</p>
                {ach.unlocked ? (
                  <p className="text-xs text-muted-foreground">{ach.date}</p>
                ) : (
                  <Progress value={ach.progress} className="h-1" />
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Последние активности</h3>
          <Card className="divide-y divide-border">
            {recentActivities.map((act, idx) => (
              <button key={idx} className="w-full p-4 flex items-center justify-between text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-health-activity/10 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-health-activity" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{act.type}</p>
                    <p className="text-sm text-muted-foreground">{act.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{act.distance}</p>
                  <p className="text-xs text-muted-foreground">{act.duration}</p>
                </div>
              </button>
            ))}
          </Card>
        </div>

        {/* Goals Settings */}
        <Card className="p-4">
          <button className="w-full flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-medium text-foreground">Цели</p>
                <p className="text-sm text-muted-foreground">Настроить дневные цели</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </Card>
      </div>
    </PageLayout>
  );
};

export default ActivityTracker;
