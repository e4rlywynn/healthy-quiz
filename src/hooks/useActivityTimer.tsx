import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { DAILY_TASKS, ONETIME_TASKS, schedulePlanReminder, PlanTask } from './usePlanTasks';
import { format } from 'date-fns';

export type ActivityType = 'water' | 'walk' | 'calories' | 'exercise' | 'medication' | 'plan';

interface ActivityReminder {
  type: ActivityType;
  title: string;
  description: string;
  action: string;
  icon: string;
  route?: string;
  planTaskId?: string;
}

const TIMER_DURATION = 60 * 60 * 1000; // 60 minutes in milliseconds
const TIMER_STORAGE_KEY = 'activity_timer_end';
const ACTIVITY_INDEX_KEY = 'activity_reminder_index';

export function useActivityTimer() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [timeRemaining, setTimeRemaining] = useState<number>(TIMER_DURATION);
  const [isExpired, setIsExpired] = useState(false);
  const [showReminder, setShowReminder] = useState(false);
  const [currentActivity, setCurrentActivity] = useState<ActivityReminder | null>(null);
  
  // Build activities from plan tasks + standalone activities
  const buildActivities = useCallback((): ActivityReminder[] => {
    const now = new Date();
    const currentTime = format(now, 'HH:mm');
    const today = format(now, 'yyyy-MM-dd');
    const completedToday = JSON.parse(localStorage.getItem(`plan_tasks_${today}`) || '[]');
    const completedSet = new Set(completedToday);

    const activities: ActivityReminder[] = [];

    // Add plan tasks as activities
    const allPlanTasks = [...ONETIME_TASKS, ...DAILY_TASKS];
    
    allPlanTasks.forEach(task => {
      // Skip already completed tasks
      if (completedSet.has(task.id)) return;
      
      // Skip one-time tasks if already done
      if (task.id === 'call' && localStorage.getItem('manager_call_answered') === 'true') return;
      if (task.id === 'consultation' && localStorage.getItem('consultation_booked') === 'true') return;

      let activityType: ActivityType = 'plan';
      if (task.type === 'water') activityType = 'water';
      else if (task.type === 'activity') activityType = 'walk';
      else if (task.type === 'food') activityType = 'calories';
      else if (task.type === 'medication') activityType = 'medication';

      activities.push({
        type: activityType,
        title: task.title,
        description: task.description,
        action: task.type === 'medication' ? 'Применить' : 'Отметить',
        icon: task.icon,
        route: task.route,
        planTaskId: task.id,
      });
    });

    // Add default activities if no plan tasks
    if (activities.length === 0) {
      activities.push(
        {
          type: 'water',
          title: t('activityTimer.reminders.water.title'),
          description: t('activityTimer.reminders.water.description'),
          action: t('activityTimer.reminders.water.action'),
          icon: '💧',
          route: '/activity',
        },
        {
          type: 'walk',
          title: t('activityTimer.reminders.walk.title'),
          description: t('activityTimer.reminders.walk.description'),
          action: t('activityTimer.reminders.walk.action'),
          icon: '🚶',
          route: '/activity',
        },
        {
          type: 'calories',
          title: t('activityTimer.reminders.calories.title'),
          description: t('activityTimer.reminders.calories.description'),
          action: t('activityTimer.reminders.calories.action'),
          icon: '🍎',
          route: '/activity',
        },
        {
          type: 'exercise',
          title: t('activityTimer.reminders.exercise.title'),
          description: t('activityTimer.reminders.exercise.description'),
          action: t('activityTimer.reminders.exercise.action'),
          icon: '💪',
          route: '/exercises',
        }
      );
    }

    return activities;
  }, [t]);

  const [activities, setActivities] = useState<ActivityReminder[]>([]);

  // Update activities when plan changes
  useEffect(() => {
    setActivities(buildActivities());

    const handleStorageChange = () => {
      setActivities(buildActivities());
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('plan-task-completed', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('plan-task-completed', handleStorageChange);
    };
  }, [buildActivities]);

  const getNextActivity = useCallback(() => {
    if (activities.length === 0) return null;
    
    const storedIndex = localStorage.getItem(ACTIVITY_INDEX_KEY);
    const currentIndex = storedIndex ? parseInt(storedIndex, 10) : 0;
    const nextIndex = (currentIndex + 1) % activities.length;
    localStorage.setItem(ACTIVITY_INDEX_KEY, nextIndex.toString());
    return activities[currentIndex % activities.length];
  }, [activities]);

  const addNotification = useCallback(async (activity: ActivityReminder) => {
    if (!user) return;
    
    // Store notification in localStorage for the notifications page
    const notifications = JSON.parse(localStorage.getItem('app_notifications') || '[]');
    const newNotification = {
      id: Date.now(),
      type: activity.planTaskId ? 'plan_reminder' : 'activity',
      activityType: activity.type,
      planTaskId: activity.planTaskId,
      title: activity.title,
      message: activity.description,
      icon: activity.icon,
      time: new Date().toISOString(),
      read: false
    };
    notifications.unshift(newNotification);
    localStorage.setItem('app_notifications', JSON.stringify(notifications.slice(0, 50)));
    
    // Dispatch event to update notifications badge
    window.dispatchEvent(new CustomEvent('new-notification'));
  }, [user]);

  const requestNotificationPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }, []);

  const sendPushNotification = useCallback((activity: ActivityReminder) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(activity.title, {
        body: activity.description,
        icon: '/favicon.png',
        tag: activity.planTaskId ? `plan-${activity.planTaskId}` : 'activity-reminder'
      });
    }
  }, []);

  const startTimer = useCallback(() => {
    const endTime = Date.now() + TIMER_DURATION;
    localStorage.setItem(TIMER_STORAGE_KEY, endTime.toString());
    setTimeRemaining(TIMER_DURATION);
    setIsExpired(false);
    setShowReminder(false);
  }, []);

  const handleTimerExpired = useCallback(() => {
    const activity = getNextActivity();
    if (!activity) return;
    
    setCurrentActivity(activity);
    setIsExpired(true);
    setShowReminder(true);
    
    // Send push notification
    sendPushNotification(activity);
    
    // Add to notifications list
    addNotification(activity);
  }, [getNextActivity, sendPushNotification, addNotification]);

  const dismissReminder = useCallback(() => {
    setShowReminder(false);
    startTimer();
  }, [startTimer]);

  const completeActivity = useCallback((navigateTo?: string) => {
    // Mark plan task as completed if it's a plan task
    if (currentActivity?.planTaskId) {
      const today = format(new Date(), 'yyyy-MM-dd');
      const stored = localStorage.getItem(`plan_tasks_${today}`);
      const completed = stored ? JSON.parse(stored) : [];
      if (!completed.includes(currentActivity.planTaskId)) {
        completed.push(currentActivity.planTaskId);
        localStorage.setItem(`plan_tasks_${today}`, JSON.stringify(completed));
        window.dispatchEvent(new CustomEvent('plan-task-completed'));
      }
    }
    
    setShowReminder(false);
    startTimer();
    return navigateTo || currentActivity?.route;
  }, [startTimer, currentActivity]);

  // Initialize timer
  useEffect(() => {
    requestNotificationPermission();
    
    const storedEndTime = localStorage.getItem(TIMER_STORAGE_KEY);
    
    if (storedEndTime) {
      const endTime = parseInt(storedEndTime, 10);
      const remaining = endTime - Date.now();
      
      if (remaining <= 0) {
        handleTimerExpired();
      } else {
        setTimeRemaining(remaining);
      }
    } else {
      startTimer();
    }
  }, []);

  // Timer tick
  useEffect(() => {
    if (isExpired) return;
    
    const interval = setInterval(() => {
      const storedEndTime = localStorage.getItem(TIMER_STORAGE_KEY);
      if (!storedEndTime) return;
      
      const remaining = parseInt(storedEndTime, 10) - Date.now();
      
      if (remaining <= 0) {
        handleTimerExpired();
        clearInterval(interval);
      } else {
        setTimeRemaining(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isExpired, handleTimerExpired]);

  // Format time as MM:SS
  const formatTime = (ms: number): string => {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Get upcoming schedule (for popover)
  const getUpcomingSchedule = useCallback(() => {
    return activities.slice(0, 5).map((activity, index) => ({
      ...activity,
      estimatedTime: new Date(Date.now() + (index + 1) * TIMER_DURATION),
      isNext: index === 0,
    }));
  }, [activities]);

  return {
    timeRemaining,
    formattedTime: formatTime(timeRemaining),
    isExpired,
    showReminder,
    currentActivity,
    dismissReminder,
    completeActivity,
    startTimer,
    activities,
    getUpcomingSchedule
  };
}
