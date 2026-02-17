
-- A/B tests configuration
CREATE TABLE public.ab_tests (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  page text NOT NULL, -- 'landing' or 'paywall'
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  UNIQUE(page)
);

-- Variants for each test
CREATE TABLE public.ab_test_variants (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  test_id uuid NOT NULL REFERENCES public.ab_tests(id) ON DELETE CASCADE,
  variant_key text NOT NULL, -- 'original', 'minimalist', 'video', 'social'
  variant_name text NOT NULL,
  traffic_percent integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  UNIQUE(test_id, variant_key)
);

-- Enable RLS
ALTER TABLE public.ab_tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ab_test_variants ENABLE ROW LEVEL SECURITY;

-- Anyone can read tests (needed for variant selection)
CREATE POLICY "Anyone can view active tests" ON public.ab_tests FOR SELECT USING (true);
CREATE POLICY "Anyone can view active variants" ON public.ab_test_variants FOR SELECT USING (true);

-- Admins can manage
CREATE POLICY "Admins can manage tests" ON public.ab_tests FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can manage variants" ON public.ab_test_variants FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- Trigger for updated_at
CREATE TRIGGER update_ab_tests_updated_at BEFORE UPDATE ON public.ab_tests FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed default data
INSERT INTO public.ab_tests (page) VALUES ('landing'), ('paywall');

INSERT INTO public.ab_test_variants (test_id, variant_key, variant_name, traffic_percent)
SELECT t.id, v.variant_key, v.variant_name, v.traffic_percent
FROM public.ab_tests t
CROSS JOIN (VALUES
  ('landing', 'original', 'Оригинал', 80),
  ('landing', 'minimalist', 'Минималист', 7),
  ('landing', 'video_focus', 'Видео-фокус', 7),
  ('landing', 'social_proof', 'Соц. доказательства', 6)
) AS v(page, variant_key, variant_name, traffic_percent)
WHERE t.page = v.page;

INSERT INTO public.ab_test_variants (test_id, variant_key, variant_name, traffic_percent)
SELECT t.id, v.variant_key, v.variant_name, v.traffic_percent
FROM public.ab_tests t
CROSS JOIN (VALUES
  ('paywall', 'original', 'Оригинал', 80),
  ('paywall', 'aggressive', 'Агрессивный', 7),
  ('paywall', 'soft', 'Мягкий', 7),
  ('paywall', 'storytelling', 'Сторителлинг', 6)
) AS v(page, variant_key, variant_name, traffic_percent)
WHERE t.page = v.page;
