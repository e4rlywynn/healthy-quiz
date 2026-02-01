import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { useRegion } from '@/hooks/useRegion';
import { Sparkles, Check, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import { cn } from '@/lib/utils';

interface StepShamanWelcomeProps {
  onStart: (jointGoal: string) => void;
  videoSrc?: string;
}

const JOINT_GOALS = [
  { id: 'reduce_pain', icon: '🎯', translationKey: 'reduce_pain' },
  { id: 'restore_mobility', icon: '🚶', translationKey: 'restore_mobility' },
  { id: 'reduce_stiffness', icon: '💪', translationKey: 'reduce_stiffness' },
];

const StepShamanWelcome = ({ onStart, videoSrc }: StepShamanWelcomeProps) => {
  const { t } = useTranslation();
  const { doctor } = useRegion();
  const [isMuted, setIsMuted] = useState(true);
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
    // Auto-advance after selection with slight delay for visual feedback
    setTimeout(() => {
      onStart(goalId);
    }, 300);
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Video Banner (if provided) */}
      {videoSrc && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative w-full aspect-[9/16] max-h-[35vh] bg-black rounded-b-3xl overflow-hidden"
        >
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
            className="absolute bottom-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
        </motion.div>
      )}

      <div className={`flex-1 flex flex-col px-4 ${videoSrc ? 'pt-4' : 'pt-6'}`}>
        {/* Doctor Avatar + Intro - only show if no video */}
        {!videoSrc && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-3 mb-5"
          >
            <div className="relative">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/30 shadow-lg">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{doctor.name}</p>
              <p className="text-xs text-muted-foreground">{doctor.title}</p>
            </div>
          </motion.div>
        )}

        {/* Title */}
        <motion.h1
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-xl md:text-2xl font-bold text-foreground mb-2 leading-tight"
        >
          {t('quizSimplified.shamanWelcome.title')}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="text-sm text-muted-foreground mb-5"
        >
          {t('quiz.jointGoals.subtitle')}
        </motion.p>

        {/* Goal Options */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="space-y-3 flex-1"
        >
          {JOINT_GOALS.map((goal, index) => {
            const isSelected = selectedGoal === goal.id;
            return (
              <motion.button
                key={goal.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + index * 0.08 }}
                onClick={() => handleGoalSelect(goal.id)}
                className={cn(
                  'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                  isSelected
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20 scale-[1.02]'
                    : 'border-border/50 hover:border-primary/50 bg-card active:scale-[0.98]'
                )}
              >
                <span className="text-2xl">{goal.icon}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm">
                    {t(`quiz.jointGoals.${goal.translationKey}.label`)}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {t(`quiz.jointGoals.${goal.translationKey}.description`)}
                  </p>
                </div>
                {isSelected && (
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Duration hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs text-muted-foreground text-center mt-4 pb-4"
        >
          {t('quizSimplified.shamanWelcome.duration')}
        </motion.p>
      </div>
    </div>
  );
};

export default StepShamanWelcome;
