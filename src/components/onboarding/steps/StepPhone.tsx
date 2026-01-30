import { Input } from '@/components/ui/input';
import { Phone, Truck } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepPhoneProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const StepPhone = ({ data, updateData }: StepPhoneProps) => {
  const formatPhone = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    
    // Format as +7 (XXX) XXX-XX-XX
    if (digits.length === 0) return '';
    if (digits.length <= 1) return `+${digits}`;
    if (digits.length <= 4) return `+${digits.slice(0, 1)} (${digits.slice(1)}`;
    if (digits.length <= 7) return `+${digits.slice(0, 1)} (${digits.slice(1, 4)}) ${digits.slice(4)}`;
    if (digits.length <= 9) return `+${digits.slice(0, 1)} (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    return `+${digits.slice(0, 1)} (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    updateData({ phone: formatted });
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Truck className="w-8 h-8 text-emerald-500" />
        </div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Доставим препараты на дом
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Укажите номер для связи по вопросам доставки назначенных лекарств
        </p>

        <div className="space-y-4">
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="tel"
              placeholder="+7 (999) 123-45-67"
              value={data.phone}
              onChange={handlePhoneChange}
              className="text-lg h-14 pl-12"
            />
          </div>

          <div className="bg-emerald-500/5 rounded-xl p-4 border border-emerald-500/20">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-emerald-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground text-sm">Бесплатная доставка</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Курьер свяжется с вами для уточнения адреса и удобного времени доставки
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Мы не передаём данные третьим лицам и используем их только для доставки
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepPhone;
