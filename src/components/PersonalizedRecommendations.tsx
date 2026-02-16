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
import { useTranslation } from 'react-i18next';

interface Recommendation {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: React.ElementType;
  path: string;
  color: string;
  bgColor: string;
  priority: number;
}

const SYMPTOM_RECOMMENDATIONS: Record<string, Recommendation> = {
  fatigue: {
    id: 'fatigue',
    titleKey: 'recommendations.symptoms.fatigue.title',
    descriptionKey: 'recommendations.symptoms.fatigue.description',
    icon: Activity,
    path: '/wellbeing',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500/10',
    priority: 1,
  },
  headache: {
    id: 'headache',
    titleKey: 'recommendations.symptoms.headache.title',
    descriptionKey: 'recommendations.symptoms.headache.description',
    icon: Stethoscope,
    path: '/consultations',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    priority: 2,
  },
  stress: {
    id: 'stress',
    titleKey: 'recommendations.symptoms.stress.title',
    descriptionKey: 'recommendations.symptoms.stress.description',
    icon: Brain,
    path: '/exercises',
    color: 'text-violet-500',
    bgColor: 'bg-violet-500/10',
    priority: 1,
  },
  sleep: {
    id: 'sleep',
    titleKey: 'recommendations.symptoms.sleep.title',
    descriptionKey: 'recommendations.symptoms.sleep.description',
    icon: Moon,
    path: '/wellbeing',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/10',
    priority: 1,
  },
  digestion: {
    id: 'digestion',
    titleKey: 'recommendations.symptoms.digestion.title',
    descriptionKey: 'recommendations.symptoms.digestion.description',
    icon: Stethoscope,
    path: '/consultations',
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
    priority: 2,
  },
  weight: {
    id: 'weight',
    titleKey: 'recommendations.symptoms.weight.title',
    descriptionKey: 'recommendations.symptoms.weight.description',
    icon: Activity,
    path: '/activity',
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
    priority: 1,
  },
  skin: {
    id: 'skin',
    titleKey: 'recommendations.symptoms.skin.title',
    descriptionKey: 'recommendations.symptoms.skin.description',
    icon: Sparkles,
    path: '/consultations',
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
    priority: 3,
  },
  immunity: {
    id: 'immunity',
    titleKey: 'recommendations.symptoms.immunity.title',
    descriptionKey: 'recommendations.symptoms.immunity.description',
    icon: Shield,
    path: '/medicine',
    color: 'text-teal-500',
    bgColor: 'bg-teal-500/10',
    priority: 2,
  },
  energy: {
    id: 'energy',
    titleKey: 'recommendations.symptoms.energy.title',
    descriptionKey: 'recommendations.symptoms.energy.description',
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
    titleKey: 'recommendations.goals.lose_weight.title',
    descriptionKey: 'recommendations.goals.lose_weight.description',
    icon: Dumbbell,
    path: '/exercises',
    color: 'text-orange-500',
    bgColor: 'bg-orange-500/10',
    priority: 1,
  },
  gain_muscle: {
    id: 'gain_muscle',
    titleKey: 'recommendations.goals.gain_muscle.title',
    descriptionKey: 'recommendations.goals.gain_muscle.description',
    icon: Dumbbell,
    path: '/exercises',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
    priority: 1,
  },
  improve_sleep: {
    id: 'improve_sleep',
    titleKey: 'recommendations.goals.improve_sleep.title',
    descriptionKey: 'recommendations.goals.improve_sleep.description',
    icon: Moon,
    path: '/wellbeing',
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/10',
    priority: 1,
  },
  reduce_stress: {
    id: 'reduce_stress',
    titleKey: 'recommendations.goals.reduce_stress.title',
    descriptionKey: 'recommendations.goals.reduce_stress.description',
    icon: Brain,
    path: '/exercises',
    color: 'text-violet-500',
    bgColor: 'bg-violet-500/10',
    priority: 1,
  },
  healthy_eating: {
    id: 'healthy_eating',
    titleKey: 'recommendations.goals.healthy_eating.title',
    descriptionKey: 'recommendations.goals.healthy_eating.description',
    icon: Apple,
    path: '/consultations',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    priority: 2,
  },
  mental_health: {
    id: 'mental_health',
    titleKey: 'recommendations.goals.mental_health.title',
    descriptionKey: 'recommendations.goals.mental_health.description',
    icon: Heart,
    path: '/consultations',
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
    priority: 1,
  },
  overall_health: {
    id: 'overall_health',
    titleKey: 'recommendations.goals.overall_health.title',
    descriptionKey: 'recommendations.goals.overall_health.description',
    icon: Stethoscope,
    path: '/consultations',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    priority: 2,
  },
};

