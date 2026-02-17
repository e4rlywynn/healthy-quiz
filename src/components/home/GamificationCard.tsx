import { motion } from 'framer-motion';
import { Flame, Trophy, Star, ChevronRight } from 'lucide-react';
import { useGamification } from '@/hooks/useGamification';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function GamificationCard() {
  const { streak, xp, levelProgress, currentLevelXp, xpForNextLevel, achievements, userAchievements, recordDailyActivity, loading } = useGamification();
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Record daily activity on mount
  useEffect(() => {
    recordDailyActivity();
  }, [recordDailyActivity]);

  if (loading) return null;

  const unlockedCount = userAchievements.length;
  const totalCount = achievements.length;
  const recentAchievements = achievements
    .filter(a => userAchievements.some(ua => ua.achievement_id === a.id))
    .slice(-3);

  return (
    <motion.div
      className="rounded-2xl border border-border bg-card p-4 space-y-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <Star className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">{t('gamificationCard.level', { level: xp.level })}</p>
            <p className="text-[10px] text-muted-foreground">{currentLevelXp}/{xpForNextLevel} XP</p>
          </div>
        </div>
        <button onClick={() => navigate('/achievements')} className="flex items-center gap-1 text-xs text-primary">
          <Trophy className="w-3.5 h-3.5" />
          {unlockedCount}/{totalCount}
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      {/* XP Progress */}
      <Progress value={levelProgress} className="h-2" />

      {/* Streak + recent achievements */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 bg-orange-500/10 rounded-xl px-3 py-1.5">
          <Flame className="w-4 h-4 text-orange-500" />
          <span className="text-sm font-bold text-orange-600">{streak.current_streak}</span>
          <span className="text-[10px] text-orange-500/70">{t('gamificationCard.days')}</span>
        </div>
        <div className="flex items-center gap-1 flex-1 overflow-hidden">
          {recentAchievements.map(a => (
            <Badge key={a.id} variant="secondary" className="text-[10px] px-1.5 py-0.5 flex-shrink-0">
              {a.icon} {a.title}
            </Badge>
          ))}
          {recentAchievements.length === 0 && (
            <span className="text-[10px] text-muted-foreground">{t('gamificationCard.unlockFirst')}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
