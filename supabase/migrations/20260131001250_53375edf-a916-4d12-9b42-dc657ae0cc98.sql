-- Add new onboarding fields
ALTER TABLE public.onboarding_data 
ADD COLUMN IF NOT EXISTS age_range TEXT,
ADD COLUMN IF NOT EXISTS body_type TEXT,
ADD COLUMN IF NOT EXISTS problem_areas JSONB DEFAULT '[]'::jsonb,
ADD COLUMN IF NOT EXISTS workout_preference TEXT,
ADD COLUMN IF NOT EXISTS lifestyle TEXT,
ADD COLUMN IF NOT EXISTS meal_habits TEXT,
ADD COLUMN IF NOT EXISTS energy_level TEXT,
ADD COLUMN IF NOT EXISTS stress_level TEXT,
ADD COLUMN IF NOT EXISTS obstacles JSONB DEFAULT '[]'::jsonb;