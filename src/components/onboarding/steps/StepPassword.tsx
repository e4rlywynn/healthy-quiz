import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Lock, Eye, EyeOff, Shield } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepPasswordProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const StepPassword = ({ data, updateData }: StepPasswordProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const password = data.password || '';
  
  const getPasswordStrength = () => {
    if (password.length === 0) return null;
    if (password.length < 6) return { label: 'Слабый', color: 'bg-destructive', width: 25 };
    if (password.length < 8) return { label: 'Средний', color: 'bg-yellow-500', width: 50 };
    if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
      return { label: 'Сильный', color: 'bg-emerald-500', width: 100 };
    }
    return { label: 'Хороший', color: 'bg-primary', width: 75 };
  };

  const strength = getPasswordStrength();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="w-8 h-8 text-primary" />
        </div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Придумайте пароль
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Минимум 6 символов для защиты вашего аккаунта
        </p>

        <div className="space-y-4">
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => updateData({ password: e.target.value })}
              className="text-lg h-14 pl-12 pr-12"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {strength && (
            <div className="space-y-2">
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full ${strength.color} transition-all duration-300`}
                  style={{ width: `${strength.width}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Надёжность: {strength.label}
              </p>
            </div>
          )}

          <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground text-sm">Ваши данные защищены</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Мы используем шифрование для защиты вашей информации. Никто не получит доступ к вашим данным без пароля.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepPassword;
