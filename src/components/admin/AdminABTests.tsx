import { useState, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { RefreshCw, BarChart3, Settings2, TrendingUp, ArrowRight, Percent, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

/* ── Miniature preview wireframes for each variant ── */
const VariantPreview = ({ page, variantKey }: { page: string; variantKey: string }) => {
  const previews: Record<string, Record<string, React.ReactNode>> = {
    landing: {
      original: (
        <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 rounded flex flex-col items-center justify-center gap-0.5 p-1">
          <div className="w-4 h-4 rounded-full bg-primary/30" />
          <div className="w-10 h-1 bg-foreground/20 rounded" />
          <div className="w-8 h-1 bg-foreground/10 rounded" />
          <div className="flex gap-0.5 mt-0.5">{[1,2,3,4].map(i=><div key={i} className="w-1 h-1 rounded-full bg-primary/40" />)}</div>
          <div className="w-8 h-2 bg-primary/40 rounded mt-0.5" />
        </div>
      ),
      minimalist: (
        <div className="w-full h-full bg-background rounded flex flex-col items-center justify-center gap-1 p-1 border border-border/50">
          <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center text-[6px]">🩺</div>
          <div className="w-10 h-1.5 bg-foreground/15 rounded" />
          <div className="w-7 h-1 bg-foreground/10 rounded" />
          <div className="w-8 h-2.5 bg-primary/30 rounded mt-1" />
        </div>
      ),
      video_focus: (
        <div className="w-full h-full bg-gradient-to-b from-background to-primary/5 rounded flex flex-col items-center justify-center gap-0.5 p-1">
          <div className="w-12 h-6 rounded bg-primary/15 border border-primary/20 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-primary/40 flex items-center justify-center"><div className="w-0 h-0 border-l-[3px] border-l-primary/60 border-y-[2px] border-y-transparent ml-0.5" /></div>
          </div>
          <div className="w-9 h-1 bg-foreground/15 rounded mt-0.5" />
          <div className="flex gap-1 mt-0.5">{[1,2,3].map(i=><div key={i} className="w-3 h-3 rounded bg-card border border-border/50" />)}</div>
        </div>
      ),
      social_proof: (
        <div className="w-full h-full bg-background rounded flex flex-col items-center gap-0.5 p-1 pt-1.5">
          <div className="w-8 h-1.5 bg-primary/15 rounded-full" />
          <div className="w-10 h-1 bg-foreground/15 rounded" />
          {[1,2,3].map(i=>(
            <div key={i} className="w-full flex items-center gap-0.5 px-0.5">
              <div className="w-2 h-2 rounded-full bg-primary/20 flex-shrink-0" />
              <div className="flex-1 h-1 bg-foreground/8 rounded" />
              <div className="w-2 h-1 bg-amber-400/30 rounded" />
            </div>
          ))}
        </div>
      ),
    },
    paywall: {
      original: (
        <div className="w-full h-full bg-gradient-to-b from-background to-primary/5 rounded flex flex-col items-center justify-center gap-0.5 p-1">
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-yellow-400/40 to-orange-500/40" />
          <div className="w-9 h-1 bg-foreground/15 rounded" />
          <div className="flex gap-0.5">{[1,2].map(i=><div key={i} className="w-5 h-3 rounded bg-card border border-border/50" />)}</div>
          <div className="w-8 h-2 bg-primary/40 rounded mt-0.5" />
        </div>
      ),
      aggressive: (
        <div className="w-full h-full bg-gradient-to-b from-red-950/20 to-background rounded flex flex-col items-center justify-center gap-0.5 p-1">
          <div className="w-full h-1.5 bg-gradient-to-r from-red-500/40 to-orange-500/40 rounded-t" />
          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-red-500/40 to-orange-500/40 mt-0.5" />
          <div className="w-8 h-1 bg-foreground/15 rounded" />
          <div className="w-9 h-2.5 bg-gradient-to-r from-red-500/40 to-orange-500/40 rounded mt-0.5" />
        </div>
      ),
      soft: (
        <div className="w-full h-full bg-gradient-to-b from-primary/3 to-background rounded flex flex-col items-center justify-center gap-1 p-1">
          <div className="w-5 h-5 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center text-[6px]">💗</div>
          <div className="w-9 h-1 bg-foreground/10 rounded" />
          {[1,2,3].map(i=><div key={i} className="w-full h-1.5 bg-card border border-border/30 rounded px-0.5 flex items-center gap-0.5"><div className="w-1 h-1 rounded-full bg-primary/30" /><div className="flex-1 h-0.5 bg-foreground/8 rounded" /></div>)}
          <div className="w-8 h-2 bg-primary/30 rounded mt-0.5" />
        </div>
      ),
      storytelling: (
        <div className="w-full h-full bg-background rounded flex flex-col items-center gap-0.5 p-1 pt-1.5">
          <div className="w-full bg-primary/5 rounded p-1 border border-primary/15">
            <div className="w-2 h-2 text-primary/30 text-[6px]">❝</div>
            <div className="w-8 h-0.5 bg-foreground/10 rounded mt-0.5" />
          </div>
          <div className="flex flex-col gap-0.5 items-start w-full pl-1 mt-0.5">
            {[1,2,3].map(i=>(
              <div key={i} className="flex items-center gap-0.5">
                <div className="w-1.5 h-1.5 rounded-full border border-primary/40 flex-shrink-0" />
                <div className="w-6 h-0.5 bg-foreground/10 rounded" />
              </div>
            ))}
          </div>
          <div className="w-8 h-2 bg-primary/30 rounded mt-auto" />
        </div>
      ),
    },
  };

  const preview = previews[page]?.[variantKey];
  if (!preview) return null;

  return (
    <div className="w-16 h-20 rounded-lg border border-border overflow-hidden flex-shrink-0 shadow-sm">
      {preview}
    </div>
  );
};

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

          {/* Variant Previews */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
              <Eye className="w-4 h-4" /> Превью вариантов
            </p>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {test.variants.map((v) => (
                <div key={v.id} className="flex flex-col items-center gap-1.5 min-w-[72px]">
                  <VariantPreview page={test.page} variantKey={v.variant_key} />
                  <span className="text-[10px] text-muted-foreground text-center leading-tight max-w-[72px] truncate">{v.variant_name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Traffic Split */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
              <Percent className="w-4 h-4" /> Распределение трафика
            </p>
            {test.variants.map((v) => (
              <div key={v.id} className="flex items-center gap-3">
                <VariantPreview page={test.page} variantKey={v.variant_key} />
                <span className="text-sm text-foreground w-32 truncate">{v.variant_name}</span>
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
