import { useState, useEffect, useCallback } from 'react';
import { format, addDays, differenceInDays, isToday, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';

export type PlanTaskType = 'medication' | 'activity' | 'call' | 'consultation' | 'water' | 'food';

export interface PlanTask {
  id: string;
  time: string;
  title: string;
  description: string;
  type: PlanTaskType;
  icon: string;
  route?: string;
}

const PLAN_START_DATE_KEY = 'plan_start_date';
const PLAN_DURATION_DAYS = 30;

// Daily schedule template
export const DAILY_TASKS: PlanTask[] = [
  {
    id: 'water_morning',
    time: '07:30',
    title: 'Выпить стакан воды',
    description: '250 мл натощак',
    type: 'water',
    icon: '💧',
    route: '/activity',
  },
  {
    id: 'medication_morning',
    time: '08:00',
    title: 'Нанести гель Congelum',
    description: 'Утреннее применение',
    type: 'medication',
    icon: '💊',
    route: '/medicine',
  },
  {
    id: 'breakfast',
    time: '08:30',
    title: 'Завтрак',
    description: 'Отметьте калории',
    type: 'food',
    icon: '🍎',
    route: '/activity',
  },
  {
    id: 'water_midday',
    time: '11:00',
    title: 'Выпить воду',
    description: '250 мл',
    type: 'water',
    icon: '💧',
    route: '/activity',
  },
  {
    id: 'activity_walk',
    time: '12:00',
    title: 'Прогулка',
    description: '15-20 минут',
    type: 'activity',
    icon: '🚶',
    route: '/activity',
  },
  {
    id: 'lunch',
    time: '13:00',
    title: 'Обед',
    description: 'Заполните рацион',
    type: 'food',
    icon: '🍎',
    route: '/activity',
  },
  {
    id: 'medication_afternoon',
    time: '14:00',
    title: 'Нанести гель Congelum',
    description: 'Дневное применение',
    type: 'medication',
    icon: '💊',
    route: '/medicine',
  },
  {
    id: 'water_afternoon',
    time: '16:00',
    title: 'Выпить воду',
    description: '250 мл',
    type: 'water',
    icon: '💧',
    route: '/activity',
  },
  {
    id: 'dinner',
    time: '19:00',
    title: 'Ужин',
    description: 'Легкий ужин',
    type: 'food',
    icon: '🍎',
    route: '/activity',
  },
  {
    id: 'water_evening',
    time: '20:00',
    title: 'Выпить воду',
    description: '250 мл перед сном',
    type: 'water',
    icon: '💧',
    route: '/activity',
  },
  {
    id: 'medication_evening',
    time: '21:00',
    title: 'Нанести гель Congelum',
    description: 'Вечернее применение',
    type: 'medication',
    icon: '💊',
    route: '/medicine',
  },
];

// One-time tasks
export const ONETIME_TASKS: PlanTask[] = [
  {
    id: 'call',
    time: '07:00',
    title: 'Ответить на звонок менеджера',
    description: 'Персональный план лечения',
    type: 'call',
    icon: '📞',
  },
  {
    id: 'consultation',
    time: '15:00',
    title: 'Записаться к врачу',
    description: 'Ортопед/Ревматолог',
    type: 'consultation',
    icon: '🩺',
    route: '/consultations',
  },
];

export function usePlanTasks() {
  const [planStartDate, setPlanStartDate] = useState<Date | null>(null);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());

  // Initialize plan start date
  useEffect(() => {
    const storedDate = localStorage.getItem(PLAN_START_DATE_KEY);
    if (storedDate) {
      setPlanStartDate(parseISO(storedDate));
    } else {
      const today = new Date();
      localStorage.setItem(PLAN_START_DATE_KEY, format(today, 'yyyy-MM-dd'));
      setPlanStartDate(today);
    }
  }, []);

  // Load today's completed tasks
  useEffect(() => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const stored = localStorage.getItem(`plan_tasks_${today}`);
    if (stored) {
      try {
        setCompletedTasks(new Set(JSON.parse(stored)));
      } catch {
        setCompletedTasks(new Set());
      }
    }
  }, []);

  const getCurrentDay = useCallback((): number => {
    if (!planStartDate) return 1;
    return Math.min(differenceInDays(new Date(), planStartDate) + 1, PLAN_DURATION_DAYS);
  }, [planStartDate]);

  const getDaysRemaining = useCallback((): number => {
    return PLAN_DURATION_DAYS - getCurrentDay() + 1;
  }, [getCurrentDay]);

  const isTaskCompleted = useCallback((taskId: string): boolean => {
    return completedTasks.has(taskId);
  }, [completedTasks]);

  const isOnetimeTaskCompleted = useCallback((taskId: string): boolean => {
    if (taskId === 'call') {
      return localStorage.getItem('manager_call_answered') === 'true';
    }
    if (taskId === 'consultation') {
      return localStorage.getItem('consultation_booked') === 'true';
    }
    return false;
  }, []);

  const completeTask = useCallback((taskId: string): void => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const newCompleted = new Set(completedTasks);
    newCompleted.add(taskId);
    setCompletedTasks(newCompleted);
    localStorage.setItem(`plan_tasks_${today}`, JSON.stringify([...newCompleted]));

    // Add notification
    addPlanNotification(taskId);
  }, [completedTasks]);

  const completeOnetimeTask = useCallback((taskId: string): void => {
    if (taskId === 'call') {
      localStorage.setItem('manager_call_answered', 'true');
    }
    if (taskId === 'consultation') {
      localStorage.setItem('consultation_booked', 'true');
    }
    addPlanNotification(taskId);
  }, []);

  const getTodaysTasks = useCallback((): (PlanTask & { isCompleted: boolean })[] => {
    const tasks: (PlanTask & { isCompleted: boolean })[] = [];

    // Add one-time tasks if not completed
    ONETIME_TASKS.forEach(task => {
      if (!isOnetimeTaskCompleted(task.id)) {
        tasks.push({
          ...task,
          isCompleted: false,
        });
      }
    });

    // Add daily tasks
    DAILY_TASKS.forEach(task => {
      tasks.push({
        ...task,
        isCompleted: isTaskCompleted(task.id),
      });
    });

    // Sort by time
    return tasks.sort((a, b) => a.time.localeCompare(b.time));
  }, [isTaskCompleted, isOnetimeTaskCompleted]);

  const getNextPlanTask = useCallback((): (PlanTask & { isCompleted: boolean }) | null => {
    const now = new Date();
    const currentTime = format(now, 'HH:mm');
    const tasks = getTodaysTasks();

    // Find next uncompleted task
    for (const task of tasks) {
      if (!task.isCompleted && task.time >= currentTime) {
        return task;
      }
    }

    // If all future tasks are done, return first uncompleted
    return tasks.find(t => !t.isCompleted) || null;
  }, [getTodaysTasks]);

  const getProgress = useCallback((): { completed: number; total: number; percent: number } => {
    const tasks = getTodaysTasks();
    const completed = tasks.filter(t => t.isCompleted).length;
    const total = tasks.length;
    return {
      completed,
      total,
      percent: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }, [getTodaysTasks]);

  return {
    planStartDate,
    currentDay: getCurrentDay(),
    daysRemaining: getDaysRemaining(),
    totalDays: PLAN_DURATION_DAYS,
    completedTasks,
    isTaskCompleted,
    isOnetimeTaskCompleted,
    completeTask,
    completeOnetimeTask,
    getTodaysTasks,
    getNextPlanTask,
    getProgress,
    dailyTasks: DAILY_TASKS,
    onetimeTasks: ONETIME_TASKS,
  };
}

