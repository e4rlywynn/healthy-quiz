import { useState, useEffect } from 'react';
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
import { sendCreateOrderApi } from '@/lib/createOrderApi';
import StepGender from './steps/StepGender';
import StepAgeRange from './steps/StepAgeRange';
// StepName removed - not asking for name in quiz
import StepBodyMetrics from './steps/StepBodyMetrics';
import StepBodyType from './steps/StepBodyType';
import StepProblemAreas from './steps/StepProblemAreas';
import StepActivityLevel from './steps/StepActivityLevel';
import StepWorkoutPreference from './steps/StepWorkoutPreference';
import StepLifestyle from './steps/StepLifestyle';
import StepSleepQuality from './steps/StepSleepQuality';
import StepWaterIntake from './steps/StepWaterIntake';
import StepMealHabits from './steps/StepMealHabits';
import StepEnergyLevel from './steps/StepEnergyLevel';
import StepStressLevel from './steps/StepStressLevel';
import StepSymptoms from './steps/StepSymptoms';
import StepMedicalConditions from './steps/StepMedicalConditions';
import StepObstacles from './steps/StepObstacles';
import StepGoals from './steps/StepGoals';
import StepTargetWeight from './steps/StepTargetWeight';
import StepDiet from './steps/StepDiet';
import StepMotivation from './steps/StepMotivation';
import StepTimeline from './steps/StepTimeline';
// Email and Password steps removed - using phone-only registration
import StepPhone from './steps/StepPhone';
import StepJointGoals from './steps/StepJointGoals';
import StepMovementLimitations from './steps/StepMovementLimitations';
import StepPainTime from './steps/StepPainTime';
import StepDesiredResult from './steps/StepDesiredResult';
import StepAnalysis from './steps/StepAnalysis';
import StepProductRecommendation from './steps/StepProductRecommendation';

export interface OnboardingData {
  name: string;
  age: number | null;
  ageRange: string;
  heightCm: number | null;
  weightKg: number | null;
  gender: string;
  bodyType: string;
  problemAreas: string[];
  activityLevel: string;
  workoutPreference: string;
  lifestyle: string;
  sleepQuality: string;
  waterIntake: string;
  mealHabits: string;
  energyLevel: string;
  stressLevel: string;
  symptoms: string[];
  medicalConditions: string[];
  obstacles: string[];
  goals: string[];
  targetWeight: number | null;
  dietPreferences: string[];
  motivation: string;
  timeline: string;
  email: string;
  password: string;
  phone: string;
  // Joint health fields
  jointGoal: string;
  movementLimitation: string;
  painTime: string;
  desiredResult: string;
  // New fields for simplified quiz
  personalResult: string;
  skipName: boolean;
}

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
  // Joint health fields
  jointGoal: '',
  movementLimitation: '',
  painTime: '',
  desiredResult: '',
  // New fields for simplified quiz
  personalResult: '',
  skipName: false,
};

const STEPS = [
  'gender',
  'ageRange',
  'body',
  'bodyType',
  'problemAreas',
  // Joint health steps
  'jointGoals',
  'movementLimitations',
  'painTime',
  'desiredResult',
  // Goals and body
  'goals',
  'targetWeight',
  'activity',
  'workoutPreference',
  'lifestyle',
  'mealHabits',
  'water',
  'sleep',
  'energyLevel',
  'stressLevel',
  'obstacles',
  'symptoms',
  'medical',
  'diet',
  'motivation',
  'timeline',
  // Analysis and product recommendation before registration
  'analysis',
  'productRecommendation',
  // Registration - phone only
  'phone',
] as const;

const TOTAL_STEPS = STEPS.length;

