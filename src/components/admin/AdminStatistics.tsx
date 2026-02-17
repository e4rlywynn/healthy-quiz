import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { RefreshCw, TrendingUp, BarChart3, Calendar } from 'lucide-react';

interface RetentionData {
  cohort: string;
  d0: number;
  d1: number;
  d7: number;
  d30: number;
}

interface QuizStep {
  step: string;
  views: number;
  dropRate: string;
}

interface CachedData {
  retention: RetentionData[];
  quizSteps: QuizStep[];
  fetchedAt: number;
}

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export const AdminStatistics = () => {
  const [loading, setLoading] = useState(true);
  const [retention, setRetention] = useState<RetentionData[]>([]);
  const [quizSteps, setQuizSteps] = useState<QuizStep[]>([]);
  const cacheRef = useRef<CachedData | null>(null);

  const fetchAll = async (force = false) => {
    // Use cache if fresh
    if (!force && cacheRef.current && Date.now() - cacheRef.current.fetchedAt < CACHE_TTL) {
      setRetention(cacheRef.current.retention);
      setQuizSteps(cacheRef.current.quizSteps);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const [retData, quizData] = await Promise.all([fetchRetention(), fetchQuizHeatmap()]);
      setRetention(retData);
      setQuizSteps(quizData);
      cacheRef.current = { retention: retData, quizSteps: quizData, fetchedAt: Date.now() };
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const fetchRetention = async (): Promise<RetentionData[]> => {
    const { data: regs } = await (supabase.from('analytics_events') as any)
      .select('created_at, user_id')
      .eq('event_type', 'registration')
      .order('created_at', { ascending: true });

    if (!regs || regs.length === 0) return [];

    // Group by week cohorts
    const cohortMap = new Map<string, { users: Set<string>; startDate: Date }>();

    for (const reg of regs) {
      const regDate = new Date(reg.created_at);
      const weekStart = new Date(regDate);
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      const cohortKey = weekStart.toISOString().split('T')[0];

      if (!cohortMap.has(cohortKey)) {
        cohortMap.set(cohortKey, { users: new Set(), startDate: weekStart });
      }
      if (reg.user_id) {
        cohortMap.get(cohortKey)!.users.add(reg.user_id);
      }
    }

    const sortedCohorts = Array.from(cohortMap.entries()).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 6);

    // Collect all user IDs from cohorts to filter visits
    const allUserIds = new Set<string>();
    for (const [, cohort] of sortedCohorts) {
      cohort.users.forEach(uid => allUserIds.add(uid));
    }

    if (allUserIds.size === 0) return [];

    // Fetch visits only for cohort users (limited)
    const userIdArray = Array.from(allUserIds);
    const { data: visits } = await (supabase.from('analytics_events') as any)
      .select('created_at, user_id')
      .eq('event_type', 'page_visit')
      .in('user_id', userIdArray)
      .limit(5000);

    const retentionData: RetentionData[] = [];

    for (const [cohortKey, cohort] of sortedCohorts) {
      const cohortDate = new Date(cohortKey);
      const d0 = cohort.users.size;

      const d1Users = new Set<string>();
      const d7Users = new Set<string>();
      const d30Users = new Set<string>();

      if (visits) {
        for (const visit of visits) {
          if (!cohort.users.has(visit.user_id)) continue;
          const daysDiff = Math.floor((new Date(visit.created_at).getTime() - cohortDate.getTime()) / (1000 * 60 * 60 * 24));
          // Ranges: D1 = day 1-2, D7 = day 3-7, D30 = day 8-30
          if (daysDiff >= 1 && daysDiff <= 2) d1Users.add(visit.user_id);
          if (daysDiff >= 3 && daysDiff <= 7) d7Users.add(visit.user_id);
          if (daysDiff >= 8 && daysDiff <= 30) d30Users.add(visit.user_id);
        }
      }

      retentionData.push({
        cohort: cohortKey,
        d0,
        d1: d0 > 0 ? Math.round((d1Users.size / d0) * 100) : 0,
        d7: d0 > 0 ? Math.round((d7Users.size / d0) * 100) : 0,
        d30: d0 > 0 ? Math.round((d30Users.size / d0) * 100) : 0,
      });
    }

    return retentionData;
  };

  const fetchQuizHeatmap = async (): Promise<QuizStep[]> => {
    const stepNames = [
      'welcome', 'gender', 'age_range', 'body_type', 'goals', 'joint_goals',
      'symptoms', 'problem_areas', 'pain_time', 'movement_limitations',
      'activity_level', 'lifestyle', 'diet', 'meal_habits', 'water_intake',
      'sleep_quality', 'energy_level', 'stress_level', 'desired_result',
      'timeline', 'motivation', 'obstacles', 'body_metrics', 'target_weight',
      'name', 'loading_analysis', 'personal_result', 'personal_video',
      'product_recommendation', 'email', 'phone', 'password',
    ];

    const results = await Promise.all(
      stepNames.map(step =>
        (supabase.from('analytics_events') as any)
          .select('id', { count: 'exact', head: true })
          .eq('event_type', 'quiz_step_view')
          .contains('metadata', { step })
      )
    );

    const stepData: QuizStep[] = [];
    let prevViews = 0;

    for (let i = 0; i < stepNames.length; i++) {
      const views = results[i].count ?? 0;
      const dropRate = prevViews > 0 && views < prevViews
        ? `−${Math.round(((prevViews - views) / prevViews) * 100)}%`
        : '—';
      stepData.push({ step: stepNames[i], views, dropRate });
      prevViews = views;
    }

    return stepData;
  };

  useEffect(() => { fetchAll(); }, []);

  const retentionColor = (val: number) => {
    if (val >= 50) return 'bg-green-500/30 text-green-700';
    if (val >= 30) return 'bg-lime-500/20 text-lime-700';
    if (val >= 15) return 'bg-yellow-500/20 text-yellow-700';
    if (val >= 5) return 'bg-orange-500/20 text-orange-700';
    return 'bg-red-500/10 text-red-600';
  };

  const dropColor = (drop: string) => {
    if (drop === '—') return 'text-muted-foreground';
    const val = parseInt(drop.replace('−', '').replace('%', ''));
    if (val >= 40) return 'text-red-600 font-bold';
    if (val >= 20) return 'text-orange-600 font-semibold';
    if (val >= 10) return 'text-yellow-600';
    return 'text-muted-foreground';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-40">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <BarChart3 className="w-5 h-5" /> Аналитика
        </h2>
        <Button variant="ghost" size="sm" onClick={() => fetchAll(true)}><RefreshCw className="w-4 h-4" /></Button>
      </div>

      {/* Cohort Retention */}
      <Card className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-foreground text-sm">Когортный Retention</h3>
        </div>

        {retention.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">Нет данных о регистрациях</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-muted-foreground font-medium">Когорта</th>
                  <th className="text-center py-2 text-muted-foreground font-medium">Всего</th>
                  <th className="text-center py-2 text-muted-foreground font-medium">D1</th>
                  <th className="text-center py-2 text-muted-foreground font-medium">D7</th>
                  <th className="text-center py-2 text-muted-foreground font-medium">D30</th>
                </tr>
              </thead>
              <tbody>
                {retention.map(r => (
                  <tr key={r.cohort} className="border-b border-border/50">
                    <td className="py-2 text-foreground font-medium">{r.cohort}</td>
                    <td className="text-center py-2">
                      <Badge variant="secondary" className="text-[10px]">{r.d0}</Badge>
                    </td>
                    <td className="text-center py-2">
                      <span className={`inline-block rounded px-2 py-0.5 text-[10px] font-medium ${retentionColor(r.d1)}`}>{r.d1}%</span>
                    </td>
                    <td className="text-center py-2">
                      <span className={`inline-block rounded px-2 py-0.5 text-[10px] font-medium ${retentionColor(r.d7)}`}>{r.d7}%</span>
                    </td>
                    <td className="text-center py-2">
                      <span className={`inline-block rounded px-2 py-0.5 text-[10px] font-medium ${retentionColor(r.d30)}`}>{r.d30}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Quiz Heatmap */}
      <Card className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-foreground text-sm">Heatmap отвалов квиза</h3>
        </div>

        {quizSteps.length === 0 || quizSteps.every(s => s.views === 0) ? (
          <p className="text-sm text-muted-foreground text-center py-4">Нет данных по шагам квиза</p>
        ) : (
          <div className="space-y-1">
            {quizSteps.filter(s => s.views > 0).map((step) => {
              const maxViews = quizSteps[0]?.views || 1;
              const barWidth = (step.views / maxViews) * 100;
              return (
                <div key={step.step} className="flex items-center gap-2">
                  <span className="text-[10px] text-muted-foreground w-24 truncate flex-shrink-0">{step.step}</span>
                  <div className="flex-1 h-4 bg-muted/50 rounded-sm overflow-hidden relative">
                    <div
                      className="h-full bg-gradient-to-r from-primary/60 to-primary/30 rounded-sm transition-all"
                      style={{ width: `${Math.max(barWidth, 2)}%` }}
                    />
                    <span className="absolute right-1 top-0 text-[9px] text-foreground leading-4">{step.views}</span>
                  </div>
                  <span className={`text-[10px] w-10 text-right flex-shrink-0 ${dropColor(step.dropRate)}`}>
                    {step.dropRate}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
};
