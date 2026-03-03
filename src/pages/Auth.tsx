import { useState, useEffect, useRef } from 'react';
import { trackEvent } from '@/lib/analytics';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Heart, Phone, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRegion } from '@/hooks/useRegion';
import { useTranslation } from 'react-i18next';
import { formatPhoneByRegion, getPhoneMask, isPhoneValid } from '@/lib/phoneMask';

const Auth = () => {
  const { t } = useTranslation();
  const { region } = useRegion();
  const mask = getPhoneMask(region);
  const [phone, setPhone] = useState(`+${mask.code} `);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const referrerRef = useRef(document.referrer || window.location.href);
  
  const { signIn, signUp, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const sendLead = async (phoneNumber: string) => {
    try {
      const onboardingData = localStorage.getItem('onboardingData');
      const comment = onboardingData ? JSON.stringify(JSON.parse(onboardingData), null, 2) : '';
      
      const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
      const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
      
      await fetch(`https://${projectId}.supabase.co/functions/v1/send-lead`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': anonKey,
        },
        body: JSON.stringify({
          phone: phoneNumber,
          comment,
          referrer: referrerRef.current,
        }),
      });
    } catch (err) {
      console.error('Failed to send lead:', err);
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneByRegion(e.target.value, region);
    setPhone(formatted);
    setError(null);
  };

  useEffect(() => {
    trackEvent('phone_form_view', { page: 'auth' });
  }, []);

  useEffect(() => {
    if (user) {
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
    if (!isPhoneValid(phone, region)) {
      setError(t('authPage.invalidPhone', 'Введите корректный номер телефона'));
      return false;
    }
    return true;
  };

  const generatePasswordFromPhone = (phoneDigits: string) => {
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
    trackEvent('phone_entered', { page: 'auth' });

    try {
      const phoneDigits = phone.replace(/\D/g, '');
      const emailFromPhone = `${phoneDigits}@phone.local`;
      const password = generatePasswordFromPhone(phoneDigits);

      const { error: signInError } = await signIn(emailFromPhone, password);
      
      if (signInError) {
        if (signInError.message.includes('Invalid login credentials')) {
          // New user — send lead before signup
          await sendLead(phone);
          
          const { error: signUpError } = await signUp(emailFromPhone, password);
          
          if (signUpError) {
            if (signUpError.message.includes('already registered')) {
              setError(t('authPage.loginError', 'Ошибка входа. Попробуйте еще раз.'));
            } else {
              setError(signUpError.message);
            }
          } else {
            toast({
              title: t('authPage.welcomeNew', 'Добро пожаловать!'),
              description: t('authPage.accountCreated', 'Ваш аккаунт создан!')
            });
            localStorage.setItem('is_new_user', 'true');
            navigate('/');
          }
        } else {
          setError(signInError.message);
        }
      } else {
        toast({
          title: t('authPage.welcomeBack', 'Добро пожаловать!'),
          description: t('authPage.loginSuccess', 'Вы успешно вошли в систему')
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
        {t('common.back', 'Назад')}
      </Button>

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            {t('authPage.title', 'Вход в аккаунт')}
          </h1>
          <p className="text-muted-foreground mt-2">
            {t('authPage.subtitle', 'Введите номер телефона для входа')}
          </p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">{t('authPage.phoneLabel', 'Номер телефона')}</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder={mask.placeholder}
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
              {isLoading ? t('common.loading', 'Загрузка...') : t('authPage.signIn', 'Войти')}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            {t('authPage.autoCreate', 'Если у вас нет аккаунта, он будет создан автоматически')}
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
