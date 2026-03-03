import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { MessageSquare, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { saveQuizAnswer } from '@/lib/quizAnswers';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepPersonalResultProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
  onContinue: () => void;
  onSkip: () => void;
}

const QUESTION_EN = 'What result do you want to achieve in 30 days?';

const StepPersonalResult = ({ data, updateData, onContinue, onSkip }: StepPersonalResultProps) => {
  const { t } = useTranslation();

  const handleContinue = () => {
    if (data.personalResult?.trim()) {
      saveQuizAnswer(QUESTION_EN, data.personalResult.trim());
    }
    onContinue();
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <MessageSquare className="w-8 h-8 text-primary" />
        </div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quizSimplified.personalResult.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quizSimplified.personalResult.subtitle')}
        </p>

        <div className="space-y-4">
          <Textarea
            placeholder={t('quizSimplified.personalResult.placeholder')}
            value={data.personalResult || ''}
            onChange={(e) => updateData({ personalResult: e.target.value })}
            className="min-h-[120px] text-base resize-none"
            autoFocus
          />

          <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-xs text-muted-foreground">
                {t('quizSimplified.personalResult.hint')}
              </p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <Button
            variant="outline"
            onClick={onSkip}
            className="flex-1 h-12 border-2 border-primary/30 text-primary font-semibold"
          >
            {t('quizSimplified.personalResult.skip')}
          </Button>
          <Button
            onClick={handleContinue}
            className="flex-1 btn-premium h-12"
          >
            {t('quizSimplified.personalResult.continue')}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StepPersonalResult;
