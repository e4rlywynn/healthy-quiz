-- Create enum for user roles
CREATE TYPE public.app_role AS ENUM ('admin', 'member');

-- Create user roles table
CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL DEFAULT 'member',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Create profiles table
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    display_name TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Medications table (admin-managed)
CREATE TABLE public.medications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    dosage_form TEXT,
    icon TEXT DEFAULT '💊',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.medications ENABLE ROW LEVEL SECURITY;

-- User medications (prescriptions)
CREATE TABLE public.user_medications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    medication_id UUID REFERENCES public.medications(id) ON DELETE CASCADE NOT NULL,
    dosage TEXT NOT NULL,
    frequency TEXT NOT NULL,
    times_per_day INTEGER DEFAULT 1,
    schedule JSONB,
    start_date DATE NOT NULL DEFAULT CURRENT_DATE,
    end_date DATE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.user_medications ENABLE ROW LEVEL SECURITY;

-- Medication logs
CREATE TABLE public.medication_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_medication_id UUID REFERENCES public.user_medications(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    taken_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    status TEXT DEFAULT 'taken',
    notes TEXT
);

ALTER TABLE public.medication_logs ENABLE ROW LEVEL SECURITY;

-- Doctor specializations (admin-managed)
CREATE TABLE public.specializations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    icon TEXT DEFAULT '🩺',
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.specializations ENABLE ROW LEVEL SECURITY;

-- Doctors table (admin-managed)
CREATE TABLE public.doctors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    specialization_id UUID REFERENCES public.specializations(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    experience_years INTEGER,
    rating DECIMAL(2,1) DEFAULT 5.0,
    reviews_count INTEGER DEFAULT 0,
    price INTEGER DEFAULT 1500,
    bio TEXT,
    avatar_url TEXT,
    is_online BOOLEAN DEFAULT false,
    next_available_slot TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;

-- Appointments
CREATE TABLE public.appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    doctor_id UUID REFERENCES public.doctors(id) ON DELETE CASCADE NOT NULL,
    scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
    type TEXT DEFAULT 'video',
    status TEXT DEFAULT 'scheduled',
    notes TEXT,
    summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- Activity goals
CREATE TABLE public.activity_goals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    daily_steps INTEGER DEFAULT 10000,
    daily_calories INTEGER DEFAULT 500,
    daily_active_minutes INTEGER DEFAULT 30,
    daily_water_ml INTEGER DEFAULT 2000,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.activity_goals ENABLE ROW LEVEL SECURITY;

-- Activity logs
CREATE TABLE public.activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    steps INTEGER DEFAULT 0,
    calories INTEGER DEFAULT 0,
    active_minutes INTEGER DEFAULT 0,
    water_ml INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE(user_id, date)
);

ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- Wellbeing entries
CREATE TABLE public.wellbeing_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    mood INTEGER CHECK (mood >= 1 AND mood <= 5),
    energy INTEGER CHECK (energy >= 1 AND energy <= 5),
    stress INTEGER CHECK (stress >= 1 AND stress <= 5),
    sleep_hours DECIMAL(3,1),
    notes TEXT,
    symptoms JSONB DEFAULT '[]',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE(user_id, date)
);

ALTER TABLE public.wellbeing_entries ENABLE ROW LEVEL SECURITY;

-- Exercise categories (admin-managed)
CREATE TABLE public.exercise_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    icon TEXT DEFAULT '🏃',
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.exercise_categories ENABLE ROW LEVEL SECURITY;

-- Exercises (admin-managed)
CREATE TABLE public.exercises (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES public.exercise_categories(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    duration_minutes INTEGER DEFAULT 10,
    calories INTEGER DEFAULT 50,
    difficulty TEXT DEFAULT 'easy',
    video_url TEXT,
    instructions JSONB DEFAULT '[]',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;

-- User exercise logs
CREATE TABLE public.exercise_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    exercise_id UUID REFERENCES public.exercises(id) ON DELETE CASCADE NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    duration_minutes INTEGER,
    calories_burned INTEGER
);

ALTER TABLE public.exercise_logs ENABLE ROW LEVEL SECURITY;

-- Community groups (admin-managed)
CREATE TABLE public.community_groups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    icon TEXT DEFAULT '👥',
    members_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.community_groups ENABLE ROW LEVEL SECURITY;

-- Group memberships
CREATE TABLE public.group_memberships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    group_id UUID REFERENCES public.community_groups(id) ON DELETE CASCADE NOT NULL,
    joined_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE(user_id, group_id)
);

ALTER TABLE public.group_memberships ENABLE ROW LEVEL SECURITY;

