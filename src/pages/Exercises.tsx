import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Dumbbell, 
  Play, 
  Clock, 
  Flame,
  Target,
  ChevronRight,
  Star,
  Lock,
  CheckCircle2,
  RotateCcw
} from "lucide-react";

const todayWorkout = {
  name: "Утренняя зарядка",
  duration: "15 мин",
  calories: 80,
  exercises: 8,
  completed: 3,
  difficulty: "Лёгкий",
};

const categories = [
  { name: "Для спины", icon: "🦴", count: 12, color: "bg-health-doctor/10" },
  { name: "Растяжка", icon: "🧘", count: 18, color: "bg-health-exercise/10" },
  { name: "Кардио", icon: "❤️", count: 8, color: "bg-health-medicine/10" },
  { name: "Силовые", icon: "💪", count: 15, color: "bg-health-activity/10" },
];

const recommendedWorkouts = [
  {
    id: 1,
    name: "Разминка для шеи и плеч",
    duration: "10 мин",
    difficulty: "Лёгкий",
    calories: 45,
    rating: 4.8,
    premium: false,
    image: null,
  },
  {
    id: 2,
    name: "Йога для расслабления",
    duration: "20 мин",
    difficulty: "Средний",
    calories: 95,
    rating: 4.9,
    premium: true,
    image: null,
  },
  {
    id: 3,
    name: "Укрепление спины",
    duration: "15 мин",
    difficulty: "Средний",
    calories: 120,
    rating: 4.7,
    premium: false,
    image: null,
  },
];

const exerciseHistory = [
  { date: "Сегодня", name: "Утренняя зарядка", duration: "12 мин", completed: true },
  { date: "Вчера", name: "Растяжка перед сном", duration: "15 мин", completed: true },
  { date: "24 янв", name: "Йога для спины", duration: "20 мин", completed: true },
];

const weeklyProgress = {
  completed: 5,
  goal: 7,
  streak: 12,
};

const Exercises = () => {
  const todayProgress = (todayWorkout.completed / todayWorkout.exercises) * 100;

  return (
    <PageLayout title="Упражнения">
      <div className="space-y-6">
        {/* Today's Workout */}
        <Card className="p-5 border-health-exercise/30 bg-gradient-to-br from-health-exercise/5 to-transparent">
          <div className="flex items-center justify-between mb-4">
            <Badge variant="secondary" className="bg-health-exercise/10 text-health-exercise">
              Рекомендовано сегодня
            </Badge>
            <span className="text-xs text-muted-foreground">{todayWorkout.difficulty}</span>
          </div>
          
          <h3 className="font-display font-bold text-lg text-foreground mb-2">
            {todayWorkout.name}
          </h3>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {todayWorkout.duration}
            </div>
            <div className="flex items-center gap-1">
              <Flame className="w-4 h-4" />
              {todayWorkout.calories} ккал
            </div>
            <div className="flex items-center gap-1">
              <Dumbbell className="w-4 h-4" />
              {todayWorkout.exercises} упр.
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Прогресс</span>
              <span className="text-foreground font-medium">{todayWorkout.completed}/{todayWorkout.exercises}</span>
            </div>
            <Progress value={todayProgress} className="h-2 [&>div]:bg-health-exercise" />
          </div>

          <Button className="w-full bg-health-exercise hover:bg-health-exercise/90">
            <Play className="w-4 h-4 mr-2" />
            {todayProgress > 0 ? "Продолжить" : "Начать"}
          </Button>
        </Card>

        {/* Weekly Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-health-activity" />
              <span className="text-sm text-muted-foreground">На этой неделе</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{weeklyProgress.completed}/{weeklyProgress.goal}</p>
            <p className="text-xs text-muted-foreground">тренировок</p>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-4 h-4 text-health-mood" />
              <span className="text-sm text-muted-foreground">Серия</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{weeklyProgress.streak}</p>
            <p className="text-xs text-muted-foreground">дней подряд</p>
          </Card>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Категории</h3>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat) => (
              <Card key={cat.name} className={`p-4 ${cat.color} border-transparent hover:border-primary/30 cursor-pointer transition-colors`}>
                <span className="text-2xl mb-2 block">{cat.icon}</span>
                <p className="font-medium text-foreground text-sm">{cat.name}</p>
                <p className="text-xs text-muted-foreground">{cat.count} упражнений</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Recommended Workouts */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">Для вас</h3>
            <Button variant="ghost" size="sm" className="text-primary">
              Все программы
            </Button>
          </div>
          
          <div className="space-y-3">
            {recommendedWorkouts.map((workout) => (
              <Card key={workout.id} className="p-4">
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-health-exercise/20 to-health-exercise/5 flex items-center justify-center flex-shrink-0">
                    <Dumbbell className="w-8 h-8 text-health-exercise/60" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-medium text-foreground text-sm pr-2">{workout.name}</h4>
                      {workout.premium && (
                        <Lock className="w-4 h-4 text-health-mood flex-shrink-0" />
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <span>{workout.duration}</span>
                      <span>·</span>
                      <span>{workout.difficulty}</span>
                      <span>·</span>
                      <span>{workout.calories} ккал</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-health-mood text-health-mood" />
                        <span className="text-xs font-medium">{workout.rating}</span>
                      </div>
                      <Button size="sm" variant="outline">
                        <Play className="w-3 h-3 mr-1" />
                        Начать
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* History */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">История</h3>
          <Card className="divide-y divide-border">
            {exerciseHistory.map((item, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-health-activity/10 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-health-activity" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.date} · {item.duration}</p>
                  </div>
                </div>
                <Button size="sm" variant="ghost">
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </PageLayout>
  );
};

export default Exercises;
