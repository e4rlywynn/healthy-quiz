import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export type ActivityType = 'water' | 'walk' | 'calories' | 'exercise';

interface ActivityReminder {
  type: ActivityType;
  title: string;
  description: string;
  action: string;
  icon: string;
}

const TIMER_DURATION = 60 * 60 * 1000; // 60 minutes in milliseconds
const TIMER_STORAGE_KEY = 'activity_timer_end';
const ACTIVITY_INDEX_KEY = 'activity_reminder_index';
const DISMISSED_TODAY_KEY = 'activity_dismissed_today';

export function useActivityTimer() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [timeRemaining, setTimeRemaining] = useState<number>(TIMER_DURATION);
  const [isExpired, setIsExpired] = useState(false);
  const [showReminder, setShowReminder] = useState(false);
  const [currentActivity, setCurrentActivity] = useState<ActivityReminder | null>(null);
  
  const activities: ActivityReminder[] = [
    {
      type: 'water',
      title: t('activityTimer.reminders.water.title'),
      description: t('activityTimer.reminders.water.description'),
      action: t('activityTimer.reminders.water.action'),
      icon: '💧'
    },
    {
      type: 'walk',
      title: t('activityTimer.reminders.walk.title'),
      description: t('activityTimer.reminders.walk.description'),
      action: t('activityTimer.reminders.walk.action'),
      icon: '🚶'
    },
    {
      type: 'calories',
      title: t('activityTimer.reminders.calories.title'),
      description: t('activityTimer.reminders.calories.description'),
      action: t('activityTimer.reminders.calories.action'),
      icon: '🍎'
    },
    {
      type: 'exercise',
      title: t('activityTimer.reminders.exercise.title'),
      description: t('activityTimer.reminders.exercise.description'),
      action: t('activityTimer.reminders.exercise.action'),
      icon: '💪'
    }
  ];

  const getNextActivity = useCallback(() => {
    const storedIndex = localStorage.getItem(ACTIVITY_INDEX_KEY);
    const currentIndex = storedIndex ? parseInt(storedIndex, 10) : 0;
    const nextIndex = (currentIndex + 1) % activities.length;
    localStorage.setItem(ACTIVITY_INDEX_KEY, nextIndex.toString());
    return activities[currentIndex];
  }, [activities]);

  const addNotification = useCallback(async (activity: ActivityReminder) => {
    if (!user) return;
    
    // Store notification in localStorage for the notifications page
    const notifications = JSON.parse(localStorage.getItem('app_notifications') || '[]');
    const newNotification = {
      id: Date.now(),
      type: 'activity',
      activityType: activity.type,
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
        tag: 'activity-reminder'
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
    setShowReminder(false);
    startTimer();
    return navigateTo;
  }, [startTimer]);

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

  return {
    timeRemaining,
    formattedTime: formatTime(timeRemaining),
    isExpired,
    showReminder,
    currentActivity,
    dismissReminder,
    completeActivity,
    startTimer,
    activities
  };
}
