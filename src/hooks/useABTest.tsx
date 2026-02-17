import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { trackEvent } from '@/lib/analytics';

interface ABVariant {
  variant_key: string;
  variant_name: string;
  traffic_percent: number;
  is_active: boolean;
}

export const useABTest = (page: 'landing' | 'paywall' | 'congelum') => {
  const [variant, setVariant] = useState<string>('original');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storageKey = `ab_variant_${page}`;
    const cached = sessionStorage.getItem(storageKey);
    if (cached) {
      setVariant(cached);
      setLoading(false);
      return;
    }

    const pickVariant = async () => {
      try {
        const { data: tests } = await (supabase.from('ab_tests') as any)
          .select('id')
          .eq('page', page)
          .eq('is_active', true)
          .maybeSingle();

        if (!tests?.id) { setLoading(false); return; }

        const { data: variants } = await (supabase.from('ab_test_variants') as any)
          .select('variant_key, variant_name, traffic_percent, is_active')
          .eq('test_id', tests.id)
          .eq('is_active', true);

        if (!variants?.length) { setLoading(false); return; }

        // Weighted random selection
        const totalWeight = variants.reduce((s: number, v: ABVariant) => s + v.traffic_percent, 0);
        const rand = Math.random() * totalWeight;
        let cumulative = 0;
        let selected = 'original';

        for (const v of variants as ABVariant[]) {
          cumulative += v.traffic_percent;
          if (rand <= cumulative) {
            selected = v.variant_key;
            break;
          }
        }

        setVariant(selected);
        sessionStorage.setItem(storageKey, selected);

        // Track impression
        trackEvent('page_visit', {
          page,
          ab_variant: selected,
          ab_test_id: tests.id,
        });
      } catch (e) {
        console.warn('AB test error:', e);
      } finally {
        setLoading(false);
      }
    };

    pickVariant();
  }, [page]);

  return { variant, loading };
};
