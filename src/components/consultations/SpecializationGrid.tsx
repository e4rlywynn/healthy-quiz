import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { getSpecializationIcon, type Specialization, type Doctor } from '@/lib/consultationHelpers';

interface SpecializationGridProps {
  specializations: Specialization[];
  doctors: Doctor[];
  onSelect: (spec: Specialization) => void;
  getSpecDisplayName: (spec: Specialization) => string;
}

const SpecializationGrid = ({ specializations, doctors, onSelect, getSpecDisplayName }: SpecializationGridProps) => {
  const { t } = useTranslation();

  return (
    <div>
      <h3 className="font-display font-semibold text-foreground mb-3 px-1">{t('consultations.specializations')}</h3>
      <div className="flex flex-col gap-2">
        {specializations.map((spec) => {
          const doctorCount = doctors.filter(d => d.specialization_id === spec.id).length;
          const specIconData = getSpecializationIcon(spec.name);
          const IconComponent = specIconData?.icon;

          return (
            <Button
              key={spec.id}
              variant="outline"
              onClick={() => onSelect(spec)}
              className="flex items-center justify-between h-14 px-4 gap-3"
            >
              <div className="flex flex-col items-start text-left">
                <span className="text-sm font-medium">{getSpecDisplayName(spec)}</span>
                {doctorCount > 0 && (
                  <span className="text-xs text-muted-foreground">{doctorCount} {t('consultations.doctorsCount')}</span>
                )}
              </div>

              <div className="flex items-center justify-center w-10 h-10">
                {IconComponent ? (
                  <IconComponent className={`w-6 h-6 ${specIconData.color}`} />
                ) : (
                  <span className="text-2xl">{spec.icon}</span>
                )}
              </div>
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default SpecializationGrid;
