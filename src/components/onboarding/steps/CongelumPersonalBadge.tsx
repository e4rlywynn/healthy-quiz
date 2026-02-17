import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Sparkles, ShieldCheck, FlaskConical, Heart, Award, Stethoscope, Star, Zap, Target, Microscope, Leaf } from 'lucide-react';
import { useRegion } from '@/hooks/useRegion';

type BadgeVariant = 'default' | 'scientific' | 'emotional' | 'premium' | 'clinical' | 'before_after' | 'doctor' | 'ingredients' | 'bundle' | 'testimonial' | 'minimalist';

interface Props {
  variant?: BadgeVariant;
}

const variantConfig: Record<BadgeVariant, {
  icon: React.ElementType;
  gradient: string;
  border: string;
  label: string;
  text: string;
  iconBg: string;
}> = {
  default: {
    icon: Sparkles,
    gradient: 'from-primary/10 via-accent/10 to-primary/10',
    border: 'border-primary/20',
    iconBg: 'bg-primary',
    label: '🎯 Персональная рекомендация',
    text: 'На основе вашего профиля и симптомов, мы подобрали оптимальное решение',
  },
  scientific: {
    icon: FlaskConical,
    gradient: 'from-blue-500/10 via-indigo-500/8 to-blue-500/10',
    border: 'border-blue-500/20',
    iconBg: 'bg-blue-500',
    label: '🔬 Научно подобрано для вас',
    text: 'Алгоритм подбора учёл 12 параметров вашего здоровья для максимальной эффективности',
  },
  emotional: {
    icon: Heart,
    gradient: 'from-rose-500/10 via-pink-500/8 to-rose-500/10',
    border: 'border-rose-500/20',
    iconBg: 'bg-rose-500',
    label: '💝 Подобрано с заботой о вас',
    text: 'Мы проанализировали ваши ответы и нашли решение, которое изменит вашу жизнь',
  },
  premium: {
    icon: Award,
    gradient: 'from-amber-500/10 via-yellow-500/8 to-amber-500/10',
    border: 'border-amber-500/20',
    iconBg: 'bg-amber-500',
    label: '👑 Эксклюзивная рекомендация',
    text: 'Премиальное решение, подобранное индивидуально для вашего случая',
  },
  clinical: {
    icon: Microscope,
    gradient: 'from-teal-500/10 via-cyan-500/8 to-teal-500/10',
    border: 'border-teal-500/20',
    iconBg: 'bg-teal-500',
    label: '🏥 Клиническая рекомендация',
    text: 'Основано на клинических данных и результатах вашего профиля здоровья',
  },
  before_after: {
    icon: Zap,
    gradient: 'from-emerald-500/10 via-green-500/8 to-emerald-500/10',
    border: 'border-emerald-500/20',
    iconBg: 'bg-emerald-500',
    label: '⚡ Ваш путь к результату',
    text: 'По вашему профилю мы определили план трансформации с видимым результатом',
  },
  doctor: {
    icon: Stethoscope,
    gradient: 'from-violet-500/10 via-purple-500/8 to-violet-500/10',
    border: 'border-violet-500/20',
    iconBg: 'bg-violet-500',
    label: '👨‍⚕️ Рекомендация специалиста',
    text: 'Ваш профиль изучен — назначение сформировано на основе медицинских протоколов',
  },
  ingredients: {
    icon: Leaf,
    gradient: 'from-lime-500/10 via-green-500/8 to-lime-500/10',
    border: 'border-lime-500/20',
    iconBg: 'bg-lime-600',
    label: '🌿 Натуральный подбор',
    text: 'Состав адаптирован под ваши потребности — только проверенные компоненты',
  },
  bundle: {
    icon: Target,
    gradient: 'from-orange-500/10 via-amber-500/8 to-orange-500/10',
    border: 'border-orange-500/20',
    iconBg: 'bg-orange-500',
    label: '🎁 Специальное предложение для вас',
    text: 'На основе анализа мы подготовили выгодный комплект именно под ваш случай',
  },
  testimonial: {
    icon: Star,
    gradient: 'from-sky-500/10 via-blue-500/8 to-sky-500/10',
    border: 'border-sky-500/20',
    iconBg: 'bg-sky-500',
    label: '⭐ Проверено тысячами пациентов',
    text: 'Люди с похожим профилем уже достигли отличных результатов с этим решением',
  },
  minimalist: {
    icon: ShieldCheck,
    gradient: 'from-slate-500/10 via-gray-500/8 to-slate-500/10',
    border: 'border-slate-500/20',
    iconBg: 'bg-slate-600',
    label: '✅ Подобрано для вас',
    text: 'Простое и эффективное решение, рекомендованное по результатам анализа',
  },
};

export default function CongelumPersonalBadge({ variant = 'default' }: Props) {
  const { t } = useTranslation();
  const { doctor } = useRegion();
  const config = variantConfig[variant] || variantConfig.default;
  const Icon = config.icon;

  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden mb-5"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className={`bg-gradient-to-r ${config.gradient} border ${config.border} p-3.5`}>
        <div className="flex items-center gap-3">
          <div className="relative flex-shrink-0">
            <img
              src={doctor.image}
              alt=""
              className="w-10 h-10 rounded-xl object-cover border-2 border-background/50"
            />
            <div className={`absolute -top-1 -right-1 w-4 h-4 ${config.iconBg} rounded-full flex items-center justify-center`}>
              <Icon className="w-2.5 h-2.5 text-white" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold text-foreground/80 uppercase tracking-wide">
              {t(`congelum.personalBadge.${variant}.label`, config.label)}
            </p>
            <p className="text-xs text-muted-foreground leading-snug mt-0.5">
              {t(`congelum.personalBadge.${variant}.text`, config.text)}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
