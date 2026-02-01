import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { useRegion } from '@/hooks/useRegion';
import { Sparkles, Star, Volume2, VolumeX, ArrowRight, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useRef } from 'react';

interface StepShamanWelcomeProps {
  onStart: () => void;
  videoSrc?: string;
}

const StepShamanWelcome = ({ onStart, videoSrc }: StepShamanWelcomeProps) => {
  const { t } = useTranslation();
  const { doctor } = useRegion();
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Video Banner (if provided) */}
      {videoSrc && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative w-full aspect-[9/16] max-h-[50vh] bg-black rounded-b-3xl overflow-hidden"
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
          {/* Mute/Unmute Button */}
          <button
            onClick={toggleMute}
            className="absolute bottom-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          {/* Gradient overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
        </motion.div>
      )}

      <div className={`flex-1 flex flex-col justify-center items-center text-center px-4 ${videoSrc ? 'pt-4' : ''}`}>
        {/* Shaman/Doctor Avatar - only show if no video */}
        {!videoSrc && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative mb-6"
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/30 shadow-xl shadow-primary/20">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          </motion.div>
        )}

        {/* Title */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: videoSrc ? 0 : 0.2, duration: 0.5 }}
          className="text-2xl md:text-3xl font-bold text-foreground mb-3 leading-tight"
        >
          {t('quizSimplified.shamanWelcome.title')}
        </motion.h1>

        {/* Subtitle with doctor name */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: videoSrc ? 0.1 : 0.3, duration: 0.5 }}
          className="text-muted-foreground mb-6 max-w-sm leading-relaxed"
        >
          {t('quizSimplified.shamanWelcome.subtitle', { doctorName: doctor.name })}
        </motion.p>

        {/* Benefits - compact version if video is shown */}
        {!videoSrc && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="w-full max-w-sm space-y-3 mb-8"
          >
            {['benefit1', 'benefit2', 'benefit3'].map((key, index) => (
              <div 
                key={key}
                className="flex items-center gap-3 bg-card/50 rounded-xl p-3 border border-border/50"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Star className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm text-foreground text-left">
                  {t(`quizSimplified.shamanWelcome.${key}`)}
                </span>
              </div>
            ))}
          </motion.div>
        )}

        {/* CTA Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: videoSrc ? 0.2 : 0.5, duration: 0.5 }}
          className="w-full max-w-sm"
        >
          <Button 
            onClick={onStart}
            size="lg"
            className="w-full btn-premium h-14 text-lg group"
          >
            {t('quizSimplified.shamanWelcome.startQuiz')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex items-center justify-center gap-2 mt-3 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <p className="text-xs">
              {t('quizSimplified.shamanWelcome.duration')}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StepShamanWelcome;
