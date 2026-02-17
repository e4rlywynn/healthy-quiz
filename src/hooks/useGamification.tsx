import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { format, differenceInCalendarDays } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface Achievement {
  id: string;
  key: string;
  title: string;
  description: string | null;
  icon: string;
  category: string;
  requirement_value: number;
  xp_reward: number;
}

interface UserAchievement {
  achievement_id: string;
  unlocked_at: string;
}

interface Streak {
  current_streak: number;
  longest_streak: number;
  last_active_date: string | null;
  total_active_days: number;
}

interface XP {
  total_xp: number;
  level: number;
}

const XP_PER_LEVEL = 100;

export function useGamification() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [userAchievements, setUserAchievements] = useState<UserAchievement[]>([]);
  const [streak, setStreak] = useState<Streak>({ current_streak: 0, longest_streak: 0, last_active_date: null, total_active_days: 0 });
  const [xp, setXp] = useState<XP>({ total_xp: 0, level: 1 });
  const [loading, setLoading] = useState(true);

  const fetchAll = useCallback(async () => {
    if (!user) { setLoading(false); return; }
    try {
      const [{ data: allAch }, { data: userAch }, { data: streakData }, { data: xpData }] = await Promise.all([
        (supabase.from('achievements') as any).select('*').order('category'),
        (supabase.from('user_achievements') as any).select('achievement_id, unlocked_at').eq('user_id', user.id),
        (supabase.from('user_streaks') as any).select('*').eq('user_id', user.id).maybeSingle(),
        (supabase.from('user_xp') as any).select('*').eq('user_id', user.id).maybeSingle(),
      ]);
      setAchievements(allAch || []);
      setUserAchievements(userAch || []);
      if (streakData) setStreak(streakData);
      if (xpData) setXp({ total_xp: xpData.total_xp, level: xpData.level });
    } catch (e) { console.error(e); }
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  // Record daily activity — call on app open
  const recordDailyActivity = useCallback(async () => {
    if (!user) return;
    const today = format(new Date(), 'yyyy-MM-dd');

    const { data: existing } = await (supabase.from('user_streaks') as any)
      .select('*').eq('user_id', user.id).maybeSingle();

    if (!existing) {
      await (supabase.from('user_streaks') as any).insert({
        user_id: user.id, current_streak: 1, longest_streak: 1, last_active_date: today, total_active_days: 1,
      });
      await ensureXpRow();
      await addXp(5); // daily login XP
      setStreak({ current_streak: 1, longest_streak: 1, last_active_date: today, total_active_days: 1 });
      return;
    }

    if (existing.last_active_date === today) return; // already recorded

    const daysDiff = existing.last_active_date
      ? differenceInCalendarDays(new Date(today), new Date(existing.last_active_date))
      : 999;

    let newStreak = daysDiff === 1 ? existing.current_streak + 1 : 1;
    const newLongest = Math.max(newStreak, existing.longest_streak);

    await (supabase.from('user_streaks') as any).update({
      current_streak: newStreak,
      longest_streak: newLongest,
      last_active_date: today,
      total_active_days: existing.total_active_days + 1,
    }).eq('user_id', user.id);

    await addXp(5);
    setStreak({ current_streak: newStreak, longest_streak: newLongest, last_active_date: today, total_active_days: existing.total_active_days + 1 });

    // Check streak achievements
    await checkStreakAchievements(newStreak);
  }, [user]);

  const ensureXpRow = async () => {
    if (!user) return;
    const { data } = await (supabase.from('user_xp') as any).select('id').eq('user_id', user.id).maybeSingle();
    if (!data) {
      await (supabase.from('user_xp') as any).insert({ user_id: user.id, total_xp: 0, level: 1 });
    }
  };

  const addXp = async (amount: number) => {
    if (!user) return;
    await ensureXpRow();
    const { data } = await (supabase.from('user_xp') as any).select('total_xp, level').eq('user_id', user.id).maybeSingle();
    if (!data) return;
    const newXp = data.total_xp + amount;
    const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1;
    await (supabase.from('user_xp') as any).update({ total_xp: newXp, level: newLevel }).eq('user_id', user.id);
    
    if (newLevel > data.level) {
      toast({ title: `🎉 Уровень ${newLevel}!`, description: `Вы достигли нового уровня` });
    }
    setXp({ total_xp: newXp, level: newLevel });
  };

  const unlockAchievement = async (achievementKey: string) => {
    if (!user) return;
    const ach = achievements.find(a => a.key === achievementKey);
    if (!ach) return;
    const alreadyUnlocked = userAchievements.some(ua => ua.achievement_id === ach.id);
    if (alreadyUnlocked) return;

    await (supabase.from('user_achievements') as any).insert({ user_id: user.id, achievement_id: ach.id });
    await addXp(ach.xp_reward);
    toast({ title: `${ach.icon} ${ach.title}`, description: `+${ach.xp_reward} XP` });
    setUserAchievements(prev => [...prev, { achievement_id: ach.id, unlocked_at: new Date().toISOString() }]);
  };

  const checkStreakAchievements = async (currentStreak: number) => {
    const streakAchievements = [
      { key: 'streak_3', val: 3 },
      { key: 'streak_7', val: 7 },
      { key: 'streak_14', val: 14 },
      { key: 'streak_30', val: 30 },
    ];
    for (const sa of streakAchievements) {
      if (currentStreak >= sa.val) {
        await unlockAchievement(sa.key);
      }
    }
  };

  const xpForNextLevel = XP_PER_LEVEL;
  const currentLevelXp = xp.total_xp % XP_PER_LEVEL;
  const levelProgress = (currentLevelXp / xpForNextLevel) * 100;

  return {
    achievements,
    userAchievements,
    streak,
    xp,
    levelProgress,
    currentLevelXp,
    xpForNextLevel,
    loading,
    recordDailyActivity,
    unlockAchievement,
    addXp,
    refresh: fetchAll,
  };
}
