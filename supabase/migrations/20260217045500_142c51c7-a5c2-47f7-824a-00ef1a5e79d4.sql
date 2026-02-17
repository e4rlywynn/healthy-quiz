
-- Table for per-doctor, per-locale name & photo overrides
CREATE TABLE public.doctor_localizations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  doctor_id UUID NOT NULL REFERENCES public.doctors(id) ON DELETE CASCADE,
  locale TEXT NOT NULL,
  name_override TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(doctor_id, locale)
);

ALTER TABLE public.doctor_localizations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage doctor localizations"
  ON public.doctor_localizations FOR ALL
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Anyone can view doctor localizations"
  ON public.doctor_localizations FOR SELECT
  USING (true);

CREATE TRIGGER update_doctor_localizations_updated_at
  BEFORE UPDATE ON public.doctor_localizations
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Storage bucket for doctor photos
INSERT INTO storage.buckets (id, name, public) VALUES ('doctor-photos', 'doctor-photos', true);

CREATE POLICY "Admins can upload doctor photos"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'doctor-photos' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update doctor photos"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'doctor-photos' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete doctor photos"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'doctor-photos' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Anyone can view doctor photos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'doctor-photos');
