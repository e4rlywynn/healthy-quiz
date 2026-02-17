import { PageLayout } from '@/components/PageLayout';
import { useGamification } from '@/hooks/useGamification';
import { motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Flame, Star, Trophy, Lock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Achievements = () => {
  const { achievements, userAchievements, streak, xp, levelProgress, currentLevelXp, xpForNextLevel, loading } = useGamification();
  const { t } = useTranslation();

  const isUnlocked = (achId: string) => userAchievements.some(ua => ua.achievement_id === achId);

  const categories = [
    { key: 'streaks', color: 'from-orange-500/20 to-amber-500/20' },
    { key: 'activity', color: 'from-blue-500/20 to-cyan-500/20' },
    { key: 'health', color: 'from-emerald-500/20 to-green-500/20' },
    { key: 'exercise', color: 'from-violet-500/20 to-purple-500/20' },
    { key: 'social', color: 'from-pink-500/20 to-rose-500/20' },
    { key: 'general', color: 'from-slate-500/20 to-gray-500/20' },
  ];

  if (loading) {
    return (
      <PageLayout title={t('achievementsPage.title')}>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title={t('achievementsPage.title')}>
      <div className="space-y-5">
        {/* Stats header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-5 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
                <Star className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-2xl font-bold text-foreground">{t('gamificationCard.level', { level: xp.level })}</p>
                <p className="text-sm text-muted-foreground">{t('achievementsPage.totalXp', { xp: xp.total_xp })}</p>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{currentLevelXp} XP</span>
                <span>{xpForNextLevel} XP</span>
              </div>
              <Progress value={levelProgress} className="h-3" />
            </div>
          </Card>
        </motion.div>

        {/* Streak card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center">
                  <Flame className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">{streak.current_streak}</p>
                  <p className="text-xs text-muted-foreground">{t('achievementsPage.daysInRow')}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-foreground">{streak.longest_streak} 🏆</p>
                <p className="text-[10px] text-muted-foreground">{t('achievementsPage.record')}</p>
                <p className="text-xs text-muted-foreground mt-1">{t('achievementsPage.totalDays', { days: streak.total_active_days })}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Achievement count */}
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary" />
          <span className="font-semibold text-foreground">{t('achievementsPage.unlockedOf', { unlocked: userAchievements.length, total: achievements.length })}</span>
        </div>

        {/* Achievements by category */}
        {categories.map(cat => {
          const catAchs = achievements.filter(a => a.category === cat.key);
          if (catAchs.length === 0) return null;
          return (
            <motion.div key={cat.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <p className="text-sm font-semibold text-foreground mb-2">{t(`achievementsPage.categories.${cat.key}`)}</p>
              <div className="space-y-2">
                {catAchs.map(ach => {
                  const unlocked = isUnlocked(ach.id);
                  return (
                    <Card key={ach.id} className={`p-3 transition-all ${unlocked ? 'border-primary/30 bg-primary/5' : 'opacity-60'}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${unlocked ? `bg-gradient-to-br ${cat.color}` : 'bg-muted'}`}>
                          {unlocked ? ach.icon : <Lock className="w-4 h-4 text-muted-foreground" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${unlocked ? 'text-foreground' : 'text-muted-foreground'}`}>{ach.title}</p>
                          <p className="text-[11px] text-muted-foreground truncate">{ach.description}</p>
                        </div>
                        <Badge variant={unlocked ? 'default' : 'secondary'} className="text-[10px] flex-shrink-0">
                          +{ach.xp_reward} XP
                        </Badge>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </PageLayout>
  );
};

export default Achievements;
