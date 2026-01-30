import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import StepWelcome from './steps/StepWelcome';
import StepGender from './steps/StepGender';
import StepName from './steps/StepName';
import StepBodyMetrics from './steps/StepBodyMetrics';
import StepActivityLevel from './steps/StepActivityLevel';
import StepSleepQuality from './steps/StepSleepQuality';
import StepWaterIntake from './steps/StepWaterIntake';
import StepSymptoms from './steps/StepSymptoms';
import StepMedicalConditions from './steps/StepMedicalConditions';
import StepGoals from './steps/StepGoals';
import StepTargetWeight from './steps/StepTargetWeight';
import StepDiet from './steps/StepDiet';
import StepMotivation from './steps/StepMotivation';
import StepTimeline from './steps/StepTimeline';
import StepEmail from './steps/StepEmail';
import StepPhone from './steps/StepPhone';

export interface OnboardingData {
  name: string;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  gender: string;
  activityLevel: string;
  sleepQuality: string;
  waterIntake: string;
  symptoms: string[];
  medicalConditions: string[];
  goals: string[];
  targetWeight: number | null;
  dietPreferences: string[];
  motivation: string;
  timeline: string;
  email: string;
  phone: string;
}

const initialData: OnboardingData = {
  name: '',
  age: null,
  heightCm: null,
  weightKg: null,
  gender: '',
  activityLevel: '',
  sleepQuality: '',
  waterIntake: '',
  symptoms: [],
  medicalConditions: [],
  goals: [],
  targetWeight: null,
  dietPreferences: [],
  motivation: '',
  timeline: '',
  email: '',
  phone: '',
};

const STEPS = [
  'welcome',
  'gender',
  'name',
  'body',
  'activity',
  'sleep',
  'water',
  'symptoms',
  'medical',
  'goals',
  'targetWeight',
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
      case 'name':
        return data.name.trim().length >= 2;
      case 'body':
        return data.age !== null && data.heightCm !== null && data.weightKg !== null;
      case 'activity':
        return data.activityLevel !== '';
      case 'sleep':
        return data.sleepQuality !== '';
      case 'water':
        return data.waterIntake !== '';
      case 'symptoms':
        return data.symptoms.length > 0;
      case 'medical':
        return data.medicalConditions.length > 0;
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
      case 'name':
        return <StepName data={data} updateData={updateData} />;
      case 'body':
        return <StepBodyMetrics data={data} updateData={updateData} />;
      case 'activity':
        return <StepActivityLevel data={data} updateData={updateData} />;
      case 'sleep':
        return <StepSleepQuality data={data} updateData={updateData} />;
      case 'water':
        return <StepWaterIntake data={data} updateData={updateData} />;
      case 'symptoms':
        return <StepSymptoms data={data} updateData={updateData} />;
      case 'medical':
        return <StepMedicalConditions data={data} updateData={updateData} />;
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
    return 'Далее';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex flex-col">
      {/* Progress bar */}
      <div className="p-4 pt-safe">
        <Progress value={progress} className="h-2" />
        <p className="text-xs text-muted-foreground mt-2 text-center">
          {currentStep + 1} из {TOTAL_STEPS}
        </p>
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
