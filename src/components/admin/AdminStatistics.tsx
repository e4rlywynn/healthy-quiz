import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { 
  Users, 
  UserPlus, 
  Eye, 
  Phone, 
  Crown, 
  CreditCard, 
  XCircle, 
  RefreshCw,
  TrendingUp,
  ArrowRight
} from 'lucide-react';

interface StatItem {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

interface FunnelStep {
  label: string;
  value: number;
  rate: string;
}

export const AdminStatistics = () => {
  const [stats, setStats] = useState<StatItem[]>([]);
  const [funnel, setFunnel] = useState<FunnelStep[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<'today' | 'week' | 'month' | 'all'>('all');

  const fetchStats = async () => {
    setLoading(true);
    try {
      let dateFilter: string | null = null;
      const now = new Date();

      if (period === 'today') {
        dateFilter = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
      } else if (period === 'week') {
        const weekAgo = new Date(now);
        weekAgo.setDate(weekAgo.getDate() - 7);
        dateFilter = weekAgo.toISOString();
      } else if (period === 'month') {
        const monthAgo = new Date(now);
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        dateFilter = monthAgo.toISOString();
      }

      const eventTypes = [
        'page_visit',
        'registration',
        'phone_form_view',
        'phone_entered',
        'paywall_view',
        'paywall_subscribe',
        'paywall_dismiss',
      ] as const;

      const counts: Record<string, number> = {};

      for (const type of eventTypes) {
        let query = (supabase.from('analytics_events') as any)
          .select('id', { count: 'exact', head: true })
          .eq('event_type', type);

        if (dateFilter) {
          query = query.gte('created_at', dateFilter);
        }

        const { count } = await query;
        counts[type] = count ?? 0;
      }

      const statItems: StatItem[] = [
        { label: 'Посетители', value: counts.page_visit, icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
        { label: 'Регистрации', value: counts.registration, icon: UserPlus, color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900/30' },
        { label: 'Просмотры формы номера', value: counts.phone_form_view, icon: Eye, color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900/30' },
        { label: 'Введённые номера', value: counts.phone_entered, icon: Phone, color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900/30' },
        { label: 'Просмотры пейволла', value: counts.paywall_view, icon: Crown, color: 'text-yellow-600', bgColor: 'bg-yellow-100 dark:bg-yellow-900/30' },
        { label: 'Подписки', value: counts.paywall_subscribe, icon: CreditCard, color: 'text-emerald-600', bgColor: 'bg-emerald-100 dark:bg-emerald-900/30' },
        { label: 'Отказы от пейволла', value: counts.paywall_dismiss, icon: XCircle, color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900/30' },
      ];

      setStats(statItems);

      // Build funnel
      const funnelSteps: FunnelStep[] = [
        { label: 'Посетители', value: counts.page_visit, rate: '100%' },
        { label: 'Форма номера', value: counts.phone_form_view, rate: counts.page_visit > 0 ? `${Math.round((counts.phone_form_view / counts.page_visit) * 100)}%` : '0%' },
        { label: 'Номер введён', value: counts.phone_entered, rate: counts.phone_form_view > 0 ? `${Math.round((counts.phone_entered / counts.phone_form_view) * 100)}%` : '0%' },
        { label: 'Регистрация', value: counts.registration, rate: counts.phone_entered > 0 ? `${Math.round((counts.registration / counts.phone_entered) * 100)}%` : '0%' },
        { label: 'Пейволл', value: counts.paywall_view, rate: counts.registration > 0 ? `${Math.round((counts.paywall_view / counts.registration) * 100)}%` : '0%' },
        { label: 'Подписка', value: counts.paywall_subscribe, rate: counts.paywall_view > 0 ? `${Math.round((counts.paywall_subscribe / counts.paywall_view) * 100)}%` : '0%' },
      ];

      setFunnel(funnelSteps);
    } catch (e) {
      console.error('Failed to fetch stats:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [period]);

  const periods = [
    { key: 'today' as const, label: 'Сегодня' },
    { key: 'week' as const, label: 'Неделя' },
    { key: 'month' as const, label: 'Месяц' },
    { key: 'all' as const, label: 'Всё время' },
  ];

  return (
    <div className="space-y-6">
      {/* Period Filter */}
      <div className="flex items-center gap-2 flex-wrap">
        {periods.map((p) => (
          <Button
            key={p.key}
            variant={period === p.key ? 'default' : 'outline'}
            size="sm"
            onClick={() => setPeriod(p.key)}
            className="text-xs"
          >
            {p.label}
          </Button>
        ))}
        <Button variant="ghost" size="sm" onClick={fetchStats} className="ml-auto">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </Button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat) => (
              <Card key={stat.label} className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Conversion Funnel */}
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Воронка конверсии</h3>
            </div>
            <div className="space-y-3">
              {funnel.map((step, i) => {
                const maxValue = funnel[0]?.value || 1;
                const barWidth = maxValue > 0 ? (step.value / maxValue) * 100 : 0;

                return (
                  <div key={step.label}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        {i > 0 && <ArrowRight className="w-3 h-3 text-muted-foreground" />}
                        <span className="text-sm text-foreground">{step.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">{step.value}</span>
                        {i > 0 && (
                          <Badge variant="secondary" className="text-[10px]">
                            {step.rate}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(barWidth, 2)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </>
      )}
    </div>
  );
};