const OnboardingQuiz = () => {
  const navigate = useNavigate();
  const { signUp, sendLead } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<OnboardingData>(initialData);
  const [isRegistering, setIsRegistering] = useState(false);

  const progress = ((currentStep + 1) / TOTAL_STEPS) * 100;

  // Track quiz step views
  useEffect(() => {
    import('@/lib/analytics').then(({ trackEvent }) => {
      trackEvent('quiz_step_view', { step: STEPS[currentStep] });
    });
  }, [currentStep]);

  const updateData = (updates: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  };

  // Check if current step is single-select (should auto-advance)
  const isSingleSelectStep = () => {
    const step = STEPS[currentStep];
    const singleSelectSteps = [
      'gender', 'ageRange', 'bodyType', 'jointGoals', 
      'movementLimitations', 'painTime', 'desiredResult', 'activity', 
      'workoutPreference', 'lifestyle', 'mealHabits', 'water', 'sleep',
      'energyLevel', 'stressLevel', 'motivation', 'timeline'
    ];
    return singleSelectSteps.includes(step);
  };

  // Auto-advance handler for single-select steps
  const handleSingleSelect = (updates: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...updates }));
    // Auto-advance after a short delay for visual feedback
    setTimeout(() => {
      if (currentStep < TOTAL_STEPS - 1) {
        setCurrentStep((prev) => prev + 1);
      }
    }, 300);
  };


  const canProceed = () => {
    const step = STEPS[currentStep];
    switch (step) {
      case 'gender':
        return data.gender !== '';
      case 'ageRange':
        return data.ageRange !== '';
      case 'body':
        return data.heightCm !== null && data.weightKg !== null;
      case 'bodyType':
        return data.bodyType !== '';
      case 'problemAreas':
        return data.problemAreas.length > 0;
      case 'jointGoals':
        return data.jointGoal !== '';
      case 'movementLimitations':
        return data.movementLimitation !== '';
      case 'painTime':
        return data.painTime !== '';
      case 'desiredResult':
        return data.desiredResult !== '';
      case 'activity':
        return data.activityLevel !== '';
      case 'workoutPreference':
        return data.workoutPreference !== '';
      case 'lifestyle':
        return data.lifestyle !== '';
      case 'sleep':
        return data.sleepQuality !== '';
      case 'water':
        return data.waterIntake !== '';
      case 'mealHabits':
        return data.mealHabits !== '';
      case 'energyLevel':
        return data.energyLevel !== '';
      case 'stressLevel':
        return data.stressLevel !== '';
      case 'symptoms':
        return true; // Optional
      case 'medical':
        return true; // Optional
      case 'obstacles':
        return data.obstacles.length > 0;
      case 'goals':
        return data.goals.length > 0;
      case 'targetWeight':
        return data.targetWeight !== null;
      case 'diet':
        return true; // Optional
      case 'motivation':
        return data.motivation !== '';
      case 'timeline':
        return data.timeline !== '';
      case 'analysis':
        return true; // Auto-advances
      case 'productRecommendation':
        return true; // Has its own button
      case 'phone':
        // Phone is required for registration - must have at least 11 digits
        const phoneDigits = data.phone.replace(/\D/g, '');
        return phoneDigits.length >= 11;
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
    
    try {
      // Create email from phone number for Supabase auth
      const phoneDigits = data.phone.replace(/\D/g, '');
      const generatedEmail = `${phoneDigits}@phone.local`;
      
      // Generate deterministic password from phone number
      // This allows the same phone to always generate the same password for login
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
            description: 'Этот номер телефона уже зарегистрирован. Попробуйте войти.',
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
      
      // Try to save to database immediately if user is created
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('onboarding_data').upsert({
          user_id: user.id,
          name: data.name,
          age: data.age,
          age_range: data.ageRange,
          height_cm: data.heightCm,
          weight_kg: data.weightKg,
          gender: data.gender,
          body_type: data.bodyType,
          problem_areas: data.problemAreas,
          activity_level: data.activityLevel,
          workout_preference: data.workoutPreference,
          lifestyle: data.lifestyle,
          sleep_quality: data.sleepQuality,
          water_intake: data.waterIntake,
          meal_habits: data.mealHabits,
          energy_level: data.energyLevel,
          stress_level: data.stressLevel,
          symptoms: data.symptoms,
          medical_conditions: data.medicalConditions,
          obstacles: data.obstacles,
          goals: data.goals,
          target_weight: data.targetWeight,
          diet_preferences: data.dietPreferences,
          motivation: data.motivation,
          timeline: data.timeline,
          email: generatedEmail,
          phone: data.phone,
          joint_goal: data.jointGoal,
          movement_limitation: data.movementLimitation,
          pain_time: data.painTime,
          desired_result: data.desiredResult,
        });
        localStorage.removeItem('onboardingData');
      }

      // Send lead only after successful registration
      sendLead(generatedEmail).catch((err) => console.error("[send-lead] fire-and-forget error", err));

      toast({
        title: t('auth.registrationSuccess'),
        description: 'Ваш аккаунт создан! Добро пожаловать.'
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

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const renderStep = () => {
    const step = STEPS[currentStep];
    const autoAdvance = isSingleSelectStep() ? handleSingleSelect : updateData;
    
    switch (step) {
      case 'gender':
        return <StepGender data={data} updateData={autoAdvance} />;
      case 'ageRange':
        return <StepAgeRange data={data} updateData={autoAdvance} />;
      case 'body':
        return <StepBodyMetrics data={data} updateData={updateData} />;
      case 'bodyType':
        return <StepBodyType data={data} updateData={autoAdvance} />;
      case 'problemAreas':
        return <StepProblemAreas data={data} updateData={updateData} />;
      case 'jointGoals':
        return <StepJointGoals data={data} updateData={autoAdvance} />;
      case 'movementLimitations':
        return <StepMovementLimitations data={data} updateData={autoAdvance} />;
      case 'painTime':
        return <StepPainTime data={data} updateData={autoAdvance} />;
      case 'desiredResult':
        return <StepDesiredResult data={data} updateData={autoAdvance} />;
      case 'activity':
        return <StepActivityLevel data={data} updateData={autoAdvance} />;
      case 'workoutPreference':
        return <StepWorkoutPreference data={data} updateData={autoAdvance} />;
      case 'lifestyle':
        return <StepLifestyle data={data} updateData={autoAdvance} />;
      case 'sleep':
        return <StepSleepQuality data={data} updateData={autoAdvance} />;
      case 'water':
        return <StepWaterIntake data={data} updateData={autoAdvance} />;
      case 'mealHabits':
        return <StepMealHabits data={data} updateData={autoAdvance} />;
      case 'energyLevel':
        return <StepEnergyLevel data={data} updateData={autoAdvance} />;
      case 'stressLevel':
        return <StepStressLevel data={data} updateData={autoAdvance} />;
      case 'symptoms':
        return <StepSymptoms data={data} updateData={updateData} />;
      case 'medical':
        return <StepMedicalConditions data={data} updateData={updateData} />;
      case 'obstacles':
        return <StepObstacles data={data} updateData={updateData} />;
      case 'goals':
        return <StepGoals data={data} updateData={updateData} />;
      case 'targetWeight':
        return <StepTargetWeight data={data} updateData={updateData} />;
      case 'diet':
        return <StepDiet data={data} updateData={updateData} />;
      case 'motivation':
        return <StepMotivation data={data} updateData={autoAdvance} />;
      case 'timeline':
        return <StepTimeline data={data} updateData={autoAdvance} />;
      case 'analysis':
        return <StepAnalysis onComplete={handleNext} />;
      case 'productRecommendation':
        return <StepProductRecommendation onContinue={handleNext} />;
      case 'phone':
        return <StepPhone data={data} updateData={updateData} />;
      default:
        return null;
    }
  };

  // Check if we should show the Next button
  const shouldShowNextButton = () => {
    const step = STEPS[currentStep];
    // Multi-select steps and input steps need the Next button
    const needsNextButton = [
      'body', 'problemAreas', 'symptoms', 'medical', 
      'obstacles', 'goals', 'targetWeight', 'diet', 'phone'
    ];
    return needsNextButton.includes(step);
  };

  const getButtonText = () => {
    const step = STEPS[currentStep];
    if (currentStep === TOTAL_STEPS - 1) return t('common.createAccount');
    if (step === 'diet' && data.dietPreferences.length === 0) return t('common.skip');
    if (step === 'symptoms' && data.symptoms.length === 0) return t('common.skip');
    if (step === 'medical' && data.medicalConditions.length === 0) return t('common.skip');
    return t('common.next');
  };

  // Get section label for progress
  const getSectionLabel = () => {
    const step = STEPS[currentStep];
    if (['gender', 'ageRange'].includes(step)) return t('quiz.sections.introduction');
    if (['body', 'bodyType', 'problemAreas', 'targetWeight'].includes(step)) return t('quiz.sections.aboutBody');
    if (['jointGoals', 'movementLimitations', 'painTime', 'desiredResult'].includes(step)) return t('quiz.sections.jointHealth');
    if (['goals', 'activity', 'workoutPreference', 'lifestyle'].includes(step)) return t('quiz.sections.yourGoals');
    if (['mealHabits', 'water', 'diet'].includes(step)) return t('quiz.sections.nutrition');
    if (['sleep', 'energyLevel', 'stressLevel'].includes(step)) return t('quiz.sections.wellbeing');
    if (['symptoms', 'medical', 'obstacles'].includes(step)) return t('quiz.sections.health');
    if (['motivation', 'timeline'].includes(step)) return t('quiz.sections.motivation');
    if (['analysis', 'productRecommendation'].includes(step)) return t('quiz.sections.yourResult');
    if (['phone'].includes(step)) return t('quiz.sections.createAccount');
    return t('quiz.sections.quiz');
  };

  // Check if we should hide the navigation for certain steps
  const shouldHideNavigation = () => {
    const step = STEPS[currentStep];
    return ['analysis', 'productRecommendation'].includes(step);
  };

  const isLastStep = currentStep === TOTAL_STEPS - 1;

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-float" />
        <div className="absolute top-1/2 -left-48 w-80 h-80 rounded-full bg-accent/10 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute -bottom-32 right-1/4 w-72 h-72 rounded-full bg-primary/8 blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Progress bar */}
      <div className="relative z-10 p-4 pt-safe">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-gradient">{getSectionLabel()}</span>
          <span className="text-sm text-muted-foreground font-medium">
            {currentStep + 1} из {TOTAL_STEPS}
          </span>
        </div>
        <div className="progress-enhanced">
          <div 
            className="progress-enhanced-bar" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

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

        {/* Navigation - hide for analysis and product steps */}
        {!shouldHideNavigation() && (
          <div className="flex gap-3 mt-6 pb-8 mb-4">
            {currentStep > 0 && (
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
                Назад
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
                    Регистрация...
                  </>
                ) : (
                  <>
                    {getButtonText()}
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

export default OnboardingQuiz;
