import { Input } from '@/components/ui/input';
import { Phone, UserCheck } from 'lucide-react';
import { useRegion } from '@/hooks/useRegion';
import { useTranslation } from 'react-i18next';
import { formatPhoneByRegion, getPhoneMask } from '@/lib/phoneMask';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepPhoneProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const StepPhone = ({ data, updateData }: StepPhoneProps) => {
  const { region } = useRegion();
  const { t } = useTranslation();
  const mask = getPhoneMask(region);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneByRegion(e.target.value, region);
    updateData({ phone: formatted });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <UserCheck className="w-8 h-8 text-primary" />
        </div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          {t('quizSimplified.phone.title')}
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          {t('quizSimplified.phone.subtitle')}
        </p>

        <div className="space-y-4">
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="tel"
              placeholder={mask.placeholder}
              value={data.phone}
              onChange={handlePhoneChange}
              className="text-lg h-14 pl-12"
            />
          </div>

          <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
            <div className="flex items-start gap-3">
              <UserCheck className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground text-sm">{t('quizSimplified.phone.managerTitle')}</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {t('quizSimplified.phone.managerDescription')}
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            {t('quizSimplified.phone.privacy')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepPhone;
