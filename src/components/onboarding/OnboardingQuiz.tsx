import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import StepWelcome from './steps/StepWelcome';
import StepGender from './steps/StepGender';
import StepAgeRange from './steps/StepAgeRange';
import StepName from './steps/StepName';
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
import StepEmail from './steps/StepEmail';
import StepPhone from './steps/StepPhone';
import StepJointGoals from './steps/StepJointGoals';
import StepMovementLimitations from './steps/StepMovementLimitations';
import StepPainTime from './steps/StepPainTime';
import StepDesiredResult from './steps/StepDesiredResult';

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
  phone: string;
  // New joint health fields
  jointGoal: string;
  movementLimitation: string;
  painTime: string;
  desiredResult: string;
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
  phone: '',
  // New joint health fields
  jointGoal: '',
  movementLimitation: '',
  painTime: '',
  desiredResult: '',
};

const STEPS = [
  'welcome',
  'gender',
  'ageRange',
  'name',
  'body',
  'bodyType',
  'problemAreas',
  // New joint health steps
  'jointGoals',
  'movementLimitations',
  'painTime',
  'desiredResult',
  // Continue with existing steps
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
  'email',
  'phone',
] as const;

const TOTAL_STEPS = STEPS.length;

const OnboardingQuiz = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<OnboardingData>(initialData);

  const progress = ((currentStep + 1) / TOTAL_STEPS) * 100;

  const updateData = (updates: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  };

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const canProceed = () => {
    const step = STEPS[currentStep];
    switch (step) {
      case 'welcome':
        return true;
      case 'gender':
        return data.gender !== '';
      case 'ageRange':
        return data.ageRange !== '';
      case 'name':
        return data.name.trim().length >= 2;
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
      case 'email':
        return isValidEmail(data.email);
      case 'phone':
        return true; // Optional but encouraged
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Save to localStorage and navigate to auth
      localStorage.setItem('onboardingData', JSON.stringify(data));
      navigate('/auth');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const renderStep = () => {
    const step = STEPS[currentStep];
    switch (step) {
      case 'welcome':
        return <StepWelcome />;
      case 'gender':
        return <StepGender data={data} updateData={updateData} />;
      case 'ageRange':
        return <StepAgeRange data={data} updateData={updateData} />;
      case 'name':
        return <StepName data={data} updateData={updateData} />;
      case 'body':
        return <StepBodyMetrics data={data} updateData={updateData} />;
      case 'bodyType':
        return <StepBodyType data={data} updateData={updateData} />;
      case 'problemAreas':
        return <StepProblemAreas data={data} updateData={updateData} />;
      case 'jointGoals':
        return <StepJointGoals data={data} updateData={updateData} />;
      case 'movementLimitations':
        return <StepMovementLimitations data={data} updateData={updateData} />;
      case 'painTime':
        return <StepPainTime data={data} updateData={updateData} />;
      case 'desiredResult':
        return <StepDesiredResult data={data} updateData={updateData} />;
      case 'activity':
        return <StepActivityLevel data={data} updateData={updateData} />;
      case 'workoutPreference':
        return <StepWorkoutPreference data={data} updateData={updateData} />;
      case 'lifestyle':
        return <StepLifestyle data={data} updateData={updateData} />;
      case 'sleep':
        return <StepSleepQuality data={data} updateData={updateData} />;
      case 'water':
        return <StepWaterIntake data={data} updateData={updateData} />;
      case 'mealHabits':
        return <StepMealHabits data={data} updateData={updateData} />;
      case 'energyLevel':
        return <StepEnergyLevel data={data} updateData={updateData} />;
      case 'stressLevel':
        return <StepStressLevel data={data} updateData={updateData} />;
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
        return <StepMotivation data={data} updateData={updateData} />;
      case 'timeline':
        return <StepTimeline data={data} updateData={updateData} />;
      case 'email':
        return <StepEmail data={data} updateData={updateData} />;
      case 'phone':
        return <StepPhone data={data} updateData={updateData} />;
      default:
        return null;
    }
  };

  const getButtonText = () => {
    const step = STEPS[currentStep];
    if (currentStep === TOTAL_STEPS - 1) return 'Создать аккаунт';
    if (step === 'diet' && data.dietPreferences.length === 0) return 'Пропустить';
    if (step === 'symptoms' && data.symptoms.length === 0) return 'Пропустить';
    if (step === 'medical' && data.medicalConditions.length === 0) return 'Пропустить';
    return 'Далее';
  };

  // Get section label for progress
  const getSectionLabel = () => {
    const step = STEPS[currentStep];
    if (['welcome', 'gender', 'ageRange', 'name'].includes(step)) return 'Знакомство';
    if (['body', 'bodyType', 'problemAreas', 'targetWeight'].includes(step)) return 'О вашем теле';
    if (['jointGoals', 'movementLimitations', 'painTime', 'desiredResult'].includes(step)) return 'Здоровье суставов';
    if (['goals', 'activity', 'workoutPreference', 'lifestyle'].includes(step)) return 'Ваши цели';
    if (['mealHabits', 'water', 'diet'].includes(step)) return 'Питание';
    if (['sleep', 'energyLevel', 'stressLevel'].includes(step)) return 'Самочувствие';
    if (['symptoms', 'medical', 'obstacles'].includes(step)) return 'Здоровье';
    if (['motivation', 'timeline'].includes(step)) return 'Мотивация';
    if (['email', 'phone'].includes(step)) return 'Контакты';
    return 'Опрос';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex flex-col">
      {/* Progress bar */}
      <div className="p-4 pt-safe">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-primary">{getSectionLabel()}</span>
          <span className="text-xs text-muted-foreground">
            {currentStep + 1} / {TOTAL_STEPS}
          </span>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col px-4 pb-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-3 mt-6 pb-safe">
          {currentStep > 0 && (
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex-1"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Назад
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex-1"
          >
            {getButtonText()}
            {currentStep < TOTAL_STEPS - 1 && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingQuiz;
