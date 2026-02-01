import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { Play, Volume2, VolumeX, Pause } from 'lucide-react';
import type { OnboardingData } from '../OnboardingQuiz';

interface StepPersonalVideoProps {
  data: OnboardingData;
  onContinue: () => void;
}

// Map quiz answers to video codes
const GOAL_MAP: Record<string, string> = {
  'reduce_pain': 'g1',
  'restore_mobility': 'g2', 
  'reduce_stiffness': 'g3',
};

const BARRIER_MAP: Record<string, string> = {
  'overweight_sedentary': 'b1',
  'heavy_work': 'b2',
  'injuries_arthritis': 'b3',
};

const PAIN_TIME_MAP: Record<string, string> = {
  'morning': 'p1',
  'evening': 'p2',
  'during_movement': 'p3',
};

function getVideoSrc(data: OnboardingData): string {
  const goal = GOAL_MAP[data.jointGoal] || 'g1';
  const barrier = BARRIER_MAP[data.movementLimitation] || 'b1';
  const painTime = PAIN_TIME_MAP[data.painTime] || 'p1';
  
  return `/videos/jorge_${goal}_${barrier}_${painTime}.mp4`;
}

export default function StepPersonalVideo({ data, onContinue }: StepPersonalVideoProps) {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showPlayButton, setShowPlayButton] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);

  const videoSrc = getVideoSrc(data);
  const userName = data.name?.trim() || '';

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVideoEnd = () => {
    setVideoEnded(true);
    setIsPlaying(false);
    // Auto-continue to next step after video ends
    setTimeout(() => {
      onContinue();
    }, 1500);
  };

  useEffect(() => {
    // Auto-play video when component mounts
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {
        // If autoplay fails, show play button
        setShowPlayButton(true);
        setIsPlaying(false);
      });
    }
  }, []);

  return (
    <div className="flex-1 flex flex-col">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-4"
      >
        <h1 className="text-xl md:text-2xl font-bold text-foreground mb-2">
          {userName 
            ? t('quiz.personalVideo.titleWithName', { name: userName })
            : t('quiz.personalVideo.title')
          }
        </h1>
        <p className="text-sm text-muted-foreground">
          {t('quiz.personalVideo.subtitle')}
        </p>
      </motion.div>

      {/* Video Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="relative flex-1 flex flex-col items-center justify-center"
      >
        <div className="relative w-full max-w-sm mx-auto aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl">
          <video
            ref={videoRef}
            src={videoSrc}
            className="w-full h-full object-cover"
            playsInline
            autoPlay
            muted
            onEnded={handleVideoEnd}
            onPlay={() => { setIsPlaying(true); setShowPlayButton(false); }}
            onPause={() => setIsPlaying(false)}
          />

          {/* Play button overlay - only shows if autoplay fails */}
          {showPlayButton && (
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.muted = true;
                  videoRef.current.play();
                  setIsPlaying(true);
                  setShowPlayButton(false);
                }
              }}
              className="absolute inset-0 flex items-center justify-center bg-black/40"
            >
              <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                <Play className="w-10 h-10 text-primary-foreground ml-1" fill="currentColor" />
              </div>
            </motion.button>
          )}

          {/* Video controls */}
          {!showPlayButton && (
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <button
                onClick={togglePlayPause}
                className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
                )}
              </button>
              
              <button
                onClick={toggleMute}
                className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>
          )}

          {/* Video ended overlay */}
          {videoEnded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-black/60"
            >
              <div className="text-center text-white">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-16 h-16 mx-auto mb-3 rounded-full bg-green-500 flex items-center justify-center"
                >
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <p className="font-semibold">{t('quiz.personalVideo.complete')}</p>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Skip/Continue button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-4 text-center"
      >
        <Button
          variant="ghost"
          onClick={onContinue}
          className="text-muted-foreground hover:text-foreground"
        >
          {t('quiz.personalVideo.skip')}
        </Button>
      </motion.div>
    </div>
  );
}
