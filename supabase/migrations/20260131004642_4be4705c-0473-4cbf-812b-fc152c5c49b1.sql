-- Add new joint health fields to onboarding_data table
ALTER TABLE public.onboarding_data 
ADD COLUMN IF NOT EXISTS joint_goal text,
ADD COLUMN IF NOT EXISTS movement_limitation text,
ADD COLUMN IF NOT EXISTS pain_time text,
ADD COLUMN IF NOT EXISTS desired_result text;