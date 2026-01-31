import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Progress } from "@/components/ui/progress";
import { 
  Check, 
  Phone, 
  Footprints, 
  Heart 
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useTranslation } from 'react-i18next';
import { useCelebration } from './CelebrationEffect';
import { toast } from 'sonner';

interface DailyTask {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: React.ReactNode;
  isCompleted: boolean;
  route?: string;
  action?: () => void;
  checkCompletion: () => Promise<boolean>;
  tourId?: string;
}

export function DailyTasks() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { celebrate } = useCelebration();
  const [tasks, setTasks] = useState<DailyTask[]>([]);
  const [loading, setLoading] = useState(true);
  const previousCompletedRef = useRef<Set<string>>(new Set());
  const [callAnswered, setCallAnswered] = useState(() => {
    return localStorage.getItem('manager_call_answered') === 'true';
  });

  const checkCallAnswered = async (): Promise<boolean> => {
    return localStorage.getItem('manager_call_answered') === 'true';
  };

  const handleAnswerCall = () => {
    const wasCompleted = localStorage.getItem('manager_call_answered') === 'true';
    localStorage.setItem('manager_call_answered', 'true');
    setCallAnswered(true);
    
    if (!wasCompleted) {
      // Trigger celebration for newly completed task
      celebrate('casino');
      toast.success(t('dailyTasks.taskCompleted'), {
        description: t('dailyTasks.answerCall'),
      });
    }
    
    fetchTaskStatus();
  };

  const checkActivityLogged = async (): Promise<boolean> => {
    if (!user) return false;
    
    const today = format(new Date(), 'yyyy-MM-dd');
    const { data } = await supabase
      .from('activity_logs')
      .select('steps')
      .eq('user_id', user.id)
      .eq('date', today)
      .maybeSingle();
    
    return !!(data && data.steps && data.steps >= 1000);
  };

  const checkWellbeingLogged = async (): Promise<boolean> => {
    if (!user) return false;
    
    const today = format(new Date(), 'yyyy-MM-dd');
    const { data } = await supabase
      .from('wellbeing_entries')
      .select('id')
      .eq('user_id', user.id)
      .eq('date', today)
      .maybeSingle();
    
    return !!data;
  };

  const fetchTaskStatus = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    const taskDefinitions: Omit<DailyTask, 'isCompleted'>[] = [
      {
        id: 'answer_call',
        titleKey: 'dailyTasks.answerCall',
        descriptionKey: 'dailyTasks.managerPlan',
        icon: <Phone className="w-4 h-4" />,
        action: handleAnswerCall,
        checkCompletion: checkCallAnswered,
        tourId: 'daily-call',
      },
      {
        id: 'log_activity',
        titleKey: 'dailyTasks.logActivity',
        descriptionKey: 'dailyTasks.addSteps',
        icon: <Footprints className="w-4 h-4" />,
        route: '/activity',
        checkCompletion: checkActivityLogged,
      },
      {
        id: 'log_wellbeing',
        titleKey: 'dailyTasks.logWellbeing',
        descriptionKey: 'dailyTasks.fillDiary',
        icon: <Heart className="w-4 h-4" />,
        route: '/wellbeing',
        checkCompletion: checkWellbeingLogged,
      },
    ];

    const tasksWithStatus = await Promise.all(
      taskDefinitions.map(async (task) => ({
        ...task,
        isCompleted: await task.checkCompletion(),
      }))
    );

    // Check for newly completed tasks
    const currentCompleted = new Set(
      tasksWithStatus.filter(t => t.isCompleted).map(t => t.id)
    );
    
    // Find tasks that are now completed but weren't before
    currentCompleted.forEach(taskId => {
      if (!previousCompletedRef.current.has(taskId) && previousCompletedRef.current.size > 0) {
        // New task completed - trigger celebration
        const task = tasksWithStatus.find(t => t.id === taskId);
        if (task) {
          celebrate('casino');
          toast.success(t('dailyTasks.taskCompleted'), {
            description: t(task.titleKey),
          });
        }
      }
    });

    // Check if all tasks completed
    const allCompleted = tasksWithStatus.every(t => t.isCompleted);
    const wasAllCompleted = previousCompletedRef.current.size === taskDefinitions.length;
    
    if (allCompleted && !wasAllCompleted && previousCompletedRef.current.size > 0) {
      // All tasks just completed - extra celebration!
      setTimeout(() => {
        celebrate('fireworks');
        toast.success(t('dailyTasks.allCompleted'), {
          description: t('dailyTasks.greatJob'),
        });
      }, 1500);
    }

    previousCompletedRef.current = currentCompleted;
    setTasks(tasksWithStatus);
    setLoading(false);
  };

  useEffect(() => {
    fetchTaskStatus();
    
    // Set up interval to check for task completion periodically
    const interval = setInterval(fetchTaskStatus, 10000);
    return () => clearInterval(interval);
  }, [user]);

  const completedCount = tasks.filter(t => t.isCompleted).length;
  const totalCount = tasks.length;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  if (loading) {
    return (
      <div className="bg-card rounded-2xl p-4 border border-border animate-pulse">
        <div className="h-4 bg-muted rounded w-1/3 mb-3"></div>
        <div className="h-2 bg-muted rounded mb-3"></div>
        <div className="flex gap-2">
          <div className="h-10 bg-muted rounded flex-1"></div>
          <div className="h-10 bg-muted rounded flex-1"></div>
          <div className="h-10 bg-muted rounded flex-1"></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="bg-card rounded-2xl p-4 border border-border">
      <div className="flex items-center justify-between mb-2">
        <span className="font-medium text-foreground text-sm">
          {t('dailyTasks.title')}
        </span>
        <span className="text-xs font-semibold text-primary">
          {completedCount}/{totalCount}
        </span>
      </div>
      
      <Progress 
        value={progressPercent} 
        className="h-2 mb-3" 
      />

      <div className="flex gap-2">
        {tasks.map((task) => (
          <button
            key={task.id}
            data-tour={task.tourId}
            data-daily-task={task.id}
            onClick={() => {
              if (task.action) {
                task.action();
              } else if (task.route) {
                navigate(task.route);
              }
            }}
            className={cn(
              "flex-1 p-3 rounded-xl transition-all duration-200 text-left",
              "hover:scale-[1.02] active:scale-[0.98]",
              task.isCompleted 
                ? "bg-primary/10 border-2 border-primary/30" 
                : "bg-secondary/50 border-2 border-transparent hover:border-primary/20"
            )}
          >
            <div className="flex items-center justify-between mb-1">
              <div className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300",
                task.isCompleted 
                  ? "bg-primary text-primary-foreground scale-110" 
                  : "bg-muted text-muted-foreground"
              )}>
                {task.isCompleted ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  task.icon
                )}
              </div>
            </div>
            <p className={cn(
              "text-xs font-medium line-clamp-2",
              task.isCompleted ? "text-primary" : "text-foreground"
            )}>
              {t(task.titleKey)}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
