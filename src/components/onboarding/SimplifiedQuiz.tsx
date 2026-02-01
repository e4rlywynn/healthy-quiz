import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from 'react-i18next';

// Import simplified steps
import StepShamanWelcome from './steps/StepShamanWelcome';
import StepJointGoals from './steps/StepJointGoals';
import StepMovementLimitations from './steps/StepMovementLimitations';
import StepPainTime from './steps/StepPainTime';
import StepPersonalResult from './steps/StepPersonalResult';
import StepUserName from './steps/StepUserName';
import StepLoadingAnalysis from './steps/StepLoadingAnalysis';
import StepPersonalVideo from './steps/StepPersonalVideo';
import StepProductRecommendation from './steps/StepProductRecommendation';
import StepPhone from './steps/StepPhone';

import type { OnboardingData } from './OnboardingQuiz';

const initialData: OnboardingData = {
  name: '',
  age: null,
  ageRange: '',
  heightCm: null,
  weightKg: null,
  gender: '',
  bodyType: '',
  problemAreas: [],
  activityLevel: '',
  workoutPreference: '',
  lifestyle: '',
  sleepQuality: '',
  waterIntake: '',
  mealHabits: '',
  energyLevel: '',
  stressLevel: '',
  symptoms: [],
  medicalConditions: [],
  obstacles: [],
  goals: [],
  targetWeight: null,
  dietPreferences: [],
  motivation: '',
  timeline: '',
  email: '',
  password: '',
  phone: '',
  jointGoal: '',
  movementLimitation: '',
  painTime: '',
  desiredResult: '',
  personalResult: '',
  skipName: false,
};

// Simplified quiz steps according to the spec
// Added personalVideo step after loadingAnalysis, before productRecommendation
const STEPS = [
  'welcome',           // Приветственный экран с шаманом
  'jointGoals',        // Вопрос 1: Цель (g1/g2/g3)
  'movementLimitations', // Вопрос 2: Барьер (b1/b2/b3)
  'painTime',          // Вопрос 3: Когда боль (p1/p2/p3)
  'personalResult',    // Вопрос 4: Желаемый результат (открытое поле)
  'userName',          // Вопрос 5: Имя
  'loadingAnalysis',   // Экран загрузки
  'personalVideo',     // Персональное видео от Jorge (подстановка по ответам)
  'productRecommendation', // Рекомендация продукта + VSL
  'phone',             // Регистрация
] as const;

const TOTAL_STEPS = STEPS.length;