-- Community posts
CREATE TABLE public.community_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    group_id UUID REFERENCES public.community_groups(id) ON DELETE SET NULL,
    content TEXT NOT NULL,
    likes_count INTEGER DEFAULT 0,
    comments_count INTEGER DEFAULT 0,
    is_approved BOOLEAN DEFAULT true,
    is_hidden BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.community_posts ENABLE ROW LEVEL SECURITY;

-- Post likes
CREATE TABLE public.post_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    post_id UUID REFERENCES public.community_posts(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE(user_id, post_id)
);

ALTER TABLE public.post_likes ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- User roles policies
CREATE POLICY "Users can view their own roles" ON public.user_roles
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all roles" ON public.user_roles
FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage roles" ON public.user_roles
FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Profiles policies
CREATE POLICY "Users can view all profiles" ON public.profiles
FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON public.profiles
FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile" ON public.profiles
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Medications policies (public read, admin write)
CREATE POLICY "Anyone can view medications" ON public.medications
FOR SELECT USING (true);

CREATE POLICY "Admins can manage medications" ON public.medications
FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- User medications policies
CREATE POLICY "Users can view own medications" ON public.user_medications
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own medications" ON public.user_medications
FOR ALL USING (auth.uid() = user_id);

-- Medication logs policies
CREATE POLICY "Users can view own medication logs" ON public.medication_logs
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own medication logs" ON public.medication_logs
FOR ALL USING (auth.uid() = user_id);

-- Specializations policies
CREATE POLICY "Anyone can view specializations" ON public.specializations
FOR SELECT USING (true);

CREATE POLICY "Admins can manage specializations" ON public.specializations
FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Doctors policies
CREATE POLICY "Anyone can view doctors" ON public.doctors
FOR SELECT USING (true);

CREATE POLICY "Admins can manage doctors" ON public.doctors
FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Appointments policies
CREATE POLICY "Users can view own appointments" ON public.appointments
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own appointments" ON public.appointments
FOR ALL USING (auth.uid() = user_id);

-- Activity goals policies
CREATE POLICY "Users can view own activity goals" ON public.activity_goals
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own activity goals" ON public.activity_goals
FOR ALL USING (auth.uid() = user_id);

-- Activity logs policies
CREATE POLICY "Users can view own activity logs" ON public.activity_logs
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own activity logs" ON public.activity_logs
FOR ALL USING (auth.uid() = user_id);

-- Wellbeing entries policies
CREATE POLICY "Users can view own wellbeing entries" ON public.wellbeing_entries
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own wellbeing entries" ON public.wellbeing_entries
FOR ALL USING (auth.uid() = user_id);

-- Exercise categories policies
CREATE POLICY "Anyone can view exercise categories" ON public.exercise_categories
FOR SELECT USING (true);

CREATE POLICY "Admins can manage exercise categories" ON public.exercise_categories
FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Exercises policies
CREATE POLICY "Anyone can view exercises" ON public.exercises
FOR SELECT USING (true);

CREATE POLICY "Admins can manage exercises" ON public.exercises
FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Exercise logs policies
CREATE POLICY "Users can view own exercise logs" ON public.exercise_logs
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own exercise logs" ON public.exercise_logs
FOR ALL USING (auth.uid() = user_id);

-- Community groups policies
CREATE POLICY "Anyone can view active groups" ON public.community_groups
FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage groups" ON public.community_groups
FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Group memberships policies
CREATE POLICY "Users can view own memberships" ON public.group_memberships
FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own memberships" ON public.group_memberships
FOR ALL USING (auth.uid() = user_id);

-- Community posts policies
CREATE POLICY "Users can view approved posts" ON public.community_posts
FOR SELECT USING (is_approved = true AND is_hidden = false);

CREATE POLICY "Admins can view all posts" ON public.community_posts
FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can create posts" ON public.community_posts
FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own posts" ON public.community_posts
FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all posts" ON public.community_posts
FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Post likes policies
CREATE POLICY "Users can view all likes" ON public.post_likes
FOR SELECT USING (true);

CREATE POLICY "Users can manage own likes" ON public.post_likes
FOR ALL USING (auth.uid() = user_id);

-- Create trigger function for updating timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_activity_goals_updated_at
BEFORE UPDATE ON public.activity_goals
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Function to create profile and assign member role on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (user_id, display_name)
    VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)));
    
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'member');
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update group members count
CREATE OR REPLACE FUNCTION public.update_group_members_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE public.community_groups
        SET members_count = members_count + 1
        WHERE id = NEW.group_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE public.community_groups
        SET members_count = members_count - 1
        WHERE id = OLD.group_id;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER update_group_members_count_trigger
AFTER INSERT OR DELETE ON public.group_memberships
FOR EACH ROW EXECUTE FUNCTION public.update_group_members_count();