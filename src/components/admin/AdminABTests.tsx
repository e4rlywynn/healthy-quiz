import { useState, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { RefreshCw, BarChart3, Settings2, TrendingUp, ArrowRight, Percent } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Variant {
  id: string;
  variant_key: string;
  variant_name: string;
  traffic_percent: number;
  is_active: boolean;
}

interface TestData {
  id: string;
  page: string;
  is_active: boolean;
  variants: Variant[];
}

interface VariantStats {
  variant_key: string;
  impressions: number;
  conversions: number;
  rate: string;
}

export const AdminABTests = () => {
  const [tests, setTests] = useState<TestData[]>([]);
  const [stats, setStats] = useState<Record<string, VariantStats[]>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editPercents, setEditPercents] = useState<Record<string, Record<string, number>>>({});
  const { toast } = useToast();

  const fetchTests = useCallback(async () => {
    setLoading(true);
    try {
      const { data: testsData } = await (supabase.from('ab_tests') as any).select('*');
      if (!testsData) return;

      const result: TestData[] = [];
      for (const t of testsData) {
        const { data: variants } = await (supabase.from('ab_test_variants') as any)
          .select('*')
          .eq('test_id', t.id)
          .order('traffic_percent', { ascending: false });
        result.push({ ...t, variants: variants || [] });
      }
      setTests(result);

      // Init edit percents
      const ep: Record<string, Record<string, number>> = {};
      for (const t of result) {
        ep[t.id] = {};
        for (const v of t.variants) {
          ep[t.id][v.id] = v.traffic_percent;
        }
      }
      setEditPercents(ep);

      // Fetch stats for each test
      await fetchStats(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = async (testsData: TestData[]) => {
    const newStats: Record<string, VariantStats[]> = {};

    for (const t of testsData) {
      const variantStats: VariantStats[] = [];
      const conversionEvent = t.page === 'paywall' ? 'paywall_subscribe' : 'registration';

      for (const v of t.variants) {
        // Count impressions (page_visit with matching variant)
        const { count: impressions } = await (supabase.from('analytics_events') as any)
          .select('id', { count: 'exact', head: true })
          .eq('event_type', 'page_visit')
          .contains('metadata', { ab_variant: v.variant_key, page: t.page });

        // Count conversions
        const { count: conversions } = await (supabase.from('analytics_events') as any)
          .select('id', { count: 'exact', head: true })
          .eq('event_type', conversionEvent)
          .contains('metadata', { ab_variant: v.variant_key });

        const imp = impressions ?? 0;
        const conv = conversions ?? 0;
        const rate = imp > 0 ? `${((conv / imp) * 100).toFixed(1)}%` : '0%';

        variantStats.push({
          variant_key: v.variant_key,
          impressions: imp,
          conversions: conv,
          rate,
        });
      }
      newStats[t.id] = variantStats;
    }
    setStats(newStats);
  };

  useEffect(() => { fetchTests(); }, [fetchTests]);

  const savePercents = async (testId: string) => {
    const percents = editPercents[testId];
    if (!percents) return;

    const total = Object.values(percents).reduce((s, v) => s + v, 0);
    if (total !== 100) {
      toast({ title: 'Ошибка', description: `Сумма процентов должна быть 100% (сейчас ${total}%)`, variant: 'destructive' });
      return;
    }

    setSaving(true);
    try {
      for (const [variantId, percent] of Object.entries(percents)) {
        await (supabase.from('ab_test_variants') as any)
          .update({ traffic_percent: percent })
          .eq('id', variantId);
      }
      toast({ title: 'Сохранено', description: 'Распределение трафика обновлено' });
      fetchTests();
    } catch (e) {
      console.error(e);
      toast({ title: 'Ошибка', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const pageLabel = (page: string) => page === 'landing' ? '🏠 Лендинг' : '💎 Пейволл';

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
          <Settings2 className="w-5 h-5" /> Сплит-тесты
        </h2>
        <Button variant="ghost" size="sm" onClick={fetchTests}>
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      {tests.map((test) => (
        <Card key={test.id} className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground text-lg">{pageLabel(test.page)}</h3>
            <Badge variant={test.is_active ? 'default' : 'secondary'}>
              {test.is_active ? 'Активен' : 'Неактивен'}
            </Badge>
          </div>

          {/* Traffic Split */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
              <Percent className="w-4 h-4" /> Распределение трафика
            </p>
            {test.variants.map((v) => (
              <div key={v.id} className="flex items-center gap-3">
                <span className="text-sm text-foreground w-40 truncate">{v.variant_name}</span>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={editPercents[test.id]?.[v.id] ?? v.traffic_percent}
                  onChange={(e) => setEditPercents(prev => ({
                    ...prev,
                    [test.id]: { ...prev[test.id], [v.id]: parseInt(e.target.value) || 0 }
                  }))}
                  className="w-20 h-8 text-sm text-center"
                />
                <span className="text-xs text-muted-foreground">%</span>
                {/* Visual bar */}
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${editPercents[test.id]?.[v.id] ?? v.traffic_percent}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                Сумма: {Object.values(editPercents[test.id] || {}).reduce((s, v) => s + v, 0)}%
              </span>
              <Button size="sm" onClick={() => savePercents(test.id)} disabled={saving}>
                Сохранить
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-3 pt-2 border-t border-border">
            <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
              <BarChart3 className="w-4 h-4" /> Статистика конверсий
            </p>
            {stats[test.id]?.map((vs, i) => {
              const maxImp = Math.max(...(stats[test.id]?.map(s => s.impressions) || [1]));
              return (
                <div key={vs.variant_key} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{test.variants.find(v => v.variant_key === vs.variant_key)?.variant_name || vs.variant_key}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-muted-foreground">{vs.impressions} показов</span>
                      <ArrowRight className="w-3 h-3 text-muted-foreground" />
                      <span className="text-foreground font-medium">{vs.conversions} конверсий</span>
                      <Badge variant="secondary" className="text-[10px]">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {vs.rate}
                      </Badge>
                    </div>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full transition-all"
                      style={{ width: `${maxImp > 0 ? (vs.impressions / maxImp) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      ))}
    </div>
  );
};
