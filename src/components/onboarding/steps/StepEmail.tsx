import { Input } from '@/components/ui/input';
import { Mail, Sparkles } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepEmailProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const StepEmail = ({ data, updateData }: StepEmailProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail className="w-8 h-8 text-primary" />
        </div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Ваш персональный план готов!
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Введите email, чтобы сохранить результаты и получить доступ к плану
        </p>

        <div className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="email"
              placeholder="your@email.com"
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
                <h4 className="font-medium text-foreground text-sm">Что вы получите:</h4>
                <ul className="text-xs text-muted-foreground mt-1 space-y-1">
                  <li>• Персональный план лечения</li>
                  <li>• Рекомендации по питанию и активности</li>
                  <li>• Напоминания о приёме лекарств</li>
                  <li>• Доступ к консультациям с врачами</li>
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
