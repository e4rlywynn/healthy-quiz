import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Star, Crown, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Doctor } from '@/lib/consultationHelpers';

interface DoctorCardProps {
  doctor: Doctor;
  displayName: string;
  doctorPhoto: string;
  specName?: string;
  onClick: () => void;
}

const DoctorCard = ({ doctor, displayName, doctorPhoto, specName, onClick }: DoctorCardProps) => {
  const { t } = useTranslation();

  return (
    <Card
      className="p-4 cursor-pointer hover:border-primary/50 transition-colors"
      onClick={onClick}
    >
      <div className="flex gap-4">
        <Avatar className="w-14 h-14 rounded-xl">
          <AvatarImage src={doctorPhoto} alt={displayName} className="object-cover" />
          <AvatarFallback className="rounded-xl bg-secondary">
            <User className="w-6 h-6 text-muted-foreground" />
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-1">
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-medium text-foreground">{displayName}</h4>
                {doctor.is_online && (
                  <div className="w-2.5 h-2.5 bg-health-activity rounded-full" />
                )}
              </div>
              {specName && <p className="text-sm text-muted-foreground">{specName}</p>}
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-health-mood text-health-mood" />
              <span className="text-sm font-medium">{doctor.rating}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <span>{t('consultations.experience')} {doctor.experience_years} {t('consultations.years')}</span>
            <span>·</span>
            <span>{doctor.reviews_count} {t('consultations.reviews')}</span>
          </div>

          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="gap-1 text-xs">
              <Crown className="w-3 h-3" />
              {t('consultations.premium')}
            </Badge>
            <Button size="sm">{t('consultations.book')}</Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default DoctorCard;
