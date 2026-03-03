import { useTranslation } from 'react-i18next';
import { useRegion } from '@/hooks/useRegion';
import { Sparkles, Check, Volume2, VolumeX, ChevronRight, Shield, Star, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { saveQuizAnswer } from '@/lib/quizAnswers';

interface StepShamanWelcomeProps {
  onStart: (jointGoal: string) => void;
  videoSrc?: string;
}

const JOINT_GOALS = [
  { id: 'reduce_pain', icon: '🎯', translationKey: 'reduce_pain', answerEn: 'Reduce daily pain' },
  { id: 'restore_mobility', icon: '🚶', translationKey: 'restore_mobility', answerEn: 'Restore mobility' },
  { id: 'reduce_stiffness', icon: '💪', translationKey: 'reduce_stiffness', answerEn: 'Reduce stiffness' },
];

const QUESTION_EN = 'What is your primary goal?';

const StepShamanWelcome = ({ onStart, videoSrc }: StepShamanWelcomeProps) => {
  const { t } = useTranslation();
  const { doctor } = useRegion();
  const [isMuted, setIsMuted] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleGoalSelect = (goalId: string) => {
    setSelectedGoal(goalId);
    const goal = JOINT_GOALS.find((g) => g.id === goalId);
    if (goal) {
      saveQuizAnswer(QUESTION_EN, goal.answerEn);
    }
    setTimeout(() => {
      onStart(goalId);
    }, 300);
  };

  return (
    <div className="flex-1 flex flex-col justify-center -mx-5 pt-10">
      {/* Hero Section with Video or Avatar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full"
      >
        {videoSrc ? (
          <div className="relative w-full aspect-[9/16] max-h-[28vh] bg-gradient-to-b from-primary/20 to-background overflow-hidden">
            <video
              ref={videoRef}
              src={videoSrc}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover"
            />
            <button
              onClick={toggleMute}
              className="absolute bottom-3 right-3 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors border border-white/20"
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
          </div>
        ) : (
          <div className="relative px-5 pt-4 pb-2">
            <div className="flex items-start gap-4">
              {/* Doctor Avatar with glow */}
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl animate-pulse" />
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-3 border-primary shadow-xl ring-4 ring-primary/20">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
              </div>
              {/* Doctor Info */}
              <div className="flex-1 pt-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                    {t('quizSimplified.shamanWelcome.expertBadge', 'Эксперт')}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <h3 className="font-bold text-foreground text-base">{doctor.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t('quizSimplified.shamanWelcome.doctorCredentials', '15+ лет опыта в восстановлении суставов')}
                </p>
              </div>
            </div>
          </div>
        )}
      </motion.div>

      <div className="flex-1 flex flex-col px-5">
        {/* Title & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="mb-5"
        >
          <h1 className="text-2xl font-bold text-foreground leading-tight mb-2">
            {t('quizSimplified.shamanWelcome.title')}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t('quizSimplified.shamanWelcome.selectGoalHint', 'Выберите вашу главную цель:')}
          </p>
        </motion.div>

        {/* Goal Options */}
        <div className="space-y-3 flex-1">
          {JOINT_GOALS.map((goal, index) => {
            const isSelected = selectedGoal === goal.id;
            return (
              <motion.button
                key={goal.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + index * 0.1, type: "spring", stiffness: 300, damping: 25 }}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleGoalSelect(goal.id)}
                className={cn(
                  'quiz-option w-full group',
                  isSelected && 'quiz-option-selected'
                )}
              >
                <div className={cn(
                  'quiz-option-icon',
                  isSelected && 'quiz-option-icon-selected'
                )}>
                  <span className="text-2xl">{goal.icon}</span>
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <h3 className="font-semibold text-foreground text-base mb-0.5">
                    {t(`quiz.jointGoals.${goal.translationKey}.label`)}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-snug">
                    {t(`quiz.jointGoals.${goal.translationKey}.description`)}
                  </p>
                </div>
                <div className={cn(
                  'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300',
                  isSelected 
                    ? 'bg-primary' 
                    : 'bg-secondary group-hover:bg-primary/20'
                )}>
                  {isSelected ? (
                    <Check className="w-4 h-4 text-primary-foreground" />
                  ) : (
                    <ChevronRight className={cn(
                      "w-4 h-4 transition-all duration-300",
                      "text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5"
                    )} />
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 pb-4 space-y-2"
        >
          <div className="flex items-center justify-center gap-4 text-[11px] text-muted-foreground/80">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-primary/60" />
              {t('quizSimplified.shamanWelcome.secure', 'Безопасно')}
            </span>
            <span className="text-border">•</span>
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-primary/60" />
              {t('quizSimplified.shamanWelcome.usersCount', '47 000+ клиентов')}
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground/60 text-center">
            {t('quizSimplified.shamanWelcome.duration')} · 🎬 {t('quizSimplified.videoHint')}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default StepShamanWelcome;