const SimplifiedQuiz = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<OnboardingData>(initialData);
  const [isRegistering, setIsRegistering] = useState(false);

  // Progress excluding welcome and loading screens
  const progressSteps = STEPS.filter(s => !['welcome', 'loadingAnalysis'].includes(s));
  const currentProgressStep = progressSteps.indexOf(STEPS[currentStep]);
  const progress = currentProgressStep >= 0 
    ? ((currentProgressStep + 1) / progressSteps.length) * 100 
    : 0;

  const updateData = useCallback((updates: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  }, []);

  // Auto-advance handler for single-select steps
  const handleSingleSelect = useCallback((updates: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...updates }));
    // Auto-advance after a short delay for visual feedback
    setTimeout(() => {
      if (currentStep < TOTAL_STEPS - 1) {
        setCurrentStep((prev) => prev + 1);
      }
    }, 300);
  }, [currentStep]);

  const canProceed = () => {
    const step = STEPS[currentStep];
    switch (step) {
      case 'welcome':
        return true;
      case 'jointGoals':
        return data.jointGoal !== '';
      case 'movementLimitations':
        return data.movementLimitation !== '';
      case 'painTime':
        return data.painTime !== '';
      case 'personalResult':
        return true; // Can skip
      case 'userName':
        return data.name.trim() !== '' || data.skipName;
      case 'loadingAnalysis':
        return true;
      case 'productRecommendation':
        return true;
      case 'phone':
        const phoneDigits = data.phone.replace(/\D/g, '');
        return phoneDigits.length >= 11;
      default:
        return false;
    }
  };

  const handleRegistration = async () => {
    setIsRegistering(true);
    
    try {
      const phoneDigits = data.phone.replace(/\D/g, '');
      const generatedEmail = `${phoneDigits}@phone.local`;
      
      const hash = phoneDigits.split('').reduce((acc, digit, idx) => {
        return acc + parseInt(digit) * (idx + 1);
      }, 0);
      const generatedPassword = `ph${phoneDigits.slice(-4)}${hash}x`;
      
      const { error } = await signUp(generatedEmail, generatedPassword);
      
      if (error) {
        if (error.message.includes('already registered')) {
          toast({
            title: t('auth.userExists'),
            description: 'Этот номер телефона уже зарегистрирован.',
            variant: 'destructive'
          });
        } else {
          toast({
            title: t('auth.registrationError'),
            description: error.message,
            variant: 'destructive'
          });
        }
        setIsRegistering(false);
        return;
      }

      localStorage.setItem('onboardingData', JSON.stringify({
        ...data,
        email: generatedEmail
      }));
      localStorage.setItem('is_new_user', 'true');
      
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('onboarding_data').upsert({
          user_id: user.id,
          name: data.name,
          joint_goal: data.jointGoal,
          movement_limitation: data.movementLimitation,
          pain_time: data.painTime,
          desired_result: data.personalResult,
          email: generatedEmail,
          phone: data.phone,
        });
        localStorage.removeItem('onboardingData');
      }

      toast({
        title: t('auth.registrationSuccess'),
        description: 'Ваш аккаунт создан!'
      });
      
      navigate('/');
    } catch (error) {
      toast({
        title: t('auth.error'),
        description: t('auth.somethingWentWrong'),
        variant: 'destructive'
      });
    } finally {
      setIsRegistering(false);
    }
  };

  const handleNext = useCallback(() => {
    if (currentStep < TOTAL_STEPS - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  }, [currentStep]);

  const handleBack = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [currentStep]);

  const renderStep = () => {
    const step = STEPS[currentStep];
    
    switch (step) {
      case 'welcome':
        return <StepShamanWelcome onStart={handleNext} />;
      case 'jointGoals':
        return <StepJointGoals data={data} updateData={handleSingleSelect} />;
      case 'movementLimitations':
        return <StepMovementLimitations data={data} updateData={handleSingleSelect} />;
      case 'painTime':
        return <StepPainTime data={data} updateData={handleSingleSelect} />;
      case 'personalResult':
        return (
          <StepPersonalResult 
            data={data} 
            updateData={updateData} 
            onContinue={handleNext}
            onSkip={handleNext}
          />
        );
      case 'userName':
        return <StepUserName data={data} updateData={updateData} />;
      case 'loadingAnalysis':
        return <StepLoadingAnalysis onComplete={handleNext} />;
      case 'personalVideo':
        return <StepPersonalVideo data={data} onContinue={handleNext} />;
      case 'productRecommendation':
        return <StepProductRecommendation onContinue={handleNext} />;
      case 'phone':
        return <StepPhone data={data} updateData={updateData} />;
      default:
        return null;
    }
  };

  // Steps that need manual navigation buttons
  const shouldShowNextButton = () => {
    const step = STEPS[currentStep];
    return ['userName', 'phone'].includes(step);
  };

  const shouldShowBackButton = () => {
    const step = STEPS[currentStep];
    return currentStep > 0 && !['welcome', 'loadingAnalysis', 'personalVideo'].includes(step);
  };

  const shouldHideNavigation = () => {
    const step = STEPS[currentStep];
    return ['welcome', 'loadingAnalysis', 'personalVideo', 'productRecommendation', 'personalResult'].includes(step);
  };

  const shouldShowProgress = () => {
    const step = STEPS[currentStep];
    return !['welcome', 'loadingAnalysis', 'personalVideo'].includes(step);
  };

  const getQuestionNumber = () => {
    const step = STEPS[currentStep];
    const questionSteps = ['jointGoals', 'movementLimitations', 'painTime', 'personalResult', 'userName'];
    const idx = questionSteps.indexOf(step);
    return idx >= 0 ? idx + 1 : null;
  };

  const isLastStep = currentStep === TOTAL_STEPS - 1;

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-float" />
        <div className="absolute top-1/2 -left-48 w-80 h-80 rounded-full bg-accent/10 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Progress bar */}
      {shouldShowProgress() && (
        <div className="relative z-10 p-4 pt-safe">
          <div className="flex items-center justify-between mb-3">
            {getQuestionNumber() && (
              <span className="text-sm font-semibold text-primary">
                {t('quiz.sections.question', { number: getQuestionNumber() })}
              </span>
            )}
            <span className="text-sm text-muted-foreground font-medium ml-auto">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="progress-enhanced">
            <div 
              className="progress-enhanced-bar" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col px-5 pb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="flex-1 flex flex-col"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        {!shouldHideNavigation() && (
          <div className="flex gap-3 mt-6 pb-8 mb-4">
            {shouldShowBackButton() && (
              <Button
                variant="outline"
                onClick={handleBack}
                size="lg"
                className={cn(
                  "border-2 font-semibold transition-all h-14",
                  shouldShowNextButton() ? "flex-1" : "w-full"
                )}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('common.back')}
              </Button>
            )}
            {shouldShowNextButton() && (
              <Button
                onClick={isLastStep ? handleRegistration : handleNext}
                disabled={!canProceed() || isRegistering}
                size="lg"
                className="flex-1 btn-premium h-14"
              >
                {isRegistering ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {t('common.loading')}
                  </>
                ) : (
                  <>
                    {isLastStep ? t('common.createAccount') : t('common.next')}
                    {!isLastStep && <ArrowRight className="w-4 h-4 ml-2" />}
                  </>
                )}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SimplifiedQuiz;
