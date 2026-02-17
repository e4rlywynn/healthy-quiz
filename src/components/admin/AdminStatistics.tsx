import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { RefreshCw, TrendingUp, BarChart3, Calendar, Info } from 'lucide-react';

interface RetentionData {
  cohort: string;
  total: number;
  returned_next_day: number;
  returned_week: number;
  returned_month: number;
  pct_next_day: number;
  pct_week: number;
  pct_month: number;
}

interface QuizStep {
  step: string;
  label: string;
  views: number;
  dropRate: string;
}

interface CachedData {
  retention: RetentionData[];
  quizSteps: QuizStep[];
  fetchedAt: number;
}

const CACHE_TTL = 5 * 60 * 1000;

const STEP_LABELS: Record<string, string> = {
  welcome: '👋 Приветствие',
  gender: '⚧ Пол',
  age_range: '🎂 Возраст',
  body_type: '🧍 Тип тела',
  goals: '🎯 Цели',
  joint_goals: '🦴 Цель суставов',
  symptoms: '🩹 Симптомы',
  problem_areas: '📍 Проблемные зоны',
  pain_time: '⏰ Когда боль',
  movement_limitations: '🚶 Ограничения',
  activity_level: '💪 Активность',
  lifestyle: '🏡 Образ жизни',
  diet: '🥗 Питание',
  meal_habits: '🍽️ Приемы пищи',
  water_intake: '💧 Вода',
  sleep_quality: '😴 Сон',
  energy_level: '⚡ Энергия',
  stress_level: '😰 Стресс',
  desired_result: '✨ Желаемый результат',
  timeline: '📅 Сроки',
  motivation: '🔥 Мотивация',
  obstacles: '🚧 Препятствия',
  body_metrics: '📏 Параметры тела',
  target_weight: '⚖️ Целевой вес',
  name: '✏️ Имя',
  loading_analysis: '⏳ Анализ',
  personal_result: '📊 Результат',
  personal_video: '🎬 Видео',
  product_recommendation: '💊 Рекомендация',
  // SimplifiedQuiz steps
  movementLimitations: '🚶 Ограничения',
  painTime: '⏰ Когда боль',
  personalResult: '📊 Результат',
  userName: '✏️ Имя',
  loadingAnalysis: '⏳ Анализ',
  personalVideo: '🎬 Видео',
  productRecommendation: '💊 Рекомендация',
  email: '📧 Email',
  phone: '📱 Телефон',
  password: '🔐 Пароль',
};

