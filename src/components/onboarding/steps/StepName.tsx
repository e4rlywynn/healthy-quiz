import { Input } from '@/components/ui/input';
import { User } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepNameProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

const StepName = ({ data, updateData }: StepNameProps) => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col justify-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <User className="w-8 h-8 text-primary" />
        </div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">
          Как вас зовут?
        </h2>
        
        <p className="text-muted-foreground text-center mb-8">
          Мы будем обращаться к вам по имени
        </p>

        <Input
          type="text"
          placeholder="Введите ваше имя"
          value={data.name}
          onChange={(e) => updateData({ name: e.target.value })}
          className="text-lg h-14 text-center"
          autoFocus
        />
      </div>
    </div>
  );
};

export default StepName;
