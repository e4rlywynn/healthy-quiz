import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { ActivityTrackerTour } from "@/components/ActivityTrackerTour";
import { 
  Footprints, 
  Flame, 
  Clock, 
  Droplets,
  Target,
  Settings,
  Plus,
  Minus,
  Crown
} from "lucide-react";
import { format } from "date-fns";

interface ActivityGoals {
  id?: string;
  daily_steps: number;
  daily_calories: number;
  daily_active_minutes: number;
  daily_water_ml: number;
}

interface ActivityLog {
  id?: string;
  steps: number;
  calories: number;
  active_minutes: number;
  water_ml: number;
}

const defaultGoals: ActivityGoals = {
  daily_steps: 10000,
  daily_calories: 500,
  daily_active_minutes: 30,
  daily_water_ml: 2000
};

const ActivityTracker = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [goals, setGoals] = useState<ActivityGoals>(defaultGoals);
  const [todayLog, setTodayLog] = useState<ActivityLog>({ steps: 0, calories: 0, active_minutes: 0, water_ml: 0 });
  const [loading, setLoading] = useState(true);
  const [isGoalsDialogOpen, setIsGoalsDialogOpen] = useState(false);
  const [tempGoals, setTempGoals] = useState<ActivityGoals>(defaultGoals);
  const [hasSubscription, setHasSubscription] = useState(false);
  const [isActivityDialogOpen, setIsActivityDialogOpen] = useState(false);
  const [tempActivity, setTempActivity] = useState<ActivityLog>({ steps: 0, calories: 0, active_minutes: 0, water_ml: 0 });

  const fetchData = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    const today = format(new Date(), 'yyyy-MM-dd');

    const [goalsRes, logRes, subRes] = await Promise.all([
      supabase.from('activity_goals').select('*').eq('user_id', user.id).maybeSingle(),
      supabase.from('activity_logs').select('*').eq('user_id', user.id).eq('date', today).maybeSingle(),
      supabase.rpc('has_active_subscription', { _user_id: user.id })
    ]);

    if (goalsRes.data) {
      setGoals(goalsRes.data);
      setTempGoals(goalsRes.data);
    }
    if (logRes.data) {
      setTodayLog(logRes.data);
      setTempActivity(logRes.data);
    }
    setHasSubscription(subRes.data ?? false);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleSaveGoals = async () => {
    if (!user) return;

    const { error } = await supabase.from('activity_goals').upsert({
      user_id: user.id,
      ...tempGoals
    }, { onConflict: 'user_id' });

    if (error) {
      toast({ title: t('medicine.error'), description: error.message, variant: 'destructive' });
    } else {
      setGoals(tempGoals);
      toast({ title: t('medicine.saved'), description: t('medicine.goalsUpdated') });
      setIsGoalsDialogOpen(false);
    }
  };

  const updateTodayLog = async (field: 'steps' | 'calories' | 'active_minutes' | 'water_ml', delta: number) => {
    if (!user) return;

    const today = format(new Date(), 'yyyy-MM-dd');
    const currentValue = todayLog[field] || 0;
    const newValue = Math.max(0, currentValue + delta);
    const newLog = { ...todayLog, [field]: newValue };
    setTodayLog(newLog);

    const { error } = await supabase.from('activity_logs').upsert({
      user_id: user.id,
      date: today,
      ...newLog
    }, { onConflict: 'user_id,date' });

    if (error) {
      toast({ title: t('medicine.error'), description: error.message, variant: 'destructive' });
    }
  };

  const getProgress = (current: number, goal: number) => Math.min((current / goal) * 100, 100);

  const CircleProgress = ({ 
    value, 
    max, 
    color, 
    size = 140, 
    strokeWidth = 10 
  }: { 
    value: number; 
    max: number; 
    color: string; 
    size?: number; 
    strokeWidth?: number;
  }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const progress = Math.min(value / max, 1);
    const strokeDashoffset = circumference - progress * circumference;

    return (
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-secondary"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
    );
  };

  if (loading) {
    return (
      <PageLayout title={t('activity.title')}>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title={t('activity.title')}>
      <ActivityTrackerTour />
      <div className="space-y-6">
        {/* Goals Settings Button and Add Activity Button */}
        <div className="flex justify-between">
          <Dialog open={isActivityDialogOpen} onOpenChange={(open) => {
            setIsActivityDialogOpen(open);
            if (open) {
              setTempActivity({ ...todayLog });
            }
          }}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2" data-tour="add-activity">
                <Plus className="w-4 h-4" />
                {t('activity.addActivity')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('activity.recordActivity')}</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Footprints className="w-4 h-4" />
                    {t('activity.steps')}: {tempActivity.steps.toLocaleString()}
                  </Label>
                  <Slider
                    value={[tempActivity.steps]}
                    onValueChange={([val]) => setTempActivity({ ...tempActivity, steps: val })}
                    min={0}
                    max={30000}
                    step={500}
                  />
                </div>
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Flame className="w-4 h-4" />
                    {t('activity.calories')}: {tempActivity.calories} {t('activity.kcal')}
                  </Label>
                  <Slider
                    value={[tempActivity.calories]}
                    onValueChange={([val]) => setTempActivity({ ...tempActivity, calories: val })}
                    min={0}
                    max={2000}
                    step={50}
                  />
                </div>
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4" />
                    {t('activity.activeMinutes')}: {tempActivity.active_minutes} {t('activity.min')}
                  </Label>
                  <Slider
                    value={[tempActivity.active_minutes]}
                    onValueChange={([val]) => setTempActivity({ ...tempActivity, active_minutes: val })}
                    min={0}
                    max={180}
                    step={5}
                  />
                </div>
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Droplets className="w-4 h-4" />
                    {t('activity.water')}: {tempActivity.water_ml} {t('activity.ml')}
                  </Label>
                  <Slider
                    value={[tempActivity.water_ml]}
                    onValueChange={([val]) => setTempActivity({ ...tempActivity, water_ml: val })}
                    min={0}
                    max={5000}
                    step={250}
                  />
                </div>
                <Button 
                  onClick={() => {
                    setIsActivityDialogOpen(false);
                    navigate('/paywall');
                  }} 
                  className="w-full bg-gradient-to-r from-primary to-primary/80 gap-2"
                >
                  <Crown className="w-4 h-4" />
                  {t('activity.saveActivity')}
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  {t('activity.premiumRequired')}
                </p>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isGoalsDialogOpen} onOpenChange={setIsGoalsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" data-tour="goals-settings">
                <Settings className="w-4 h-4 mr-2" />
                {t('activity.goalSettings')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('activity.dailyGoals')}</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Footprints className="w-4 h-4" />
                    {t('activity.steps')}: {tempGoals.daily_steps.toLocaleString()}
                  </Label>
                  <Slider
                    value={[tempGoals.daily_steps]}
                    onValueChange={([val]) => setTempGoals({ ...tempGoals, daily_steps: val })}
                    min={1000}
                    max={30000}
                    step={1000}
                  />
                </div>
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Flame className="w-4 h-4" />
                    {t('activity.calories')}: {tempGoals.daily_calories} {t('activity.kcal')}
                  </Label>
                  <Slider
                    value={[tempGoals.daily_calories]}
                    onValueChange={([val]) => setTempGoals({ ...tempGoals, daily_calories: val })}
                    min={100}
                    max={2000}
                    step={50}
                  />
                </div>
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4" />
                    {t('activity.activeMinutes')}: {tempGoals.daily_active_minutes} {t('activity.min')}
                  </Label>
                  <Slider
                    value={[tempGoals.daily_active_minutes]}
                    onValueChange={([val]) => setTempGoals({ ...tempGoals, daily_active_minutes: val })}
                    min={10}
                    max={120}
                    step={5}
                  />
                </div>
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Droplets className="w-4 h-4" />
                    {t('activity.water')}: {tempGoals.daily_water_ml} {t('activity.ml')}
                  </Label>
                  <Slider
                    value={[tempGoals.daily_water_ml]}
                    onValueChange={([val]) => setTempGoals({ ...tempGoals, daily_water_ml: val })}
                    min={500}
                    max={5000}
                    step={250}
                  />
                </div>
                <Button onClick={handleSaveGoals} className="w-full">
                  {t('activity.saveGoals')}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Main Steps Card */}
        <Card className="p-6">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <CircleProgress 
                value={todayLog.steps} 
                max={goals.daily_steps} 
                color="hsl(var(--health-activity))" 
                size={160}
                strokeWidth={12}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Footprints className="w-6 h-6 text-health-activity mb-1" />
                <span className="text-3xl font-bold text-foreground">{todayLog.steps.toLocaleString()}</span>
                <span className="text-sm text-muted-foreground">{t('activity.of')} {goals.daily_steps.toLocaleString()}</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center gap-2">
            <Button size="sm" variant="outline" onClick={() => updateTodayLog('steps', 500)}>
              <Plus className="w-4 h-4 mr-1" />500
            </Button>
            <Button size="sm" variant="outline" onClick={() => updateTodayLog('steps', 1000)}>
              <Plus className="w-4 h-4 mr-1" />1000
            </Button>
            <Button size="sm" variant="outline" onClick={() => updateTodayLog('steps', 5000)}>
              <Plus className="w-4 h-4 mr-1" />5000
            </Button>
          </div>
        </Card>

        {/* Other Metrics */}
        <div className="grid grid-cols-3 gap-3">
          {/* Calories */}
          <Card className="p-4 text-center">
            <Flame className="w-5 h-5 text-health-mood mx-auto mb-2" />
            <p className="text-xl font-bold text-foreground">{todayLog.calories}</p>
            <p className="text-xs text-muted-foreground mb-2">/{goals.daily_calories} {t('activity.kcal')}</p>
            <div className="flex justify-center gap-1">
              <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => updateTodayLog('calories', -50)}>
                <Minus className="w-3 h-3" />
              </Button>
              <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => updateTodayLog('calories', 50)}>
                <Plus className="w-3 h-3" />
              </Button>
            </div>
          </Card>

          {/* Active Minutes */}
          <Card className="p-4 text-center">
            <Clock className="w-5 h-5 text-health-exercise mx-auto mb-2" />
            <p className="text-xl font-bold text-foreground">{todayLog.active_minutes}</p>
            <p className="text-xs text-muted-foreground mb-2">/{goals.daily_active_minutes} {t('activity.min')}</p>
            <div className="flex justify-center gap-1">
              <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => updateTodayLog('active_minutes', -5)}>
                <Minus className="w-3 h-3" />
              </Button>
              <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => updateTodayLog('active_minutes', 10)}>
                <Plus className="w-3 h-3" />
              </Button>
            </div>
          </Card>

          {/* Water */}
          <Card className="p-4 text-center">
            <Droplets className="w-5 h-5 text-health-doctor mx-auto mb-2" />
            <p className="text-xl font-bold text-foreground">{todayLog.water_ml}</p>
            <p className="text-xs text-muted-foreground mb-2">/{goals.daily_water_ml} {t('activity.ml')}</p>
            <div className="flex justify-center gap-1">
              <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => updateTodayLog('water_ml', -250)}>
                <Minus className="w-3 h-3" />
              </Button>
              <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => updateTodayLog('water_ml', 250)}>
                <Plus className="w-3 h-3" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Progress Summary */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-4 h-4 text-primary" />
            <h4 className="font-medium text-foreground">{t('activity.progressToGoals')}</h4>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">{t('activity.steps')}</span>
                <span className="text-foreground font-medium">{Math.round(getProgress(todayLog.steps, goals.daily_steps))}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-health-activity rounded-full transition-all"
                  style={{ width: `${getProgress(todayLog.steps, goals.daily_steps)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">{t('activity.calories')}</span>
                <span className="text-foreground font-medium">{Math.round(getProgress(todayLog.calories, goals.daily_calories))}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-health-mood rounded-full transition-all"
                  style={{ width: `${getProgress(todayLog.calories, goals.daily_calories)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">{t('activity.activeMinutes')}</span>
                <span className="text-foreground font-medium">{Math.round(getProgress(todayLog.active_minutes, goals.daily_active_minutes))}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-health-exercise rounded-full transition-all"
                  style={{ width: `${getProgress(todayLog.active_minutes, goals.daily_active_minutes)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">{t('activity.water')}</span>
                <span className="text-foreground font-medium">{Math.round(getProgress(todayLog.water_ml, goals.daily_water_ml))}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-health-doctor rounded-full transition-all"
                  style={{ width: `${getProgress(todayLog.water_ml, goals.daily_water_ml)}%` }}
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};

export default ActivityTracker;
