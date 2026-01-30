-- Add email and phone to onboarding_data
ALTER TABLE public.onboarding_data 
ADD COLUMN email TEXT,
ADD COLUMN phone TEXT,
ADD COLUMN gender TEXT,
ADD COLUMN activity_level TEXT,
ADD COLUMN sleep_quality TEXT,
ADD COLUMN water_intake TEXT,
ADD COLUMN medical_conditions JSONB DEFAULT '[]'::jsonb,
ADD COLUMN current_medications TEXT,
ADD COLUMN allergies JSONB DEFAULT '[]'::jsonb,
ADD COLUMN diet_preferences JSONB DEFAULT '[]'::jsonb,
ADD COLUMN target_weight NUMERIC(5,1),
ADD COLUMN motivation TEXT;