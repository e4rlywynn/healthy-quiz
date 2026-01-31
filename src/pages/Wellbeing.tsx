import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { 
  Heart, 
  Smile, 
  Frown, 
  Meh,
  Sun,
  Moon,
  CloudRain,
  Zap,
  Brain,
  Bed,
  Save
} from "lucide-react";
import { format } from "date-fns";
import { ru, enUS } from "date-fns/locale";

const Wellbeing = () => {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedMood, setSelectedMood] = useState<number>(3);
  const [energyLevel, setEnergyLevel] = useState([3]);
  const [stressLevel, setStressLevel] = useState([3]);
  const [sleepHours, setSleepHours] = useState([7]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const moodOptions = [
    { icon: Frown, label: t('wellbeing.moods.bad'), value: 1, color: "text-health-medicine", emoji: "😢" },
    { icon: Meh, label: t('wellbeing.moods.okay'), value: 2, color: "text-health-mood", emoji: "😕" },
    { icon: Smile, label: t('wellbeing.moods.normal'), value: 3, color: "text-health-community", emoji: "😐" },
    { icon: Smile, label: t('wellbeing.moods.good'), value: 4, color: "text-health-activity", emoji: "🙂" },
    { icon: Heart, label: t('wellbeing.moods.great'), value: 5, color: "text-health-medicine", emoji: "😊" },
  ];

  const symptomsList = [
    { key: 'headache', label: t('wellbeing.symptomsList.headache') },
    { key: 'fatigue', label: t('wellbeing.symptomsList.fatigue') },
    { key: 'anxiety', label: t('wellbeing.symptomsList.anxiety') },
    { key: 'insomnia', label: t('wellbeing.symptomsList.insomnia') },
    { key: 'backPain', label: t('wellbeing.symptomsList.backPain') },
    { key: 'nausea', label: t('wellbeing.symptomsList.nausea') },
    { key: 'weakness', label: t('wellbeing.symptomsList.weakness') },
    { key: 'dizziness', label: t('wellbeing.symptomsList.dizziness') },
  ];

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    const today = format(new Date(), 'yyyy-MM-dd');
    
    supabase.from('wellbeing_entries')
      .select('*')
      .eq('user_id', user.id)
      .eq('date', today)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setSelectedMood(data.mood || 3);
          setEnergyLevel([data.energy || 3]);
          setStressLevel([data.stress || 3]);
          setSleepHours([Number(data.sleep_hours) || 7]);
          setNotes(data.notes || '');
          const symptoms = data.symptoms as string[] | null;
          if (symptoms) setSelectedSymptoms(symptoms);
        }
        setLoading(false);
      });
  }, [user]);

  const toggleSymptom = (key: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(key) 
        ? prev.filter(s => s !== key)
        : [...prev, key]
    );
  };

  const handleSave = async () => {
    if (!user) { 
      toast({ title: t('medicine.signInRequired'), variant: 'destructive' }); 
      return; 
    }
    
    setSaving(true);
    const today = format(new Date(), 'yyyy-MM-dd');
    
    const { error } = await supabase.from('wellbeing_entries').upsert({
      user_id: user.id,
      date: today,
      mood: selectedMood,
      energy: energyLevel[0],
      stress: stressLevel[0],
      sleep_hours: sleepHours[0],
      notes,
      symptoms: selectedSymptoms
    }, { onConflict: 'user_id,date' });
    
    setSaving(false);
    
    if (error) {
      toast({ title: t('medicine.error'), description: error.message, variant: 'destructive' });
    } else {
      toast({ title: t('wellbeing.saved'), description: t('wellbeing.dataSaved') });
    }
  };

  const dateLocale = i18n.language === 'ru' ? ru : enUS;

  if (loading) {
    return (
      <PageLayout title={t('wellbeing.title')}>
        <div className="flex justify-center h-64 items-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"/>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title={t('wellbeing.title')}>
      <div className="space-y-6">
        {/* Today's Date */}
        <p className="text-sm text-muted-foreground text-center">
          {format(new Date(), 'd MMMM yyyy', { locale: dateLocale })}
        </p>

        {/* Mood Selection */}
        <Card className="p-5">
          <h3 className="font-display font-semibold text-foreground mb-4">{t('wellbeing.howDoYouFeel')}</h3>
          
          <div className="flex justify-between mb-2">
            {moodOptions.map((mood) => {
              const isSelected = selectedMood === mood.value;
              return (
                <button
                  key={mood.value}
                  onClick={() => setSelectedMood(mood.value)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                    isSelected 
                      ? "bg-primary/10 scale-110" 
                      : "hover:bg-secondary"
                  }`}
                >
                  <span className={`text-3xl ${isSelected ? '' : 'opacity-50'}`}>{mood.emoji}</span>
                  <span className={`text-xs ${isSelected ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                    {mood.label}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Energy Level */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-health-mood" />
              <span className="font-semibold text-foreground">{t('wellbeing.energyLevel')}</span>
            </div>
            <span className="text-sm font-medium text-foreground">{energyLevel[0]}/5</span>
          </div>
          <Slider 
            value={energyLevel} 
            onValueChange={setEnergyLevel}
            min={1}
            max={5}
            step={1}
            className="[&>span:first-child>span]:bg-health-mood"
          />
          <div className="flex justify-between mt-2">
            <Moon className="w-4 h-4 text-muted-foreground" />
            <Sun className="w-4 h-4 text-health-mood" />
          </div>
        </Card>

        {/* Stress Level */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-health-medicine" />
              <span className="font-semibold text-foreground">{t('wellbeing.stressLevel')}</span>
            </div>
            <span className="text-sm font-medium text-foreground">{stressLevel[0]}/5</span>
          </div>
          <Slider 
            value={stressLevel} 
            onValueChange={setStressLevel}
            min={1}
            max={5}
            step={1}
            className="[&>span:first-child>span]:bg-health-medicine"
          />
          <div className="flex justify-between mt-2">
            <Smile className="w-4 h-4 text-health-activity" />
            <CloudRain className="w-4 h-4 text-health-medicine" />
          </div>
        </Card>

        {/* Sleep */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bed className="w-5 h-5 text-health-doctor" />
              <span className="font-semibold text-foreground">{t('wellbeing.sleep')}</span>
            </div>
            <span className="text-sm font-medium text-foreground">{sleepHours[0]} {t('wellbeing.hours')}</span>
          </div>
          <Slider 
            value={sleepHours} 
            onValueChange={setSleepHours}
            min={1}
            max={12}
            step={0.5}
            className="[&>span:first-child>span]:bg-health-doctor"
          />
        </Card>

        {/* Symptoms */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">{t('wellbeing.symptoms')}</h3>
          <div className="flex flex-wrap gap-2">
            {symptomsList.map((symptom) => {
              const isActive = selectedSymptoms.includes(symptom.key);
              return (
                <Badge
                  key={symptom.key}
                  variant={isActive ? "default" : "outline"}
                  className={`cursor-pointer transition-all ${
                    isActive ? "bg-health-medicine hover:bg-health-medicine/90" : ""
                  }`}
                  onClick={() => toggleSymptom(symptom.key)}
                >
                  {symptom.label}
                </Badge>
              );
            })}
          </div>
        </div>

        {/* Notes */}
        <Card className="p-5">
          <h3 className="font-semibold text-foreground mb-3">{t('wellbeing.notes')}</h3>
          <Textarea 
            placeholder={t('wellbeing.notesPlaceholder')} 
            value={notes} 
            onChange={(e) => setNotes(e.target.value)} 
            rows={3}
          />
        </Card>

        {/* Save Button */}
        <Button 
          className="w-full" 
          size="lg" 
          onClick={handleSave} 
          disabled={saving}
        >
          <Save className="w-4 h-4 mr-2"/>
          {saving ? t('wellbeing.saving') : t('wellbeing.saveEntry')}
        </Button>
      </div>
    </PageLayout>
  );
};

export default Wellbeing;
