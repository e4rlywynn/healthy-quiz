import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';
import { RefreshCw, BarChart3, Settings2, TrendingUp, ArrowRight, Percent, Eye, X, Maximize2, Users, UserPlus, Phone, Crown, CreditCard, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

/* Lazy-load actual page components for fullscreen preview */
const LandingPage = lazy(() => import('@/components/landing/LandingPage'));
const LandingMinimalist = lazy(() => import('@/components/landing/LandingMinimalist'));
const LandingSocialProof = lazy(() => import('@/components/landing/LandingSocialProof'));
const LandingStorytelling = lazy(() => import('@/components/landing/LandingStorytelling'));
const LandingUrgency = lazy(() => import('@/components/landing/LandingUrgency'));
const LandingBenefitList = lazy(() => import('@/components/landing/LandingBenefitList'));
const LandingBeforeAfter = lazy(() => import('@/components/landing/LandingBeforeAfter'));
const LandingQuizTeaser = lazy(() => import('@/components/landing/LandingQuizTeaser'));
const LandingTrustSignals = lazy(() => import('@/components/landing/LandingTrustSignals'));
const LandingFearAppeal = lazy(() => import('@/components/landing/LandingFearAppeal'));
const LandingComparison = lazy(() => import('@/components/landing/LandingComparison'));

const PaywallOriginal = lazy(() => import('@/pages/Paywall'));
const PaywallAggressive = lazy(() => import('@/components/paywall/PaywallAggressive'));
const PaywallSoft = lazy(() => import('@/components/paywall/PaywallSoft'));
const PaywallStorytelling = lazy(() => import('@/components/paywall/PaywallStorytelling'));
const PaywallCountdown = lazy(() => import('@/components/paywall/PaywallCountdown'));
const PaywallSocialProof = lazy(() => import('@/components/paywall/PaywallSocialProof'));
const PaywallMinimalist = lazy(() => import('@/components/paywall/PaywallMinimalist'));
const PaywallGuarantee = lazy(() => import('@/components/paywall/PaywallGuarantee'));
const PaywallComparison = lazy(() => import('@/components/paywall/PaywallComparison'));
const PaywallTrial = lazy(() => import('@/components/paywall/PaywallTrial'));
const PaywallPremium = lazy(() => import('@/components/paywall/PaywallPremium'));

const CongelumOriginal = lazy(() => import('@/components/onboarding/steps/StepProductRecommendation'));
const CongelumScientific = lazy(() => import('@/components/onboarding/steps/CongelumScientific'));
const CongelumEmotional = lazy(() => import('@/components/onboarding/steps/CongelumEmotional'));
const CongelumPremium = lazy(() => import('@/components/onboarding/steps/CongelumPremium'));
const CongelumBeforeAfter = lazy(() => import('@/components/onboarding/steps/CongelumBeforeAfter'));
const CongelumDoctorEndorsed = lazy(() => import('@/components/onboarding/steps/CongelumDoctorEndorsed'));
const CongelumIngredients = lazy(() => import('@/components/onboarding/steps/CongelumIngredients'));
const CongelumBundle = lazy(() => import('@/components/onboarding/steps/CongelumBundle'));
const CongelumTestimonialWall = lazy(() => import('@/components/onboarding/steps/CongelumTestimonialWall'));
const CongelumClinical = lazy(() => import('@/components/onboarding/steps/CongelumClinical'));
const CongelumMinimalist = lazy(() => import('@/components/onboarding/steps/CongelumMinimalist'));

const variantComponents: Record<string, Record<string, React.LazyExoticComponent<React.ComponentType>>> = {
  landing: {
    original: LandingPage, minimalist: LandingMinimalist, social_proof: LandingSocialProof,
    storytelling: LandingStorytelling, urgency: LandingUrgency, benefit_list: LandingBenefitList,
    before_after: LandingBeforeAfter, quiz_teaser: LandingQuizTeaser, trust_signals: LandingTrustSignals,
    fear_appeal: LandingFearAppeal, comparison: LandingComparison,
  },
  paywall: {
    original: PaywallOriginal, aggressive: PaywallAggressive, soft: PaywallSoft,
    storytelling: PaywallStorytelling, countdown: PaywallCountdown, social_proof: PaywallSocialProof,
    minimalist: PaywallMinimalist, guarantee: PaywallGuarantee, comparison: PaywallComparison,
    trial: PaywallTrial, premium: PaywallPremium,
  },
  congelum: {
    original: CongelumOriginal, scientific: CongelumScientific, emotional: CongelumEmotional,
    premium: CongelumPremium, before_after: CongelumBeforeAfter, doctor_endorsed: CongelumDoctorEndorsed,
    ingredients: CongelumIngredients, bundle: CongelumBundle, testimonial_wall: CongelumTestimonialWall,
    clinical: CongelumClinical, minimalist: CongelumMinimalist,
  },
};

/* ── Fullscreen preview modal ── */
const VariantFullPreview = ({
  page, variantKey, variantName, open, onClose,
}: { page: string; variantKey: string; variantName: string; open: boolean; onClose: () => void; }) => {
  const Component = variantComponents[page]?.[variantKey];
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-full w-full h-[95vh] p-0 overflow-hidden flex flex-col gap-0 [&>button]:hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-muted/80 border-b border-border flex-shrink-0">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">{page === 'landing' ? 'Лендинг' : page === 'paywall' ? 'Пейволл' : 'Congelum'}</Badge>
            <span className="text-sm font-medium text-foreground">{variantName}</span>
            <Badge variant="secondary" className="text-[10px]">{variantKey}</Badge>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8"><X className="w-4 h-4" /></Button>
        </div>
        <div className="flex-1 overflow-auto bg-muted/30 flex justify-center p-4">
          <div className="w-[390px] bg-background rounded-2xl border border-border shadow-2xl overflow-hidden overflow-y-auto relative" style={{ maxHeight: 'calc(95vh - 56px)' }}>
            {Component ? (
              <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary" /></div>}>
                <div className="pointer-events-none"><Component /></div>
              </Suspense>
            ) : (
              <div className="flex items-center justify-center h-64 text-muted-foreground text-sm">Компонент не найден</div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

/* ── Simple dot preview for any variant ── */
const VariantPreview = ({ page, variantKey }: { page: string; variantKey: string }) => {
  // Generate a simple unique wireframe based on key hash
  const hash = variantKey.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const hue = (hash * 37) % 360;

  return (
    <div className="w-16 h-20 rounded-lg border border-border overflow-hidden flex-shrink-0 shadow-sm">
      <div className="w-full h-full bg-background rounded flex flex-col items-center justify-center gap-0.5 p-1">
        <div className="w-4 h-4 rounded-full" style={{ background: `hsl(${hue}, 40%, 80%)` }} />
        <div className="w-10 h-1 bg-foreground/15 rounded" />
        <div className="w-8 h-1 bg-foreground/10 rounded" />
        <div className="w-8 h-2 rounded" style={{ background: `hsl(${hue}, 50%, 70%)` }} />
      </div>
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

interface FunnelItem {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  rate: string;
}

export const AdminABTests = () => {
  const [previewOpen, setPreviewOpen] = useState<{ page: string; key: string; name: string } | null>(null);
  const [tests, setTests] = useState<TestData[]>([]);
  const [stats, setStats] = useState<Record<string, VariantStats[]>>({});
  const [funnel, setFunnel] = useState<FunnelItem[]>([]);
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

      const ep: Record<string, Record<string, number>> = {};
      for (const t of result) {
        ep[t.id] = {};
        for (const v of t.variants) {
          ep[t.id][v.id] = v.traffic_percent;
        }
      }
      setEditPercents(ep);
      await fetchStats(result);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = async (testsData: TestData[]) => {
    // Fetch general funnel — all in parallel
    const eventTypes = ['page_visit', 'registration', 'phone_entered', 'paywall_view', 'paywall_subscribe', 'paywall_dismiss'] as const;
    const funnelResults = await Promise.all(
      eventTypes.map(type =>
        (supabase.from('analytics_events') as any)
          .select('id', { count: 'exact', head: true })
          .eq('event_type', type)
          .then((r: any) => ({ type, count: r.count ?? 0 }))
      )
    );
    const counts: Record<string, number> = {};
    funnelResults.forEach(r => { counts[r.type] = r.count; });
    const pv = counts.page_visit || 1;
    setFunnel([
      { label: 'Посетители', value: counts.page_visit, icon: Users, color: 'text-blue-600', rate: '100%' },
      { label: 'Регистрации', value: counts.registration, icon: UserPlus, color: 'text-green-600', rate: `${Math.round((counts.registration / pv) * 100)}%` },
      { label: 'Номер введён', value: counts.phone_entered, icon: Phone, color: 'text-orange-600', rate: `${Math.round((counts.phone_entered / pv) * 100)}%` },
      { label: 'Пейволл', value: counts.paywall_view, icon: Crown, color: 'text-yellow-600', rate: `${Math.round((counts.paywall_view / pv) * 100)}%` },
      { label: 'Подписки', value: counts.paywall_subscribe, icon: CreditCard, color: 'text-emerald-600', rate: `${Math.round((counts.paywall_subscribe / pv) * 100)}%` },
      { label: 'Отказы', value: counts.paywall_dismiss, icon: XCircle, color: 'text-red-600', rate: `${Math.round((counts.paywall_dismiss / pv) * 100)}%` },
    ]);

    // Fetch per-variant stats — all in parallel
    const allRequests: Array<{ testId: string; variantKey: string; field: 'impressions' | 'conversions'; promise: Promise<number> }> = [];
    for (const t of testsData) {
      const conversionEvent = t.page === 'paywall' ? 'paywall_subscribe' : t.page === 'congelum' ? 'phone_entered' : 'registration';
      for (const v of t.variants) {
        allRequests.push({
          testId: t.id, variantKey: v.variant_key, field: 'impressions',
          promise: (supabase.from('analytics_events') as any)
            .select('id', { count: 'exact', head: true })
            .eq('event_type', 'page_visit')
            .contains('metadata', { ab_variant: v.variant_key, page: t.page })
            .then((r: any) => r.count ?? 0),
        });
        allRequests.push({
          testId: t.id, variantKey: v.variant_key, field: 'conversions',
          promise: (supabase.from('analytics_events') as any)
            .select('id', { count: 'exact', head: true })
            .eq('event_type', conversionEvent)
            .contains('metadata', { ab_variant: v.variant_key })
            .then((r: any) => r.count ?? 0),
        });
      }
    }
    const results = await Promise.all(allRequests.map(r => r.promise));
    const newStats: Record<string, VariantStats[]> = {};
    const tempMap: Record<string, Record<string, { impressions: number; conversions: number }>> = {};
    allRequests.forEach((req, i) => {
      if (!tempMap[req.testId]) tempMap[req.testId] = {};
      if (!tempMap[req.testId][req.variantKey]) tempMap[req.testId][req.variantKey] = { impressions: 0, conversions: 0 };
      tempMap[req.testId][req.variantKey][req.field] = results[i];
    });
    for (const [testId, variants] of Object.entries(tempMap)) {
      newStats[testId] = Object.entries(variants).map(([key, data]) => {
        const rate = data.impressions > 0 ? `${((data.conversions / data.impressions) * 100).toFixed(1)}%` : '0%';
        return { variant_key: key, impressions: data.impressions, conversions: data.conversions, rate };
      });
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
        await (supabase.from('ab_test_variants') as any).update({ traffic_percent: percent }).eq('id', variantId);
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

  const pageLabel = (page: string) => {
    if (page === 'landing') return '🏠 Лендинг';
    if (page === 'paywall') return '💎 Пейволл';
    if (page === 'congelum') return '💊 Congelum';
    return page;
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
          <Settings2 className="w-5 h-5" /> Сплит-тесты & Аналитика
        </h2>
        <Button variant="ghost" size="sm" onClick={fetchTests}><RefreshCw className="w-4 h-4" /></Button>
      </div>

      {/* General Funnel Summary */}
      {funnel.length > 0 && (
        <Card className="p-4">
          <p className="text-sm font-medium text-muted-foreground flex items-center gap-1 mb-3">
            <BarChart3 className="w-4 h-4" /> Общая воронка
          </p>
          <div className="grid grid-cols-3 gap-2">
            {funnel.map((f) => (
              <div key={f.label} className="flex items-center gap-2 rounded-lg bg-muted/40 px-3 py-2">
                <f.icon className={`w-4 h-4 ${f.color} flex-shrink-0`} />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-foreground leading-none">{f.value}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{f.label} · {f.rate}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tests.map((test) => (
        <Card key={test.id} className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground text-lg">{pageLabel(test.page)}</h3>
            <Badge variant={test.is_active ? 'default' : 'secondary'}>{test.is_active ? 'Активен' : 'Неактивен'}</Badge>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
              <Eye className="w-4 h-4" /> Превью вариантов <span className="text-[10px] text-muted-foreground/60 ml-1">— нажмите для полного просмотра</span>
            </p>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {test.variants.map((v) => (
                <button key={v.id} className="flex flex-col items-center gap-1.5 min-w-[72px] group cursor-pointer" onClick={() => setPreviewOpen({ page: test.page, key: v.variant_key, name: v.variant_name })}>
                  <div className="relative">
                    <VariantPreview page={test.page} variantKey={v.variant_key} />
                    <div className="absolute inset-0 rounded-lg bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <Maximize2 className="w-4 h-4 text-white drop-shadow" />
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground text-center leading-tight max-w-[72px] truncate group-hover:text-foreground transition-colors">{v.variant_name}</span>
                </button>
              ))}
            </div>
          </div>

          {(() => {
            const sorted = [...(stats[test.id] || [])].sort((a, b) => {
              const rA = parseFloat(a.rate) || 0;
              const rB = parseFloat(b.rate) || 0;
              return rB - rA;
            });
            const rankMap = new Map<string, number>();
            sorted.forEach((s, i) => rankMap.set(s.variant_key, i));
            const getRankBg = (key: string) => {
              const r = rankMap.get(key) ?? 99;
              if (r === 0) return 'border-l-4 border-l-green-500 bg-green-500/5';
              if (r === 1) return 'border-l-4 border-l-lime-500 bg-lime-500/5';
              if (r === 2) return 'border-l-4 border-l-yellow-500 bg-yellow-500/5';
              if (r === 3) return 'border-l-4 border-l-orange-500 bg-orange-500/5';
              return 'border-l-4 border-l-red-500 bg-red-500/5';
            };
            const getRankBadge = (key: string) => {
              const r = rankMap.get(key) ?? 99;
              if (r === 0) return 'bg-green-500 text-white';
              if (r === 1) return 'bg-lime-500 text-white';
              if (r === 2) return 'bg-yellow-500 text-black';
              if (r === 3) return 'bg-orange-500 text-white';
              return 'bg-red-500 text-white';
            };
            const maxImp = Math.max(...(stats[test.id]?.map(s => s.impressions) || [1]));

            return (
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                  <Percent className="w-4 h-4" /> Трафик & конверсии
                </p>
                {test.variants.map((v) => {
                  const vs = stats[test.id]?.find(s => s.variant_key === v.variant_key);
                  const hasStats = vs && vs.impressions > 0;
                  return (
                    <div key={v.id} className={`rounded-xl px-3 py-2.5 space-y-2 transition-all ${hasStats ? getRankBg(v.variant_key) : 'border-l-4 border-l-muted bg-muted/30'}`}>
                      {/* Row 1: Name + CR badge */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground truncate max-w-[140px]">{v.variant_name}</span>
                        {vs && (
                          <Badge className={`text-[10px] border-0 px-2 ${hasStats ? getRankBadge(v.variant_key) : 'bg-muted text-muted-foreground'}`}>
                            <TrendingUp className="w-3 h-3 mr-0.5" />{vs.rate}
                          </Badge>
                        )}
                      </div>
                      {/* Row 2: Traffic input + stats */}
                      <div className="flex items-center gap-2">
                        <Input
                          type="number" min={0} max={100}
                          value={editPercents[test.id]?.[v.id] ?? v.traffic_percent}
                          onChange={(e) => setEditPercents(prev => ({ ...prev, [test.id]: { ...prev[test.id], [v.id]: parseInt(e.target.value) || 0 } }))}
                          className="w-16 h-7 text-xs text-center flex-shrink-0"
                        />
                        <span className="text-[10px] text-muted-foreground flex-shrink-0">%</span>
                        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary/60 rounded-full transition-all" style={{ width: `${editPercents[test.id]?.[v.id] ?? v.traffic_percent}%` }} />
                        </div>
                        {vs && (
                          <div className="flex items-center gap-1.5 flex-shrink-0 text-[10px] text-muted-foreground">
                            <span>{vs.impressions}<Eye className="w-3 h-3 inline ml-0.5" /></span>
                            <ArrowRight className="w-2.5 h-2.5" />
                            <span className="text-foreground font-medium">{vs.conversions}</span>
                          </div>
                        )}
                      </div>
                      {/* Impressions bar */}
                      {vs && vs.impressions > 0 && (
                        <div className="h-1 bg-muted/60 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-primary to-primary/40 rounded-full transition-all" style={{ width: `${(vs.impressions / maxImp) * 100}%` }} />
                        </div>
                      )}
                    </div>
                  );
                })}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-muted-foreground">Σ {Object.values(editPercents[test.id] || {}).reduce((s, v) => s + v, 0)}%</span>
                  <Button size="sm" onClick={() => savePercents(test.id)} disabled={saving}>Сохранить</Button>
                </div>
              </div>
            );
          })()}
        </Card>
      ))
      }
      {previewOpen && (
        <VariantFullPreview page={previewOpen.page} variantKey={previewOpen.key} variantName={previewOpen.name} open={true} onClose={() => setPreviewOpen(null)} />
      )}
    </div >
  );
};
