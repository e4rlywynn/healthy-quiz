import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Clock, ChevronRight } from 'lucide-react';
import { useActivityTimer } from '@/hooks/useActivityTimer';
import { ActivityReminderPopup } from '@/components/ActivityReminderPopup';

export function ActivityTimer() {
  const { t } = useTranslation();
  const {
    formattedTime,
    isExpired,
    showReminder,
    currentActivity,
    dismissReminder,
    completeActivity
  } = useActivityTimer();

  // Calculate progress percentage (60 minutes = 100%)
  const totalSeconds = 60 * 60;
  const remainingSeconds = formattedTime.split(':').reduce((acc, val, idx) => {
    return acc + parseInt(val) * (idx === 0 ? 60 : 1);
  }, 0);
  const progress = ((totalSeconds - remainingSeconds) / totalSeconds) * 100;

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20"
      >
        <div className="relative">
          <Clock className="w-4 h-4 text-primary" />
          {isExpired && (
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="absolute -top-1 -right-1 w-2 h-2 bg-health-medicine rounded-full"
            />
          )}
        </div>
        
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-muted-foreground hidden sm:inline">
            {t('activityTimer.nextActivity')}
          </span>
          <span className={`text-sm font-mono font-bold ${isExpired ? 'text-health-medicine' : 'text-primary'}`}>
            {isExpired ? t('activityTimer.now') : formattedTime}
          </span>
        </div>

        {/* Progress indicator */}
        <div className="w-12 h-1 bg-secondary rounded-full overflow-hidden hidden sm:block">
          <motion.div 
            className="h-full bg-primary rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>

      <ActivityReminderPopup
        isOpen={showReminder}
        onDismiss={dismissReminder}
        onComplete={completeActivity}
        activity={currentActivity}
      />
    </>
  );
}
