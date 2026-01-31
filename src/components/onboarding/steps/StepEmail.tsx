import { Input } from '@/components/ui/input';
import { Mail, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepEmailProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const StepEmail = ({ data, updateData }: StepEmailProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail className="w-8 h-8 text-primary" />
        </div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quiz.email.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quiz.email.subtitle')}
        </p>

        <div className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="email"
              placeholder={t('quiz.email.placeholder')}
              value={data.email}
              onChange={(e) => updateData({ email: e.target.value })}
              className="text-lg h-14 pl-12"
              autoFocus
            />
          </div>

          <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground text-sm">{t('quiz.email.benefits.title')}</h4>
                <ul className="text-xs text-muted-foreground mt-1 space-y-1">
                  <li>• {t('quiz.email.benefits.plan')}</li>
                  <li>• {t('quiz.email.benefits.recommendations')}</li>
                  <li>• {t('quiz.email.benefits.reminders')}</li>
                  <li>• {t('quiz.email.benefits.consultations')}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepEmail;