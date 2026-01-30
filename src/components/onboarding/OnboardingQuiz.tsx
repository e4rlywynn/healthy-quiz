import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import StepName from './steps/StepName';
import StepBodyMetrics from './steps/StepBodyMetrics';
import StepSymptoms from './steps/StepSymptoms';
import StepGoals from './steps/StepGoals';
import StepTimeline from './steps/StepTimeline';
import StepWelcome from './steps/StepWelcome';

export interface OnboardingData {
  name: string;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  symptoms: string[];
  goals: string[];
  timeline: string;
}

const initialData: OnboardingData = {
  name: '',
  age: null,
  heightCm: null,
  weightKg: null,
  symptoms: [],
  goals: [],
  timeline: '',
};

const TOTAL_STEPS = 6;

const OnboardingQuiz = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<OnboardingData>(initialData);

  const progress = ((currentStep + 1) / TOTAL_STEPS) * 100;

  const updateData = (updates: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: // Welcome
        return true;
      case 1: // Name
        return data.name.trim().length >= 2;
      case 2: // Body metrics
        return data.age !== null && data.heightCm !== null && data.weightKg !== null;
      case 3: // Symptoms
        return data.symptoms.length > 0;
      case 4: // Goals
        return data.goals.length > 0;
      case 5: // Timeline
        return data.timeline !== '';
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
    switch (currentStep) {
      case 0:
        return <StepWelcome />;
      case 1:
        return <StepName data={data} updateData={updateData} />;
      case 2:
        return <StepBodyMetrics data={data} updateData={updateData} />;
      case 3:
        return <StepSymptoms data={data} updateData={updateData} />;
      case 4:
        return <StepGoals data={data} updateData={updateData} />;
      case 5:
        return <StepTimeline data={data} updateData={updateData} />;
      default:
        return null;
    }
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
            {currentStep === TOTAL_STEPS - 1 ? 'Создать аккаунт' : 'Далее'}
            {currentStep < TOTAL_STEPS - 1 && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingQuiz;
