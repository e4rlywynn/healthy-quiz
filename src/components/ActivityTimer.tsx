import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ChevronDown, Droplets, Footprints, Apple, Dumbbell, Bell, Calendar, Pill, ClipboardList } from 'lucide-react';
import { useActivityTimer, ActivityType } from '@/hooks/useActivityTimer';
import { ActivityReminderPopup } from '@/components/ActivityReminderPopup';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const activityIcons: Record<ActivityType, typeof Droplets> = {
  water: Droplets,
  walk: Footprints,
  calories: Apple,
  exercise: Dumbbell,
  medication: Pill,
  plan: ClipboardList,
};

const activityColors: Record<ActivityType, string> = {
  water: 'text-blue-500 bg-blue-500/10',
  walk: 'text-green-500 bg-green-500/10',
  calories: 'text-orange-500 bg-orange-500/10',
  exercise: 'text-purple-500 bg-purple-500/10',
  medication: 'text-blue-600 bg-blue-600/10',
  plan: 'text-primary bg-primary/10',
};

export function ActivityTimer() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const {
    formattedTime,
    isExpired,
    showReminder,
    currentActivity,
    dismissReminder,
    completeActivity,
    activities
  } = useActivityTimer();

  // Calculate progress percentage (60 minutes = 100%)
  const totalSeconds = 60 * 60;
  const remainingSeconds = formattedTime.split(':').reduce((acc, val, idx) => {
    return acc + parseInt(val) * (idx === 0 ? 60 : 1);
  }, 0);
  const progress = ((totalSeconds - remainingSeconds) / totalSeconds) * 100;

  // Get current activity index
  const storedIndex = localStorage.getItem('activity_reminder_index');
  const currentIndex = storedIndex ? parseInt(storedIndex, 10) : 0;
  
  // Build schedule - current activity is next, then rotate through others
  const schedule = activities.map((activity, idx) => {
    const position = (idx - currentIndex + activities.length) % activities.length;
    let timeUntil = '';
    
    if (position === 0) {
      timeUntil = formattedTime;
    } else {
      const minutesUntil = Math.floor(remainingSeconds / 60) + (position * 60);
      const hours = Math.floor(minutesUntil / 60);
      const mins = minutesUntil % 60;
      if (hours > 0) {
        timeUntil = t('activityTimer.schedule.hoursMinutes', { hours, minutes: mins });
      } else {
        timeUntil = t('activityTimer.schedule.minutes', { minutes: mins });
      }
    }
    
    return {
      ...activity,
      position,
      timeUntil,
      isNext: position === 0
    };
  }).sort((a, b) => a.position - b.position);

  return (
    <>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <motion.button 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors cursor-pointer"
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

            <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </motion.button>
        </PopoverTrigger>

        <PopoverContent 
          className="w-80 p-0 bg-card border border-border shadow-xl z-50" 
          align="end"
          sideOffset={8}
        >
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-foreground text-sm">
                {t('activityTimer.schedule.title')}
              </h3>
            </div>
            <p className="text-xs text-muted-foreground">
              {t('activityTimer.schedule.description')}
            </p>
          </div>

          <div className="p-2 space-y-1 max-h-80 overflow-y-auto">
            <AnimatePresence>
              {schedule.map((activity, index) => {
                const IconComponent = activityIcons[activity.type] || ClipboardList;
                const colorClass = activityColors[activity.type] || 'text-primary bg-primary/10';
                
                return (
                  <motion.div
                    key={activity.type}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                      activity.isNext 
                        ? 'bg-primary/10 border border-primary/30' 
                        : 'hover:bg-muted/50'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colorClass}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground text-sm truncate">
                          {activity.title}
                        </span>
                        {activity.isNext && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-primary text-primary-foreground">
                            {t('activityTimer.schedule.next')}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        {activity.description}
                      </p>
                    </div>
                    
                    <div className="text-right shrink-0">
                      <div className="flex items-center gap-1">
                        <Bell className="w-3 h-3 text-muted-foreground" />
                        <span className={`text-xs font-mono font-semibold ${
                          activity.isNext ? 'text-primary' : 'text-muted-foreground'
                        }`}>
                          {activity.isNext && isExpired ? t('activityTimer.now') : activity.timeUntil}
                        </span>
                      </div>
                      {activity.isNext && !isExpired && (
                        <span className="text-[10px] text-muted-foreground">
                          {t('activityTimer.schedule.remaining')}
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="p-3 border-t border-border bg-muted/30">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Bell className="w-3.5 h-3.5" />
              <span>{t('activityTimer.schedule.cycleInfo')}</span>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <ActivityReminderPopup
        isOpen={showReminder}
        onDismiss={dismissReminder}
        onComplete={completeActivity}
        activity={currentActivity}
      />
    </>
  );
}
