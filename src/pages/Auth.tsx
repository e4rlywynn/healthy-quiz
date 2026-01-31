import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Heart, Phone, Lock, User, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Auth = () => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ phone?: string; password?: string }>({});
  const [isLogin, setIsLogin] = useState(true);
  
  const { signIn, signUp, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Format phone number
  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length === 0) return '';
    if (digits.length <= 1) return `+${digits}`;
    if (digits.length <= 4) return `+${digits.slice(0, 1)} (${digits.slice(1)}`;
    if (digits.length <= 7) return `+${digits.slice(0, 1)} (${digits.slice(1, 4)}) ${digits.slice(4)}`;
    if (digits.length <= 9) return `+${digits.slice(0, 1)} (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    return `+${digits.slice(0, 1)} (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setPhone(formatted);
  };

  useEffect(() => {
    if (user) {
      // Save onboarding data to database if exists
      const saveOnboardingData = async () => {
        const onboardingData = localStorage.getItem('onboardingData');
        if (onboardingData) {
          const parsed = JSON.parse(onboardingData);
          try {
            await supabase.from('onboarding_data').upsert({
              user_id: user.id,
              name: parsed.name,
              age: parsed.age,
              age_range: parsed.ageRange,
              height_cm: parsed.heightCm,
              weight_kg: parsed.weightKg,
              gender: parsed.gender,
              body_type: parsed.bodyType,
              problem_areas: parsed.problemAreas,
              activity_level: parsed.activityLevel,
              workout_preference: parsed.workoutPreference,
              lifestyle: parsed.lifestyle,
              sleep_quality: parsed.sleepQuality,
              water_intake: parsed.waterIntake,
              meal_habits: parsed.mealHabits,
              energy_level: parsed.energyLevel,
              stress_level: parsed.stressLevel,
              symptoms: parsed.symptoms,
              medical_conditions: parsed.medicalConditions,
              obstacles: parsed.obstacles,
              goals: parsed.goals,
              target_weight: parsed.targetWeight,
              diet_preferences: parsed.dietPreferences,
              motivation: parsed.motivation,
              timeline: parsed.timeline,
              email: parsed.email,
              phone: parsed.phone,
              // New joint health fields
              joint_goal: parsed.jointGoal,
              movement_limitation: parsed.movementLimitation,
              pain_time: parsed.painTime,
              desired_result: parsed.desiredResult,
            });
            localStorage.removeItem('onboardingData');
            // Mark as new user to trigger onboarding tour
            localStorage.setItem('is_new_user', 'true');
          } catch (error) {
            console.error('Failed to save onboarding data:', error);
          }
        }
      };
      saveOnboardingData();
      navigate('/');
    }
  }, [user, navigate]);

  const validateForm = () => {
    const newErrors: { phone?: string; password?: string } = {};
    
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 11) {
      newErrors.phone = 'Введите корректный номер телефона';
    }
    
    if (password.length < 4) {
      newErrors.password = 'Пароль должен быть не менее 4 символов';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);

    try {
      // Convert phone to email format for Supabase
      const phoneDigits = phone.replace(/\D/g, '');
      const emailFromPhone = `${phoneDigits}@phone.local`;

      if (isLogin) {
        const { error } = await signIn(emailFromPhone, password);
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            toast({
              title: 'Ошибка входа',
              description: 'Неверный номер телефона или пароль',
              variant: 'destructive'
            });
          } else {
            toast({
              title: 'Ошибка',
              description: error.message,
              variant: 'destructive'
            });
          }
        } else {
          toast({
            title: 'Добро пожаловать!',
            description: 'Вы успешно вошли в систему'
          });
          navigate('/');
        }
      } else {
        const { error } = await signUp(emailFromPhone, password, displayName);
        if (error) {
          if (error.message.includes('already registered')) {
            toast({
              title: 'Пользователь существует',
              description: 'Этот номер телефона уже зарегистрирован. Попробуйте войти.',
              variant: 'destructive'
            });
          } else {
            toast({
              title: 'Ошибка регистрации',
              description: error.message,
              variant: 'destructive'
            });
          }
        } else {
          toast({
            title: 'Регистрация успешна!',
            description: 'Ваш аккаунт создан. Добро пожаловать!'
          });
          navigate('/');
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <Button
        variant="ghost"
        className="absolute top-4 left-4"
        onClick={() => navigate('/')}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Назад
      </Button>

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            {isLogin ? 'Вход в аккаунт' : 'Регистрация'}
          </h1>
          <p className="text-muted-foreground mt-2">
            {isLogin ? 'Войдите, чтобы продолжить' : 'Создайте новый аккаунт'}
          </p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="displayName">Имя</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="displayName"
                    type="text"
                    placeholder="Ваше имя"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="phone">Телефон</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+7 (999) 123-45-67"
                  value={phone}
                  onChange={handlePhoneChange}
                  className="pl-10"
                  required
                />
              </div>
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Пароль</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Загрузка...' : (isLogin ? 'Войти' : 'Зарегистрироваться')}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setErrors({});
              }}
              className="text-sm text-primary hover:underline"
            >
              {isLogin ? 'Нет аккаунта? Зарегистрируйтесь' : 'Уже есть аккаунт? Войдите'}
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
