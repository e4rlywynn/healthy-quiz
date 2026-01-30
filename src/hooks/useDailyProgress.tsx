import { useState, useEffect } from 'react';
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { format, differenceInDays } from "date-fns";

interface DailyProgress {
  // Medication course
  medicationDaysCompleted: number;
  medicationTotalDays: number;
  medicationProgress: number;
  
  // Activity
  todaySteps: number;
  goalSteps: number;
  activityProgress: number;
  activityChange: number;
  
  loading: boolean;
  refresh: () => Promise<void>;
}

export function useDailyProgress(): DailyProgress {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    medicationDaysCompleted: 0,
    medicationTotalDays: 30,
    medicationProgress: 0,
    todaySteps: 0,
    goalSteps: 10000,
    activityProgress: 0,
    activityChange: 0,
  });

  const fetchProgress = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    const today = format(new Date(), 'yyyy-MM-dd');

    try {
      // Fetch medication course data
      const { data: medications } = await supabase
        .from('user_medications')
        .select('start_date, end_date')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      let medicationDaysCompleted = 0;
      let medicationTotalDays = 30;
      let medicationProgress = 0;

      if (medications) {
        const startDate = new Date(medications.start_date);
        const endDate = medications.end_date 
          ? new Date(medications.end_date) 
          : new Date(startDate.getTime() + 30 * 24 * 60 * 60 * 1000); // Default 30 days
        
        medicationDaysCompleted = Math.max(0, differenceInDays(new Date(), startDate));
        medicationTotalDays = differenceInDays(endDate, startDate);
        medicationProgress = medicationTotalDays > 0 
          ? Math.min((medicationDaysCompleted / medicationTotalDays) * 100, 100) 
          : 0;
      }

      // Fetch activity goals
      const { data: goals } = await supabase
        .from('activity_goals')
        .select('daily_steps')
        .eq('user_id', user.id)
        .maybeSingle();

      const goalSteps = goals?.daily_steps || 10000;

      // Fetch today's activity
      const { data: todayActivity } = await supabase
        .from('activity_logs')
        .select('steps')
        .eq('user_id', user.id)
        .eq('date', today)
        .maybeSingle();

      const todaySteps = todayActivity?.steps || 0;
      const activityProgress = goalSteps > 0 
        ? Math.min((todaySteps / goalSteps) * 100, 100) 
        : 0;

      // Calculate activity change (compare to last 7 days average)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      
      const { data: weekActivity } = await supabase
        .from('activity_logs')
        .select('steps')
        .eq('user_id', user.id)
        .gte('date', format(sevenDaysAgo, 'yyyy-MM-dd'))
        .lt('date', today);

      const avgSteps = weekActivity && weekActivity.length > 0
        ? weekActivity.reduce((sum, log) => sum + (log.steps || 0), 0) / weekActivity.length
        : 0;

      const activityChange = avgSteps > 0 
        ? Math.round(((todaySteps - avgSteps) / avgSteps) * 100) 
        : 0;

      setData({
        medicationDaysCompleted,
        medicationTotalDays,
        medicationProgress,
        todaySteps,
        goalSteps,
        activityProgress,
        activityChange,
      });
    } catch (error) {
      console.error('Error fetching daily progress:', error);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchProgress();
  }, [user]);

  return {
    ...data,
    loading,
    refresh: fetchProgress,
  };
}
