import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Heart, Phone, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Auth = () => {
  const [phone, setPhone] = useState('+7 ');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { signIn, signUp, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Format phone number with Russian mask +7 (XXX) XXX-XX-XX
  const formatPhone = (value: string) => {
    let digits = value.replace(/\D/g, '');
    // Ensure starts with 7
    if (digits.length === 0) return '+7 ';
    if (digits[0] === '8') digits = '7' + digits.slice(1);
    if (digits[0] !== '7') digits = '7' + digits;
    // Limit to 11 digits
    digits = digits.slice(0, 11);
    
    if (digits.length <= 1) return `+7 `;
    if (digits.length <= 4) return `+7 (${digits.slice(1)}`;
    if (digits.length <= 7) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4)}`;
    if (digits.length <= 9) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setPhone(formatted);
    setError(null);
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
              joint_goal: parsed.jointGoal,
              movement_limitation: parsed.movementLimitation,
              pain_time: parsed.painTime,
              desired_result: parsed.desiredResult,
            });
            localStorage.removeItem('onboardingData');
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

  const validatePhone = () => {
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 11) {
      setError('Введите корректный номер телефона');
      return false;
    }
    return true;
  };

  // Generate a deterministic password from phone number
  const generatePasswordFromPhone = (phoneDigits: string) => {
    // Use phone digits to create a consistent password
    // This allows the same phone to always generate the same password
    const hash = phoneDigits.split('').reduce((acc, digit, idx) => {
      return acc + parseInt(digit) * (idx + 1);
    }, 0);
    return `ph${phoneDigits.slice(-4)}${hash}x`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validatePhone()) return;
    
    setIsLoading(true);
    setError(null);

    try {
      const phoneDigits = phone.replace(/\D/g, '');
      const emailFromPhone = `${phoneDigits}@phone.local`;
      const password = generatePasswordFromPhone(phoneDigits);

      // Try to sign in first
      const { error: signInError } = await signIn(emailFromPhone, password);
      
      if (signInError) {
        // If login fails, try to register
        if (signInError.message.includes('Invalid login credentials')) {
          const { error: signUpError } = await signUp(emailFromPhone, password);
          
          if (signUpError) {
            if (signUpError.message.includes('already registered')) {
              setError('Ошибка входа. Попробуйте еще раз.');
            } else {
              setError(signUpError.message);
            }
          } else {
            toast({
              title: 'Добро пожаловать!',
              description: 'Ваш аккаунт создан. Добро пожаловать!'
            });
            localStorage.setItem('is_new_user', 'true');
            navigate('/');
          }
        } else {
          setError(signInError.message);
        }
      } else {
        toast({
          title: 'Добро пожаловать!',
          description: 'Вы успешно вошли в систему'
        });
        navigate('/');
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
            Вход в аккаунт
          </h1>
          <p className="text-muted-foreground mt-2">
            Введите номер телефона для входа
          </p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Номер телефона</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+7 (999) 123-45-67"
                  value={phone}
                  onChange={handlePhoneChange}
                  className="pl-10 h-12 text-lg"
                  required
                  autoFocus
                />
              </div>
              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}
            </div>

            <Button type="submit" className="w-full h-12 text-base" disabled={isLoading}>
              {isLoading ? 'Загрузка...' : 'Войти'}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Если у вас нет аккаунта, он будет создан автоматически
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
