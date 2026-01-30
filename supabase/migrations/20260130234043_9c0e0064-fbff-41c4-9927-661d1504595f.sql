-- Create table for storing onboarding quiz data
CREATE TABLE public.onboarding_data (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE,
    name TEXT,
    age INTEGER,
    height_cm INTEGER,
    weight_kg NUMERIC(5,1),
    symptoms JSONB DEFAULT '[]'::jsonb,
    goals JSONB DEFAULT '[]'::jsonb,
    timeline TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.onboarding_data ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own onboarding data"
ON public.onboarding_data
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own onboarding data"
ON public.onboarding_data
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own onboarding data"
ON public.onboarding_data
FOR UPDATE
USING (auth.uid() = user_id);

-- Create trigger for updating timestamps
CREATE TRIGGER update_onboarding_data_updated_at
BEFORE UPDATE ON public.onboarding_data
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();