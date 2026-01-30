import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Pill, 
  Stethoscope, 
  Activity, 
  Heart, 
  Dumbbell, 
  Moon,
  Brain,
  Apple,
  Shield,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useOnboardingData } from '@/hooks/useOnboardingData';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

interface Recommendation {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  path: string;
  color: string;
  bgColor: string;
  priority: number;
}

// Mapping symptoms/goals to recommendations
const SYMPTOM_RECOMMENDATIONS: Record<string, Recommendation> = {
  fatigue: {
    id: 'fatigue',
    title: 'Борьба с усталостью',
    description: 'Проверьте уровень энергии и получите рекомендации',
    icon: Activity,
    path: '/wellbeing',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500/10',
    priority: 1,
  },
  headache: {
    id: 'headache',
    title: 'Консультация невролога',
    description: 'Запишитесь к специалисту для диагностики',
    icon: Stethoscope,
    path: '/consultations',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    priority: 2,
  },
  stress: {
    id: 'stress',
    title: 'Снижение стресса',
    description: 'Дыхательные упражнения и медитации',
    icon: Brain,
    path: '/exercises',
    color: 'text-violet-500',
    bgColor: 'bg-violet-500/10',
    priority: 1,
  },
  sleep: {
    id: 'sleep',
    title: 'Улучшение сна',
    description: 'Отслеживайте качество сна и формируйте привычки',
    icon: Moon,
    path: '/wellbeing',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/10',
    priority: 1,
  },
  digestion: {
    id: 'digestion',
    title: 'Здоровье ЖКТ',
    description: 'Консультация гастроэнтеролога',
    icon: Stethoscope,
    path: '/consultations',
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    priority: 2,
  },
  weight: {
    id: 'weight',
    title: 'Контроль веса',
    description: 'Отслеживайте активность и калории',
    icon: Activity,
    path: '/activity',
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
    priority: 1,
  },
  skin: {
    id: 'skin',
    title: 'Здоровье кожи',
    description: 'Запишитесь к дерматологу',
    icon: Sparkles,
    path: '/consultations',
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
    priority: 3,
  },
  immunity: {
    id: 'immunity',
    title: 'Укрепление иммунитета',
    description: 'Витамины и профилактика',
    icon: Shield,
    path: '/medicine',
    color: 'text-teal-500',
    bgColor: 'bg-teal-500/10',
    priority: 2,
  },
  energy: {
    id: 'energy',
    title: 'Повышение энергии',
    description: 'Физическая активность и питание',
    icon: Dumbbell,
    path: '/exercises',
    color: 'text-rose-500',
    bgColor: 'bg-rose-500/10',
    priority: 1,
  },
};

const GOAL_RECOMMENDATIONS: Record<string, Recommendation> = {
  lose_weight: {
    id: 'lose_weight',
    title: 'План похудения',
    description: 'Тренировки и отслеживание прогресса',
    icon: Dumbbell,
    path: '/exercises',
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
    priority: 1,
  },
  gain_muscle: {
    id: 'gain_muscle',
    title: 'Набор мышечной массы',
    description: 'Силовые тренировки и питание',
    icon: Dumbbell,
    path: '/exercises',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
    priority: 1,
  },
  improve_sleep: {
    id: 'improve_sleep',
    title: 'Качественный сон',
    description: 'Трекинг и рекомендации для сна',
    icon: Moon,
    path: '/wellbeing',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/10',
    priority: 1,
  },
  reduce_stress: {
    id: 'reduce_stress',
    title: 'Антистресс программа',
    description: 'Медитации и дыхательные практики',
    icon: Brain,
    path: '/exercises',
    color: 'text-violet-500',
    bgColor: 'bg-violet-500/10',
    priority: 1,
  },
  healthy_eating: {
    id: 'healthy_eating',
    title: 'Здоровое питание',
    description: 'Консультация диетолога',
    icon: Apple,
    path: '/consultations',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    priority: 2,
  },
  mental_health: {
    id: 'mental_health',
    title: 'Ментальное здоровье',
    description: 'Поддержка психолога',
    icon: Heart,
    path: '/consultations',
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
    priority: 1,
  },
  overall_health: {
    id: 'overall_health',
    title: 'Общий чекап',
    description: 'Комплексная консультация терапевта',
    icon: Stethoscope,
    path: '/consultations',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    priority: 2,
  },
};

const TIMELINE_MESSAGES: Record<string, string> = {
  '1_month': 'Интенсивный план на 30 дней',
  '3_months': 'Сбалансированный план на 3 месяца',
  '6_months': 'Устойчивые изменения за полгода',
  'no_rush': 'Постепенные изменения в своём темпе',
};

export const PersonalizedRecommendations = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: onboardingData, loading } = useOnboardingData();

  const recommendations = useMemo(() => {
    if (!onboardingData) return [];

    const allRecs: Recommendation[] = [];
    const seenIds = new Set<string>();

    // Add symptom-based recommendations
    onboardingData.symptoms.forEach((symptom) => {
      const rec = SYMPTOM_RECOMMENDATIONS[symptom];
      if (rec && !seenIds.has(rec.id)) {
        allRecs.push(rec);
        seenIds.add(rec.id);
      }
    });

    // Add goal-based recommendations
    onboardingData.goals.forEach((goal) => {
      const rec = GOAL_RECOMMENDATIONS[goal];
      if (rec && !seenIds.has(rec.id)) {
        allRecs.push(rec);
        seenIds.add(rec.id);
      }
    });

    // Sort by priority and limit to top 4
    return allRecs.sort((a, b) => a.priority - b.priority).slice(0, 4);
  }, [onboardingData]);

  if (!user || loading || !onboardingData || recommendations.length === 0) {
    return null;
  }

  const timelineMessage = onboardingData.timeline 
    ? TIMELINE_MESSAGES[onboardingData.timeline] 
    : null;

  return (
    <div className="space-y-4">
      {/* Personalized greeting */}
      <div className="bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 rounded-2xl p-4 border border-primary/20">
        <h2 className="text-lg font-bold text-foreground">
          {onboardingData.name ? `${onboardingData.name}, ваш план готов!` : 'Ваш персональный план готов!'}
        </h2>
        {timelineMessage && (
          <p className="text-sm text-muted-foreground mt-1">
            {timelineMessage}
          </p>
        )}
      </div>

      {/* Personalized recommendations */}
      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          Рекомендации для вас
        </h3>
        <div className="space-y-2">
          {recommendations.map((rec) => {
            const Icon = rec.icon;
            return (
              <button
                key={rec.id}
                onClick={() => navigate(rec.path)}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-card border border-border hover:border-primary/30 transition-all text-left group"
              >
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', rec.bgColor)}>
                  <Icon className={cn('w-5 h-5', rec.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground text-sm">{rec.title}</h4>
                  <p className="text-xs text-muted-foreground truncate">{rec.description}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