// Fallback mapping from jointGoal to goals/symptoms when arrays are empty
const JOINT_GOAL_FALLBACK: Record<string, { goals: string[]; symptoms: string[] }> = {
  reduce_pain: { goals: ['reduce_stress', 'overall_health'], symptoms: ['stress', 'fatigue'] },
  restore_mobility: { goals: ['overall_health', 'lose_weight'], symptoms: ['weight', 'energy'] },
  reduce_stiffness: { goals: ['improve_sleep', 'reduce_stress'], symptoms: ['sleep', 'digestion'] },
};

export const PersonalizedRecommendations = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: onboardingData, loading } = useOnboardingData();
  const { t } = useTranslation();

  const recommendations = useMemo(() => {
    if (!onboardingData) return [];

    // Use stored arrays, but fall back to jointGoal mapping if empty
    let symptoms = onboardingData.symptoms;
    let goals = onboardingData.goals;

    if ((!symptoms.length || !goals.length) && onboardingData.jointGoal) {
      const fallback = JOINT_GOAL_FALLBACK[onboardingData.jointGoal];
      if (fallback) {
        if (!symptoms.length) symptoms = fallback.symptoms;
        if (!goals.length) goals = fallback.goals;
      }
    }

    const allRecs: Recommendation[] = [];
    const seenIds = new Set<string>();

    symptoms.forEach((symptom) => {
      const rec = SYMPTOM_RECOMMENDATIONS[symptom];
      if (rec && !seenIds.has(rec.id)) {
        allRecs.push(rec);
        seenIds.add(rec.id);
      }
    });

    goals.forEach((goal) => {
      const rec = GOAL_RECOMMENDATIONS[goal];
      if (rec && !seenIds.has(rec.id)) {
        allRecs.push(rec);
        seenIds.add(rec.id);
      }
    });

    return allRecs.sort((a, b) => a.priority - b.priority).slice(0, 4);
  }, [onboardingData]);

  if (!user || loading || !onboardingData || recommendations.length === 0) {
    return null;
  }

  const timelineMessage = onboardingData.timeline 
    ? t(`recommendations.timeline.${onboardingData.timeline}`)
    : null;

  return (
    <div className="space-y-4">
      <button
        onClick={() => navigate('/my-plan')}
        className="w-full bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 rounded-2xl p-4 border border-primary/20 hover:border-primary/40 hover:shadow-lg transition-all text-left group"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-primary">{t('recommendations.personalPlan')}</span>
            </div>
            <h2 className="text-lg font-bold text-foreground">
              {onboardingData.name 
                ? t('recommendations.planReadyName', { name: onboardingData.name }) 
                : t('recommendations.planReady')}
            </h2>
            {timelineMessage && (
              <p className="text-sm text-muted-foreground mt-1">
                {timelineMessage}
              </p>
            )}
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
      </button>

      <div>
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          {t('recommendations.title')}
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
                  <h4 className="font-medium text-foreground text-sm">{t(rec.titleKey)}</h4>
                  <p className="text-xs text-muted-foreground truncate">{t(rec.descriptionKey)}</p>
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
