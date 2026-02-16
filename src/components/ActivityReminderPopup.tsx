import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Droplets, Footprints, Apple, Dumbbell, Clock, ArrowRight, Bell, Pill, ClipboardList } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import type { ActivityType } from '@/hooks/useActivityTimer';

interface ActivityReminderPopupProps {
  isOpen: boolean;
  onDismiss: () => void;
  onComplete: (navigateTo?: string) => string | undefined;
  activity: {
    type: ActivityType;
    title: string;
    description: string;
    action: string;
    icon: string;
    route?: string;
  } | null;
}

const activityIcons: Record<ActivityType, typeof Droplets> = {
  water: Droplets,
  walk: Footprints,
  calories: Apple,
  exercise: Dumbbell,
  medication: Pill,
  plan: ClipboardList
};

const activityColors: Record<ActivityType, string> = {
  water: 'from-blue-500 to-cyan-400',
  walk: 'from-green-500 to-emerald-400',
  calories: 'from-orange-500 to-amber-400',
  exercise: 'from-purple-500 to-pink-400',
  medication: 'from-blue-600 to-indigo-500',
  plan: 'from-primary to-accent'
};

const activityBgColors: Record<ActivityType, string> = {
  water: 'bg-blue-500/10',
  walk: 'bg-green-500/10',
  calories: 'bg-orange-500/10',
  exercise: 'bg-purple-500/10',
  medication: 'bg-blue-600/10',
  plan: 'bg-primary/10'
};

const activityRoutes: Record<ActivityType, string> = {
  water: '/activity',
  walk: '/activity',
  calories: '/activity',
  exercise: '/exercises',
  medication: '/medicine',
  plan: '/my-plan'
};

export function ActivityReminderPopup({ 
  isOpen, 
  onDismiss, 
  onComplete, 
  activity 
}: ActivityReminderPopupProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  if (!activity) return null;

  const Icon = activityIcons[activity.type];
  const gradientColor = activityColors[activity.type];
  const bgColor = activityBgColors[activity.type];
  const route = activity.route || activityRoutes[activity.type];

  const handleComplete = () => {
    const targetRoute = onComplete(route);
    navigate(targetRoute || route);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onDismiss()}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden border-0 bg-transparent shadow-none [&>button]:hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-card rounded-3xl overflow-hidden shadow-2xl border border-border"
        >
          {/* Header with gradient */}
          <div className={`bg-gradient-to-r ${gradientColor} p-6 relative`}>
            <motion.div 
              className="absolute top-4 right-4"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <button
                onClick={onDismiss}
                className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4"
            >
              <span className="text-4xl">{activity.icon}</span>
            </motion.div>
            
            <div className="flex items-center justify-center gap-2 text-white/80 text-sm mb-2">
              <Bell className="w-4 h-4" />
              <span>{t('activityTimer.timeForActivity')}</span>
            </div>
            
            <h2 className="text-2xl font-bold text-white text-center">
              {activity.title}
            </h2>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            <p className="text-center text-muted-foreground leading-relaxed">
              {activity.description}
            </p>

            {/* Benefits */}
            <div className={`${bgColor} rounded-2xl p-4`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${gradientColor} flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">
                    {t('activityTimer.improveHealth')}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t('activityTimer.smallStepsBigResults')}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button 
                onClick={handleComplete}
                className={`w-full h-12 bg-gradient-to-r ${gradientColor} hover:opacity-90 transition-opacity text-white font-medium rounded-xl`}
              >
                {activity.action}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              
              <Button 
                variant="ghost" 
                onClick={onDismiss}
                className="w-full text-muted-foreground hover:text-foreground"
              >
                {t('activityTimer.remindLater')}
              </Button>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              {t('activityTimer.nextReminder')}
            </p>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
