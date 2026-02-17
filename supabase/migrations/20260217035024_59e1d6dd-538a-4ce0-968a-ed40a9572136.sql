
-- Streaks tracking
CREATE TABLE public.user_streaks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  current_streak INTEGER NOT NULL DEFAULT 0,
  longest_streak INTEGER NOT NULL DEFAULT 0,
  last_active_date DATE,
  total_active_days INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE public.user_streaks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own streaks" ON public.user_streaks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own streaks" ON public.user_streaks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own streaks" ON public.user_streaks FOR UPDATE USING (auth.uid() = user_id);

-- Achievements catalog
CREATE TABLE public.achievements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT NOT NULL DEFAULT '🏆',
  category TEXT NOT NULL DEFAULT 'general',
  requirement_value INTEGER NOT NULL DEFAULT 1,
  xp_reward INTEGER NOT NULL DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view achievements" ON public.achievements FOR SELECT USING (true);
CREATE POLICY "Admins can manage achievements" ON public.achievements FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- User unlocked achievements
CREATE TABLE public.user_achievements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  achievement_id UUID NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, achievement_id)
);

ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own achievements" ON public.user_achievements FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own achievements" ON public.user_achievements FOR INSERT WITH CHECK (auth.uid() = user_id);

-- User XP / level
CREATE TABLE public.user_xp (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  total_xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.user_xp ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own xp" ON public.user_xp FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own xp" ON public.user_xp FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own xp" ON public.user_xp FOR UPDATE USING (auth.uid() = user_id);

-- Seed achievements
INSERT INTO public.achievements (key, title, description, icon, category, requirement_value, xp_reward) VALUES
  ('streak_3', '3 дня подряд', 'Заходите в приложение 3 дня подряд', '🔥', 'streaks', 3, 20),
  ('streak_7', 'Неделя силы', '7 дней подряд активности', '⚡', 'streaks', 7, 50),
  ('streak_14', 'Две недели!', '14 дней непрерывной серии', '💪', 'streaks', 14, 100),
  ('streak_30', 'Месяц железной воли', '30 дней подряд без пропусков', '🏆', 'streaks', 30, 250),
  ('steps_10k', 'Первые 10 000 шагов', 'Пройдите 10 000 шагов за день', '👟', 'activity', 10000, 30),
  ('steps_50k', 'Марафонец', '50 000 шагов за неделю', '🏃', 'activity', 50000, 80),
  ('water_7', 'Водный баланс', '7 дней выполнения нормы воды', '💧', 'health', 7, 40),
  ('exercise_10', '10 тренировок', 'Завершите 10 тренировок', '🎯', 'exercise', 10, 60),
  ('exercise_50', 'Фитнес-гуру', '50 тренировок за всё время', '🥇', 'exercise', 50, 200),
  ('wellbeing_7', 'Дневник здоровья', '7 записей самочувствия', '📋', 'health', 7, 30),
  ('medication_streak_7', 'Дисциплина', '7 дней приёма лекарств без пропуска', '💊', 'health', 7, 50),
  ('community_first_post', 'Первый пост', 'Напишите первый пост в сообществе', '✍️', 'social', 1, 15),
  ('profile_complete', 'Профиль заполнен', 'Заполните профиль полностью', '👤', 'general', 1, 10);

-- Trigger for updated_at
CREATE TRIGGER update_user_streaks_updated_at BEFORE UPDATE ON public.user_streaks FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_user_xp_updated_at BEFORE UPDATE ON public.user_xp FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
