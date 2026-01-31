import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Progress } from "@/components/ui/progress";
import { 
  Check, 
  Phone, 
  Footprints, 
  Heart,
  Stethoscope
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useTranslation } from 'react-i18next';
import { useCelebration } from './CelebrationEffect';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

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
  isHiding?: boolean;
}

export function DailyTasks() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { celebrate } = useCelebration();
  const [visibleTasks, setVisibleTasks] = useState<DailyTask[]>([]);
  const [loading, setLoading] = useState(true);
  const previousCompletedRef = useRef<Set<string>>(new Set());
  const [callAnswered, setCallAnswered] = useState(() => {
    return localStorage.getItem('manager_call_answered') === 'true';
  });
  const [hiddenTaskIds, setHiddenTaskIds] = useState<Set<string>>(() => {
    const stored = localStorage.getItem('hidden_daily_tasks');
    return stored ? new Set(JSON.parse(stored)) : new Set();
  });
  const [showConsultation, setShowConsultation] = useState(() => {
    return localStorage.getItem('show_consultation_task') === 'true';
  });

  const checkCallAnswered = async (): Promise<boolean> => {
    return localStorage.getItem('manager_call_answered') === 'true';
  };

  const hideTask = (taskId: string) => {
    const newHidden = new Set(hiddenTaskIds);
    newHidden.add(taskId);
    setHiddenTaskIds(newHidden);
    localStorage.setItem('hidden_daily_tasks', JSON.stringify([...newHidden]));
    
    // When first task (answer_call) is hidden, show consultation task
    if (taskId === 'answer_call' && !showConsultation) {
      setTimeout(() => {
        setShowConsultation(true);
        localStorage.setItem('show_consultation_task', 'true');
      }, 400);
    }
  };

  const handleAnswerCall = () => {
    const wasCompleted = localStorage.getItem('manager_call_answered') === 'true';
    localStorage.setItem('manager_call_answered', 'true');
    setCallAnswered(true);
    
    if (!wasCompleted) {
      celebrate('casino');
      toast.success(t('dailyTasks.taskCompleted'), {
        description: t('dailyTasks.answerCall'),
      });
      
      // Hide task with animation after celebration
      setTimeout(() => {
        hideTask('answer_call');
      }, 800);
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

  const checkConsultationBooked = async (): Promise<boolean> => {
    return localStorage.getItem('consultation_booked') === 'true';
  };

  const handleBookConsultation = () => {
    const wasCompleted = localStorage.getItem('consultation_booked') === 'true';
    if (!wasCompleted) {
      localStorage.setItem('consultation_booked', 'true');
      celebrate('casino');
      toast.success(t('dailyTasks.taskCompleted'), {
        description: t('dailyTasks.bookConsultation'),
      });
      
      setTimeout(() => {
        hideTask('book_consultation');
      }, 800);
    }
    navigate('/consultations');
  };

  const fetchTaskStatus = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    const allTaskDefinitions: Omit<DailyTask, 'isCompleted'>[] = [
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

    // Add consultation task if unlocked
    if (showConsultation) {
      allTaskDefinitions.push({
        id: 'book_consultation',
        titleKey: 'dailyTasks.bookConsultation',
        descriptionKey: 'dailyTasks.bookConsultationDesc',
        icon: <Stethoscope className="w-4 h-4" />,
        action: handleBookConsultation,
        checkCompletion: checkConsultationBooked,
      });
    }

    // Filter out hidden tasks
    const visibleTaskDefs = allTaskDefinitions.filter(
      task => !hiddenTaskIds.has(task.id)
    );

    const tasksWithStatus = await Promise.all(
      visibleTaskDefs.map(async (task) => ({
        ...task,
        isCompleted: await task.checkCompletion(),
      }))
    );

    // Check for newly completed tasks (not from clicking, but from background actions like logging activity)
    const currentCompleted = new Set(
      tasksWithStatus.filter(t => t.isCompleted).map(t => t.id)
    );
    
    currentCompleted.forEach(taskId => {
      if (!previousCompletedRef.current.has(taskId) && previousCompletedRef.current.size > 0) {
        const task = tasksWithStatus.find(t => t.id === taskId);
        if (task) {
          celebrate('casino');
          toast.success(t('dailyTasks.taskCompleted'), {
            description: t(task.titleKey),
          });
          
          // Hide task with animation
          setTimeout(() => {
            hideTask(taskId);
          }, 800);
        }
      }
    });

    // Check if all visible tasks completed
    const visibleIncomplete = tasksWithStatus.filter(t => !t.isCompleted);
    if (visibleIncomplete.length === 0 && tasksWithStatus.length > 0) {
      const wasAllCompleted = previousCompletedRef.current.size >= visibleTaskDefs.length;
      if (!wasAllCompleted && previousCompletedRef.current.size > 0) {
        setTimeout(() => {
          celebrate('fireworks');
          toast.success(t('dailyTasks.allCompleted'), {
            description: t('dailyTasks.greatJob'),
          });
        }, 1500);
      }
    }

    previousCompletedRef.current = currentCompleted;
    setVisibleTasks(tasksWithStatus);
    setLoading(false);
  };

  useEffect(() => {
    fetchTaskStatus();
    
    const interval = setInterval(fetchTaskStatus, 10000);
    return () => clearInterval(interval);
  }, [user, hiddenTaskIds, showConsultation]);

  // Calculate progress based on all tasks (including hidden completed ones)
  const totalTasks = 3 + (showConsultation ? 1 : 0);
  const completedCount = hiddenTaskIds.size + visibleTasks.filter(t => t.isCompleted).length;
  const progressPercent = totalTasks > 0 ? (completedCount / totalTasks) * 100 : 0;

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
          {completedCount}/{totalTasks}
        </span>
      </div>
      
      <Progress 
        value={progressPercent} 
        className="h-2 mb-3" 
      />

      <div className="flex gap-2 overflow-hidden">
        <AnimatePresence mode="popLayout">
          {visibleTasks.map((task) => (
            <motion.button
              key={task.id}
              layout
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ 
                opacity: 0, 
                scale: 0.5, 
                y: -20,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              transition={{ 
                layout: { duration: 0.3, ease: "easeInOut" },
                opacity: { duration: 0.2 },
                scale: { duration: 0.2 }
              }}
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
                "flex-1 p-3 rounded-xl transition-colors text-left min-w-0",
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
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