export const AdminStatistics = () => {
  const [loading, setLoading] = useState(true);
  const [retention, setRetention] = useState<RetentionData[]>([]);
  const [quizSteps, setQuizSteps] = useState<QuizStep[]>([]);
  const cacheRef = useRef<CachedData | null>(null);

  const fetchAll = async (force = false) => {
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

    const cohortMap = new Map<string, { users: Set<string>; startDate: Date }>();
    for (const reg of regs) {
      const regDate = new Date(reg.created_at);
      const weekStart = new Date(regDate);
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      const cohortKey = weekStart.toISOString().split('T')[0];
      if (!cohortMap.has(cohortKey)) {
        cohortMap.set(cohortKey, { users: new Set(), startDate: weekStart });
      }
      if (reg.user_id) cohortMap.get(cohortKey)!.users.add(reg.user_id);
    }

    const sortedCohorts = Array.from(cohortMap.entries()).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 6);
    const allUserIds = new Set<string>();
    for (const [, cohort] of sortedCohorts) cohort.users.forEach(uid => allUserIds.add(uid));
    if (allUserIds.size === 0) return [];

    const { data: visits } = await (supabase.from('analytics_events') as any)
      .select('created_at, user_id')
      .eq('event_type', 'page_visit')
      .in('user_id', Array.from(allUserIds))
      .limit(5000);

    const retentionData: RetentionData[] = [];
    for (const [cohortKey, cohort] of sortedCohorts) {
      const cohortDate = new Date(cohortKey);
      const total = cohort.users.size;

      const nextDayUsers = new Set<string>();
      const weekUsers = new Set<string>();
      const monthUsers = new Set<string>();

      if (visits) {
        for (const visit of visits) {
          if (!cohort.users.has(visit.user_id)) continue;
          const daysDiff = Math.floor((new Date(visit.created_at).getTime() - cohortDate.getTime()) / (1000 * 60 * 60 * 24));
          if (daysDiff >= 1 && daysDiff <= 2) nextDayUsers.add(visit.user_id);
          if (daysDiff >= 1 && daysDiff <= 7) weekUsers.add(visit.user_id);
          if (daysDiff >= 1 && daysDiff <= 30) monthUsers.add(visit.user_id);
        }
      }

      retentionData.push({
        cohort: cohortKey,
        total,
        returned_next_day: nextDayUsers.size,
        returned_week: weekUsers.size,
        returned_month: monthUsers.size,
        pct_next_day: total > 0 ? Math.round((nextDayUsers.size / total) * 100) : 0,
        pct_week: total > 0 ? Math.round((weekUsers.size / total) * 100) : 0,
        pct_month: total > 0 ? Math.round((monthUsers.size / total) * 100) : 0,
      });
    }
    return retentionData;
  };

  const fetchQuizHeatmap = async (): Promise<QuizStep[]> => {
    // Check both quiz systems: full quiz + simplified quiz
    const allStepNames = [
      'welcome', 'gender', 'age_range', 'body_type', 'goals', 'joint_goals',
      'symptoms', 'problem_areas', 'pain_time', 'movement_limitations',
      'activity_level', 'lifestyle', 'diet', 'meal_habits', 'water_intake',
      'sleep_quality', 'energy_level', 'stress_level', 'desired_result',
      'timeline', 'motivation', 'obstacles', 'body_metrics', 'target_weight',
      'name', 'loading_analysis', 'personal_result', 'personal_video',
      'product_recommendation', 'email', 'phone', 'password',
      // SimplifiedQuiz step names (camelCase)
      'movementLimitations', 'painTime', 'personalResult', 'userName',
      'loadingAnalysis', 'personalVideo', 'productRecommendation',
    ];

    const results = await Promise.all(
      allStepNames.map(step =>
        (supabase.from('analytics_events') as any)
          .select('id', { count: 'exact', head: true })
          .eq('event_type', 'quiz_step_view')
          .contains('metadata', { step })
      )
    );

    // Merge full quiz + simplified quiz steps with same meaning
    const mergeMap: Record<string, string> = {
      movementLimitations: 'movement_limitations',
      painTime: 'pain_time',
      personalResult: 'personal_result',
      userName: 'name',
      loadingAnalysis: 'loading_analysis',
      personalVideo: 'personal_video',
      productRecommendation: 'product_recommendation',
    };

    const merged = new Map<string, number>();
    for (let i = 0; i < allStepNames.length; i++) {
      const step = allStepNames[i];
      const count = results[i].count ?? 0;
      const canonicalName = mergeMap[step] || step;
      merged.set(canonicalName, (merged.get(canonicalName) || 0) + count);
    }

    // Build ordered list (preserving original order, skip zero-view steps at end)
    const orderedKeys = [
      'welcome', 'gender', 'age_range', 'body_type', 'goals', 'joint_goals',
      'symptoms', 'problem_areas', 'pain_time', 'movement_limitations',
      'activity_level', 'lifestyle', 'diet', 'meal_habits', 'water_intake',
      'sleep_quality', 'energy_level', 'stress_level', 'desired_result',
      'timeline', 'motivation', 'obstacles', 'body_metrics', 'target_weight',
      'name', 'loading_analysis', 'personal_result', 'personal_video',
      'product_recommendation', 'email', 'phone', 'password',
    ];

    const stepData: QuizStep[] = [];
    let prevViews = 0;
    for (const step of orderedKeys) {
      const views = merged.get(step) || 0;
      const dropRate = prevViews > 0 && views < prevViews
        ? `−${Math.round(((prevViews - views) / prevViews) * 100)}%`
        : '—';
      stepData.push({ step, label: STEP_LABELS[step] || step, views, dropRate });
      if (views > 0) prevViews = views;
    }

    return stepData;
  };

  useEffect(() => { fetchAll(); }, []);

  const retentionColor = (val: number) => {
    if (val >= 50) return 'bg-green-500/30 text-green-700 dark:text-green-400';
    if (val >= 30) return 'bg-lime-500/20 text-lime-700 dark:text-lime-400';
    if (val >= 15) return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400';
    if (val >= 5) return 'bg-orange-500/20 text-orange-700 dark:text-orange-400';
    return 'bg-red-500/10 text-red-600 dark:text-red-400';
  };

  const dropColor = (drop: string) => {
    if (drop === '—') return 'text-muted-foreground';
    const val = parseInt(drop.replace('−', '').replace('%', ''));
    if (val >= 40) return 'text-red-600 font-bold';
    if (val >= 20) return 'text-orange-600 font-semibold';
    if (val >= 10) return 'text-yellow-600';
    return 'text-muted-foreground';
  };

  const formatCohortDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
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

      {/* Cohort Retention — simplified */}
      <Card className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-foreground text-sm">Возвращаемость пользователей</h3>
        </div>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <Info className="w-3 h-3" />
          Сколько % пользователей вернулись в приложение после регистрации
        </p>

        {retention.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">Нет данных о регистрациях</p>
        ) : (
          <div className="space-y-3">
            {retention.map(r => (
              <div key={r.cohort} className="rounded-xl border border-border p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-foreground">
                    Неделя от {formatCohortDate(r.cohort)}
                  </span>
                  <Badge variant="secondary" className="text-[10px]">
                    {r.total} чел.
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center rounded-lg p-2 bg-muted/30">
                    <div className={`text-lg font-bold ${r.pct_next_day >= 20 ? 'text-green-600' : r.pct_next_day >= 10 ? 'text-yellow-600' : 'text-red-500'}`}>
                      {r.pct_next_day}%
                    </div>
                    <div className="text-[10px] text-muted-foreground leading-tight">
                      На след. день
                    </div>
                    <div className="text-[9px] text-muted-foreground/60">
                      {r.returned_next_day} из {r.total}
                    </div>
                  </div>
                  <div className="text-center rounded-lg p-2 bg-muted/30">
                    <div className={`text-lg font-bold ${r.pct_week >= 15 ? 'text-green-600' : r.pct_week >= 5 ? 'text-yellow-600' : 'text-red-500'}`}>
                      {r.pct_week}%
                    </div>
                    <div className="text-[10px] text-muted-foreground leading-tight">
                      За неделю
                    </div>
                    <div className="text-[9px] text-muted-foreground/60">
                      {r.returned_week} из {r.total}
                    </div>
                  </div>
                  <div className="text-center rounded-lg p-2 bg-muted/30">
                    <div className={`text-lg font-bold ${r.pct_month >= 10 ? 'text-green-600' : r.pct_month >= 3 ? 'text-yellow-600' : 'text-red-500'}`}>
                      {r.pct_month}%
                    </div>
                    <div className="text-[10px] text-muted-foreground leading-tight">
                      За месяц
                    </div>
                    <div className="text-[9px] text-muted-foreground/60">
                      {r.returned_month} из {r.total}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Quiz Heatmap */}
      <Card className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-foreground text-sm">Воронка квиза — где отваливаются</h3>
        </div>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <Info className="w-3 h-3" />
          Количество пользователей на каждом шаге квиза и процент оттока
        </p>

        {quizSteps.every(s => s.views === 0) ? (
          <div className="text-center py-6 space-y-2">
            <p className="text-sm text-muted-foreground">Нет данных по шагам квиза</p>
            <p className="text-xs text-muted-foreground/60">Данные появятся после того, как пользователи начнут проходить квиз</p>
          </div>
        ) : (
          <div className="space-y-1">
            {quizSteps.filter(s => s.views > 0).map((step) => {
              const maxViews = Math.max(...quizSteps.map(s => s.views), 1);
              const barWidth = (step.views / maxViews) * 100;
              return (
                <div key={step.step} className="flex items-center gap-2">
                  <span className="text-[10px] text-muted-foreground w-28 truncate flex-shrink-0" title={step.step}>
                    {step.label}
                  </span>
                  <div className="flex-1 h-5 bg-muted/50 rounded-sm overflow-hidden relative">
                    <div
                      className="h-full bg-gradient-to-r from-primary/60 to-primary/30 rounded-sm transition-all"
                      style={{ width: `${Math.max(barWidth, 2)}%` }}
                    />
                    <span className="absolute right-1 top-0 text-[9px] text-foreground leading-5 font-medium">{step.views}</span>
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
