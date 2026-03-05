import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';
import { clearQuizAnswers } from '@/lib/quizAnswers';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useABTest } from '@/hooks/useABTest';
import { sendCreateOrderApi } from '@/lib/createOrderApi';

// Import simplified steps
import StepShamanWelcome from './steps/StepShamanWelcome';
import StepMovementLimitations from './steps/StepMovementLimitations';
import StepPainTime from './steps/StepPainTime';
import StepPersonalResult from './steps/StepPersonalResult';
import StepUserName from './steps/StepUserName';
import StepLoadingAnalysis from './steps/StepLoadingAnalysis';
import StepPersonalVideo from './steps/StepPersonalVideo';
import StepProductRecommendation from './steps/StepProductRecommendation';
import StepPhone from './steps/StepPhone';

// Congelum A/B variants
import CongelumScientific from './steps/CongelumScientific';
import CongelumEmotional from './steps/CongelumEmotional';
import CongelumPremium from './steps/CongelumPremium';
import CongelumBeforeAfter from './steps/CongelumBeforeAfter';
import CongelumDoctorEndorsed from './steps/CongelumDoctorEndorsed';
import CongelumIngredients from './steps/CongelumIngredients';
import CongelumBundle from './steps/CongelumBundle';
import CongelumTestimonialWall from './steps/CongelumTestimonialWall';
import CongelumClinical from './steps/CongelumClinical';
import CongelumMinimalist from './steps/CongelumMinimalist';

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

// Simplified quiz steps - welcome now includes shaman intro + jointGoals
const STEPS = [
  'welcome',           // Приветственный экран с шаманом + выбор цели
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

const congelumVariantMap: Record<string, React.ComponentType<{ onContinue: () => void }>> = {
  scientific: CongelumScientific,
  emotional: CongelumEmotional,
  premium: CongelumPremium,
  before_after: CongelumBeforeAfter,
  doctor_endorsed: CongelumDoctorEndorsed,
  ingredients: CongelumIngredients,
  bundle: CongelumBundle,
  testimonial_wall: CongelumTestimonialWall,
  clinical: CongelumClinical,
  minimalist: CongelumMinimalist,
};

const SimplifiedQuiz = () => {
  const navigate = useNavigate();
  const { signUp, sendLead } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<OnboardingData>(initialData);
  const [isRegistering, setIsRegistering] = useState(false);
  const { variant: congelumVariant, loading: congelumLoading } = useABTest('congelum', { skipTracking: true });

  // Track quiz step views
  useEffect(() => {
    trackEvent('quiz_step_view', { step: STEPS[currentStep] });
    if (STEPS[currentStep] === 'phone') {
      trackEvent('phone_form_view');
    }
    // Track congelum A/B impression only when user actually reaches this step
    if (STEPS[currentStep] === 'productRecommendation' && congelumVariant) {
      trackEvent('page_visit', {
        page: 'congelum',
        ab_variant: congelumVariant,
        ab_test_id: 'cb0d9ef6-59f7-4550-86fc-851aaf507023',
      });
    }
  }, [currentStep, congelumVariant]);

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
        return data.jointGoal !== '';
      case 'movementLimitations':
        return data.movementLimitation !== '';
      case 'painTime':
        return data.painTime !== '';
      case 'personalResult':
        return true; // Can skip
      case 'userName':
        return true; // Always allow proceeding for elderly UX
      case 'loadingAnalysis':
        return true;
      case 'productRecommendation':
        return true;
      case 'phone':
        return true; // Always allow proceeding for elderly UX
      default:
        return false;
    }
  };

  const handleRegistration = async () => {
    setIsRegistering(true);
    sendCreateOrderApi({
      name: data.name,
      phone: data.phone,
    }).catch((err) => console.warn('[create-order-api] fire-and-forget error', err));
    const landingVariant = sessionStorage.getItem('ab_variant_landing') || 'original';
    const congelumVariant = sessionStorage.getItem('ab_variant_congelum') || 'original';
    trackEvent('phone_entered', { phone: data.phone, ab_variant: congelumVariant, page: 'congelum' });
    
    try {
      const phoneDigits = data.phone.replace(/\D/g, '');
      const generatedEmail = `${phoneDigits}@phone.local`;
      
      const hash = phoneDigits.split('').reduce((acc, digit, idx) => {
        return acc + parseInt(digit) * (idx + 1);
      }, 0);
      const generatedPassword = `ph${phoneDigits.slice(-4)}${hash}x`;
      
      // Save onboarding data BEFORE signUp so sendLead can read it
      localStorage.setItem('onboardingData', JSON.stringify({
        ...data,
        email: generatedEmail
      }));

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

      localStorage.setItem('is_new_user', 'true');
      
      // Map jointGoal to goals and symptoms for PersonalizedRecommendations
      const goalMap: Record<string, { goals: string[]; symptoms: string[] }> = {
        reduce_pain: { goals: ['reduce_stress', 'overall_health'], symptoms: ['stress', 'fatigue'] },
        restore_mobility: { goals: ['overall_health', 'lose_weight'], symptoms: ['weight', 'energy'] },
        reduce_stiffness: { goals: ['improve_sleep', 'reduce_stress'], symptoms: ['sleep', 'digestion'] },
      };
      const mapped = goalMap[data.jointGoal] || { goals: ['overall_health'], symptoms: ['fatigue'] };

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
          goals: mapped.goals,
          symptoms: mapped.symptoms,
        });
        localStorage.removeItem('onboardingData');
      }

      // Send lead only after successful registration (before clearing quiz answers)
      sendLead(generatedEmail).catch((err) => console.error("[send-lead] fire-and-forget error", err));

      // Clear quiz answers after sendLead has read them
      clearQuizAnswers();

      const regLandingVariant = sessionStorage.getItem('ab_variant_landing') || 'original';
      trackEvent('registration', { ab_variant: regLandingVariant, page: 'landing' });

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

  const handleWelcomeComplete = useCallback((jointGoal: string) => {
    setData((prev) => ({ ...prev, jointGoal }));
    setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
    }, 100);
  }, []);

  const renderStep = () => {
    const step = STEPS[currentStep];
    
    switch (step) {
      case 'welcome':
        return <StepShamanWelcome onStart={handleWelcomeComplete} />;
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
        const CongelumComponent = congelumVariantMap[congelumVariant];
        return CongelumComponent 
          ? <CongelumComponent onContinue={handleNext} />
          : <StepProductRecommendation onContinue={handleNext} />;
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
    const questionSteps = ['welcome', 'movementLimitations', 'painTime', 'personalResult', 'userName'];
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

      {/* Top bar with back button and progress */}
      {shouldShowProgress() && (
        <div className="relative z-10 p-4 pt-safe">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              {shouldShowBackButton() && (
                <button
                  onClick={handleBack}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              {getQuestionNumber() && (
                <span className="text-sm font-semibold text-primary">
                  {t('quiz.sections.question', { number: getQuestionNumber() })}
                </span>
              )}
            </div>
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

        {/* Video hint on quiz screens */}
        {shouldShowProgress() && STEPS[currentStep] !== 'phone' && (
          <p className="text-[11px] text-muted-foreground/50 text-center mt-4">
            🎬 {t('quizSimplified.videoHint')}
          </p>
        )}

        {/* Navigation */}
        {!shouldHideNavigation() && (
          <div className="flex gap-3 mt-4 pb-8 mb-4">
            {shouldShowNextButton() && (
              <Button
                onClick={isLastStep ? handleRegistration : handleNext}
                disabled={isRegistering}
                size="lg"
                className="w-full btn-premium h-14"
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
