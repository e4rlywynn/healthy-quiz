import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Sparkles } from 'lucide-react';
import { useRegion } from '@/hooks/useRegion';

export default function CongelumPersonalBadge() {
  const { t } = useTranslation();
  const { doctor } = useRegion();

  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden mb-5"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border border-primary/20 p-3.5">
        <div className="flex items-center gap-3">
          <div className="relative flex-shrink-0">
            <img
              src={doctor.image}
              alt=""
              className="w-10 h-10 rounded-xl object-cover border-2 border-primary/30"
            />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
              <Sparkles className="w-2.5 h-2.5 text-primary-foreground" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold text-primary uppercase tracking-wide">
              {t('congelum.personalBadge.label', '🎯 Персональная рекомендация')}
            </p>
            <p className="text-xs text-muted-foreground leading-snug mt-0.5">
              {t('congelum.personalBadge.text', 'На основе вашего профиля и симптомов, мы подобрали оптимальное решение')}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
