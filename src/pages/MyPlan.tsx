import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from 'react-i18next';
import { useCelebration } from '@/components/CelebrationEffect';
import { usePlanTasks, DAILY_TASKS, ONETIME_TASKS } from '@/hooks/usePlanTasks';
import { 
  Pill, 
  Phone, 
  Footprints, 
  Droplets,
  Apple,
  Stethoscope,
  Clock,
  Check,
  ChevronRight,
  Sparkles,
  Target,
  CalendarDays,
  TrendingUp
} from "lucide-react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from 'framer-motion';
import congelumProduct from '@/assets/products/congelum-product.png';

interface PlanTask {
  id: string;
  time: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  type: 'medication' | 'activity' | 'call' | 'consultation' | 'water' | 'food';
  isCompleted: boolean;
  route?: string;
  action?: () => void;
}

const MyPlan = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useTranslation();
  const { celebrate } = useCelebration();
  
  const {
    currentDay,
    daysRemaining,
    totalDays,
    isTaskCompleted,
    isOnetimeTaskCompleted,
    completeTask,
    completeOnetimeTask,
    getProgress
  } = usePlanTasks();

  const [completedTasks, setCompletedTasks] = useState<Set<string>>(() => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const stored = localStorage.getItem(`plan_tasks_${today}`);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  });

  // Listen for task completions from timer
  useEffect(() => {
    const handleTaskCompleted = () => {
      const today = format(new Date(), 'yyyy-MM-dd');
      const stored = localStorage.getItem(`plan_tasks_${today}`);
      setCompletedTasks(stored ? new Set(JSON.parse(stored)) : new Set());
    };

    window.addEventListener('plan-task-completed', handleTaskCompleted);
    window.addEventListener('storage', handleTaskCompleted);

    return () => {
      window.removeEventListener('plan-task-completed', handleTaskCompleted);
      window.removeEventListener('storage', handleTaskCompleted);
    };
  }, []);

  const saveCompletedTasks = (tasks: Set<string>) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    localStorage.setItem(`plan_tasks_${today}`, JSON.stringify([...tasks]));
  };

  const handleCompleteTask = (taskId: string, route?: string, action?: () => void) => {
    if (!completedTasks.has(taskId)) {
      const newCompleted = new Set(completedTasks);
      newCompleted.add(taskId);
      setCompletedTasks(newCompleted);
      saveCompletedTasks(newCompleted);
      
      celebrate('confetti');
      toast({
        title: "✓ Выполнено!",
        description: "Так держать! Продолжайте следовать плану.",
      });
    }

    if (action) {
      action();
    } else if (route) {
      navigate(route);
    }
  };

  const handleAnswerCall = () => {
    localStorage.setItem('manager_call_answered', 'true');
    handleCompleteTask('call');
  };

  const handleBookConsultation = () => {
    localStorage.setItem('consultation_booked', 'true');
    handleCompleteTask('consultation', '/consultations');
  };

  // Build the daily plan schedule
  const buildDailyPlan = (): PlanTask[] => {
    const tasks: PlanTask[] = [];
    const callAnswered = isOnetimeTaskCompleted('call');
    const consultationBooked = isOnetimeTaskCompleted('consultation');

    // Morning routine (7:00-9:00)
    if (!callAnswered) {
      tasks.push({
        id: 'call',
        time: '07:00',
        title: 'Ответить на звонок менеджера',
        description: 'Персональный план лечения',
        icon: <Phone className="w-5 h-5" />,
        type: 'call',
        isCompleted: completedTasks.has('call'),
        action: handleAnswerCall,
      });
    }

    tasks.push({
      id: 'water_morning',
      time: '07:30',
      title: 'Выпить стакан воды',
      description: '250 мл натощак',
      icon: <Droplets className="w-5 h-5" />,
      type: 'water',
      isCompleted: completedTasks.has('water_morning'),
      route: '/activity',
    });

    tasks.push({
      id: 'medication_morning',
      time: '08:00',
      title: 'Нанести гель Congelum',
      description: 'Утреннее применение на проблемные зоны',
      icon: <Pill className="w-5 h-5" />,
      type: 'medication',
      isCompleted: completedTasks.has('medication_morning'),
      route: '/medicine',
    });

    tasks.push({
      id: 'breakfast',
      time: '08:30',
      title: 'Завтрак',
      description: 'Отметьте калории и состав',
      icon: <Apple className="w-5 h-5" />,
      type: 'food',
      isCompleted: completedTasks.has('breakfast'),
      route: '/activity',
    });

    // Mid-day (12:00-14:00)
    tasks.push({
      id: 'water_midday',
      time: '11:00',
      title: 'Выпить воду',
      description: '250 мл перед обедом',
      icon: <Droplets className="w-5 h-5" />,
      type: 'water',
      isCompleted: completedTasks.has('water_midday'),
      route: '/activity',
    });

    tasks.push({
      id: 'activity_walk',
      time: '12:00',
      title: 'Прогулка 15-20 минут',
      description: 'Добавьте шаги в трекер',
      icon: <Footprints className="w-5 h-5" />,
      type: 'activity',
      isCompleted: completedTasks.has('activity_walk'),
      route: '/activity',
    });

    tasks.push({
      id: 'lunch',
      time: '13:00',
      title: 'Обед',
      description: 'Заполните рацион питания',
      icon: <Apple className="w-5 h-5" />,
      type: 'food',
      isCompleted: completedTasks.has('lunch'),
      route: '/activity',
    });

    tasks.push({
      id: 'medication_afternoon',
      time: '14:00',
      title: 'Нанести гель Congelum',
      description: 'Дневное применение',
      icon: <Pill className="w-5 h-5" />,
      type: 'medication',
      isCompleted: completedTasks.has('medication_afternoon'),
      route: '/medicine',
    });

    // Afternoon consultation slot
    if (!consultationBooked) {
      tasks.push({
        id: 'consultation',
        time: '15:00',
        title: 'Записаться к врачу',
        description: 'Ортопед/Ревматолог по теме препарата',
        icon: <Stethoscope className="w-5 h-5" />,
        type: 'consultation',
        isCompleted: completedTasks.has('consultation'),
        action: handleBookConsultation,
      });
    }

    tasks.push({
      id: 'water_afternoon',
      time: '16:00',
      title: 'Выпить воду',
      description: '250 мл',
      icon: <Droplets className="w-5 h-5" />,
      type: 'water',
      isCompleted: completedTasks.has('water_afternoon'),
      route: '/activity',
    });

    // Evening (18:00-22:00)
    tasks.push({
      id: 'dinner',
      time: '19:00',
      title: 'Ужин',
      description: 'Легкий ужин, отметьте калории',
      icon: <Apple className="w-5 h-5" />,
      type: 'food',
      isCompleted: completedTasks.has('dinner'),
      route: '/activity',
    });

    tasks.push({
      id: 'water_evening',
      time: '20:00',
      title: 'Выпить воду',
      description: '250 мл перед сном',
      icon: <Droplets className="w-5 h-5" />,
      type: 'water',
      isCompleted: completedTasks.has('water_evening'),
      route: '/activity',
    });

    tasks.push({
      id: 'medication_evening',
      time: '21:00',
      title: 'Нанести гель Congelum',
      description: 'Вечернее применение перед сном',
      icon: <Pill className="w-5 h-5" />,
      type: 'medication',
      isCompleted: completedTasks.has('medication_evening'),
      route: '/medicine',
    });

    return tasks;
  };

  const dailyPlan = buildDailyPlan();
  const completedCount = dailyPlan.filter(t => t.isCompleted).length;
  const progressPercent = (completedCount / dailyPlan.length) * 100;

  const getTypeColor = (type: PlanTask['type']) => {
    switch (type) {
      case 'medication':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/30';
      case 'activity':
        return 'bg-green-500/10 text-green-500 border-green-500/30';
      case 'water':
        return 'bg-cyan-500/10 text-cyan-500 border-cyan-500/30';
      case 'food':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/30';
      case 'call':
        return 'bg-purple-500/10 text-purple-500 border-purple-500/30';
      case 'consultation':
        return 'bg-pink-500/10 text-pink-500 border-pink-500/30';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeLabel = (type: PlanTask['type']) => {
    switch (type) {
      case 'medication': return 'Препарат';
      case 'activity': return 'Активность';
      case 'water': return 'Вода';
      case 'food': return 'Питание';
      case 'call': return 'Звонок';
      case 'consultation': return 'Врач';
      default: return '';
    }
  };

  return (
    <PageLayout title="Мой план">
      <div className="space-y-6">
        {/* Hero Card */}
        <Card className="p-4 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border-primary/20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-20 rounded-xl overflow-hidden border-2 border-primary/20 shadow-lg bg-white flex-shrink-0">
              <img 
                src={congelumProduct} 
                alt="Congelum"
                className="w-full h-full object-contain p-1"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-xs font-medium text-primary">Персональный курс</span>
              </div>
              <h2 className="font-bold text-foreground">Гель Congelum</h2>
              <p className="text-sm text-muted-foreground">
                3 раза в день · 30 дней
              </p>
            </div>
          </div>
        </Card>

        {/* Course Progress (30 days) */}
        <Card className="p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-green-500/20">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="font-medium text-foreground text-sm">Прогресс курса</span>
            </div>
            <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/30">
              День {currentDay} из {totalDays}
            </Badge>
          </div>
          <Progress value={(currentDay / totalDays) * 100} className="h-2 bg-green-500/20" />
          <div className="flex items-center justify-between mt-2">
            <p className="text-xs text-muted-foreground">
              Осталось {daysRemaining} {daysRemaining === 1 ? 'день' : daysRemaining < 5 ? 'дня' : 'дней'}
            </p>
            <p className="text-xs font-medium text-green-600">
              {Math.round((currentDay / totalDays) * 100)}% пройдено
            </p>
          </div>
        </Card>

        {/* Progress */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              <span className="font-medium text-foreground text-sm">Прогресс на сегодня</span>
            </div>
            <span className="text-sm font-bold text-primary">
              {completedCount}/{dailyPlan.length}
            </span>
          </div>
          <Progress value={progressPercent} className="h-3" />
          <p className="text-xs text-muted-foreground mt-2">
            {progressPercent === 100 
              ? '🎉 Отлично! Все задачи на сегодня выполнены!' 
              : `Выполнено ${Math.round(progressPercent)}% плана`}
          </p>
        </Card>

        {/* Today's Date */}
        <div className="flex items-center gap-2 px-1">
          <CalendarDays className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">
            {format(new Date(), 'd MMMM, EEEE', { locale: ru })}
          </span>
        </div>

        {/* Schedule */}
        <div className="space-y-3">
          <AnimatePresence>
            {dailyPlan.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card 
                  className={cn(
                    "p-4 cursor-pointer transition-all hover:shadow-md",
                    task.isCompleted && "bg-primary/5 border-primary/20"
                  )}
                  onClick={() => handleCompleteTask(task.id, task.route, task.action)}
                >
                  <div className="flex items-start gap-3">
                    {/* Time */}
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-mono text-muted-foreground">
                        {task.time}
                      </span>
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center mt-1 border transition-all",
                        task.isCompleted 
                          ? "bg-primary text-primary-foreground border-primary" 
                          : getTypeColor(task.type)
                      )}>
                        {task.isCompleted ? (
                          <Check className="w-5 h-5" />
                        ) : (
                          task.icon
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className={cn(
                            "font-medium text-sm",
                            task.isCompleted ? "text-primary line-through" : "text-foreground"
                          )}>
                            {task.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {task.description}
                          </p>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={cn("text-xs shrink-0", getTypeColor(task.type))}
                        >
                          {getTypeLabel(task.type)}
                        </Badge>
                      </div>
                    </div>

                    {/* Checkbox */}
                    <Checkbox 
                      checked={task.isCompleted}
                      onCheckedChange={() => handleCompleteTask(task.id, task.route, task.action)}
                      className="mt-1"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <Card className="p-4 bg-gradient-to-r from-health-medicine/10 to-health-activity/10 border-health-medicine/20">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-foreground text-sm">Подробнее о препарате</h4>
              <p className="text-xs text-muted-foreground">Состав, инструкция, отзывы</p>
            </div>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => navigate('/medicine')}
              className="shrink-0"
            >
              Открыть
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};

export default MyPlan;
