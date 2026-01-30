import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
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
  ChevronRight,
  Plus,
  Calendar
} from "lucide-react";
import { useState } from "react";

const moodOptions = [
  { icon: Frown, label: "Плохо", value: 1, color: "text-health-medicine" },
  { icon: Meh, label: "Так себе", value: 2, color: "text-health-mood" },
  { icon: Smile, label: "Нормально", value: 3, color: "text-health-community" },
  { icon: Smile, label: "Хорошо", value: 4, color: "text-health-activity" },
  { icon: Heart, label: "Отлично", value: 5, color: "text-health-medicine" },
];

const symptoms = [
  { name: "Головная боль", active: false },
  { name: "Усталость", active: true },
  { name: "Тревожность", active: false },
  { name: "Бессонница", active: true },
  { name: "Боль в спине", active: false },
  { name: "Тошнота", active: false },
];

const weeklyMood = [
  { day: "Пн", mood: 4 },
  { day: "Вт", mood: 3 },
  { day: "Ср", mood: 5 },
  { day: "Чт", mood: 4 },
  { day: "Пт", mood: 3 },
  { day: "Сб", mood: 4 },
  { day: "Вс", mood: null },
];

const insights = [
  { 
    title: "Сон влияет на настроение", 
    description: "Когда вы спите 7+ часов, настроение улучшается на 40%",
    icon: Bed,
    color: "text-health-exercise"
  },
  { 
    title: "Активность помогает", 
    description: "В дни с 8К+ шагов тревожность ниже",
    icon: Zap,
    color: "text-health-activity"
  },
];

const journalEntries = [
  { date: "Вчера", preview: "Сегодня чувствую себя лучше, прогулка помогла...", mood: 4 },
  { date: "24 янв", preview: "Плохо спал, весь день усталость и рассеянность...", mood: 2 },
];

const Wellbeing = () => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [energyLevel, setEnergyLevel] = useState([50]);
  const [stressLevel, setStressLevel] = useState([30]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(["Усталость", "Бессонница"]);

  const toggleSymptom = (name: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(name) 
        ? prev.filter(s => s !== name)
        : [...prev, name]
    );
  };

  return (
    <PageLayout title="Самочувствие">
      <div className="space-y-6">
        {/* Today's Check-in */}
        <Card className="p-5">
          <h3 className="font-display font-semibold text-foreground mb-4">Как вы себя чувствуете?</h3>
          
          <div className="flex justify-between mb-6">
            {moodOptions.map((mood) => {
              const Icon = mood.icon;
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
                  <Icon className={`w-8 h-8 ${isSelected ? mood.color : "text-muted-foreground"}`} />
                  <span className={`text-xs ${isSelected ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                    {mood.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Energy Level */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-foreground">Уровень энергии</span>
              <span className="text-sm text-muted-foreground">{energyLevel[0]}%</span>
            </div>
            <Slider 
              value={energyLevel} 
              onValueChange={setEnergyLevel}
              max={100}
              step={10}
              className="[&>span:first-child>span]:bg-health-mood"
            />
            <div className="flex justify-between mt-1">
              <Moon className="w-4 h-4 text-muted-foreground" />
              <Sun className="w-4 h-4 text-health-mood" />
            </div>
          </div>

          {/* Stress Level */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-foreground">Уровень стресса</span>
              <span className="text-sm text-muted-foreground">{stressLevel[0]}%</span>
            </div>
            <Slider 
              value={stressLevel} 
              onValueChange={setStressLevel}
              max={100}
              step={10}
              className="[&>span:first-child>span]:bg-health-medicine"
            />
            <div className="flex justify-between mt-1">
              <Smile className="w-4 h-4 text-health-activity" />
              <CloudRain className="w-4 h-4 text-health-medicine" />
            </div>
          </div>

          <Button className="w-full">Сохранить запись</Button>
        </Card>

        {/* Symptoms Tracker */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">Симптомы</h3>
            <Button variant="ghost" size="sm" className="text-primary">
              <Plus className="w-4 h-4 mr-1" />
              Добавить
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {symptoms.map((symptom) => {
              const isActive = selectedSymptoms.includes(symptom.name);
              return (
                <Badge
                  key={symptom.name}
                  variant={isActive ? "default" : "outline"}
                  className={`cursor-pointer transition-all ${
                    isActive ? "bg-health-medicine hover:bg-health-medicine/90" : ""
                  }`}
                  onClick={() => toggleSymptom(symptom.name)}
                >
                  {symptom.name}
                </Badge>
              );
            })}
          </div>
        </div>

        {/* Weekly Mood Chart */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-foreground">Настроение за неделю</h3>
            <Button variant="ghost" size="sm" className="text-primary">
              <Calendar className="w-4 h-4 mr-1" />
              История
            </Button>
          </div>
          
          <div className="flex justify-between items-end h-24">
            {weeklyMood.map((day, idx) => {
              const height = day.mood ? (day.mood / 5) * 100 : 0;
              const isToday = idx === weeklyMood.length - 1;
              const moodColors = ["", "bg-health-medicine", "bg-health-mood", "bg-health-community", "bg-health-activity", "bg-health-medicine"];
              
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 px-1">
                  <div className="w-full flex flex-col justify-end h-16">
                    {day.mood ? (
                      <div 
                        className={`w-full rounded-lg ${moodColors[day.mood]}`}
                        style={{ height: `${height}%` }}
                      />
                    ) : (
                      <div className="w-full h-4 rounded-lg bg-secondary border-2 border-dashed border-muted-foreground/30" />
                    )}
                  </div>
                  <span className={`text-xs ${isToday ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                    {day.day}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* AI Insights */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Аналитика</h3>
          <div className="space-y-3">
            {insights.map((insight, idx) => {
              const Icon = insight.icon;
              return (
                <Card key={idx} className="p-4">
                  <div className="flex gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${insight.color}`} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{insight.title}</p>
                      <p className="text-xs text-muted-foreground">{insight.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Journal */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">Дневник</h3>
            <Button variant="ghost" size="sm" className="text-primary">
              <Plus className="w-4 h-4 mr-1" />
              Запись
            </Button>
          </div>
          
          <Card className="divide-y divide-border">
            {journalEntries.map((entry, idx) => {
              const MoodIcon = moodOptions[entry.mood - 1]?.icon || Meh;
              return (
                <button key={idx} className="w-full p-4 flex items-center justify-between text-left">
                  <div className="flex items-center gap-3 min-w-0">
                    <MoodIcon className={`w-5 h-5 flex-shrink-0 ${moodOptions[entry.mood - 1]?.color}`} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">{entry.date}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">{entry.preview}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                </button>
              );
            })}
          </Card>
        </div>
      </div>
    </PageLayout>
  );
};

export default Wellbeing;
