
-- Add A/B test for the Congelum product page
INSERT INTO public.ab_tests (page, is_active) VALUES ('congelum', true);

-- Add variants for the congelum test
INSERT INTO public.ab_test_variants (test_id, variant_key, variant_name, traffic_percent)
SELECT id, 'original', 'Оригинал', 25
FROM public.ab_tests WHERE page = 'congelum';

INSERT INTO public.ab_test_variants (test_id, variant_key, variant_name, traffic_percent)
SELECT id, 'scientific', 'Научный', 25
FROM public.ab_tests WHERE page = 'congelum';

INSERT INTO public.ab_test_variants (test_id, variant_key, variant_name, traffic_percent)
SELECT id, 'emotional', 'Эмоциональный', 25
FROM public.ab_tests WHERE page = 'congelum';

INSERT INTO public.ab_test_variants (test_id, variant_key, variant_name, traffic_percent)
SELECT id, 'premium', 'Премиум', 25
FROM public.ab_tests WHERE page = 'congelum';