// Helper to add plan notification
function addPlanNotification(taskId: string) {
  const task = [...DAILY_TASKS, ...ONETIME_TASKS].find(t => t.id === taskId);
  if (!task) return;

  const notifications = JSON.parse(localStorage.getItem('app_notifications') || '[]');
  const newNotification = {
    id: Date.now(),
    type: 'plan',
    planTaskType: task.type,
    title: `✓ ${task.title}`,
    message: 'Задача выполнена',
    icon: task.icon,
    time: new Date().toISOString(),
    read: false,
  };
  notifications.unshift(newNotification);
  localStorage.setItem('app_notifications', JSON.stringify(notifications.slice(0, 50)));
  window.dispatchEvent(new CustomEvent('new-notification'));
}

// Schedule notification for upcoming task
export function schedulePlanReminder(task: PlanTask) {
  const notifications = JSON.parse(localStorage.getItem('app_notifications') || '[]');
  const newNotification = {
    id: Date.now(),
    type: 'plan_reminder',
    planTaskType: task.type,
    title: task.title,
    message: task.description,
    icon: task.icon,
    time: new Date().toISOString(),
    read: false,
  };
  notifications.unshift(newNotification);
  localStorage.setItem('app_notifications', JSON.stringify(notifications.slice(0, 50)));
  window.dispatchEvent(new CustomEvent('new-notification'));

  // Browser push notification
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(task.title, {
      body: task.description,
      icon: '/favicon.png',
      tag: `plan-${task.id}`,
    });
  }
}
