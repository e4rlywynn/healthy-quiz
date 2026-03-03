import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { User, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { saveQuizAnswer } from '@/lib/quizAnswers';
import { useEffect } from 'react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepUserNameProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const QUESTION_EN = 'What is your name?';

const StepUserName = ({ data, updateData }: StepUserNameProps) => {
  const { t } = useTranslation();

  // Save name to quiz answers whenever it changes (debounced via effect)
  useEffect(() => {
    if (data.name?.trim()) {
      saveQuizAnswer(QUESTION_EN, data.name.trim());
    }
  }, [data.name]);

  const handleSkipName = (checked: boolean) => {
    if (checked) {
      updateData({ name: '', skipName: true });
    } else {
      updateData({ skipName: false });
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <User className="w-8 h-8 text-primary" />
        </div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quizSimplified.userName.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quizSimplified.userName.subtitle')}
        </p>

        <div className="space-y-4">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t('quizSimplified.userName.placeholder')}
              value={data.name}
              onChange={(e) => updateData({ name: e.target.value, skipName: false })}
              className="text-lg h-14 pl-12"
              disabled={data.skipName}
              autoFocus={!data.skipName}
            />
          </div>

          {/* Skip name checkbox */}
          <div className="flex items-center space-x-3">
            <Checkbox
              id="skip-name"
              checked={data.skipName || false}
              onCheckedChange={handleSkipName}
            />
            <label
              htmlFor="skip-name"
              className="text-sm text-muted-foreground cursor-pointer"
            >
              {t('quizSimplified.userName.skipOption')}
            </label>
          </div>

          {/* Privacy note */}
          <div className="bg-muted/50 rounded-xl p-4 border border-border/50">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
              <p className="text-xs text-muted-foreground">
                {t('quizSimplified.userName.privacyNote')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepUserName;
