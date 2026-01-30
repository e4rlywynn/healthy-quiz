import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Pill, 
  Plus, 
  Clock, 
  Check, 
  Bell,
  Calendar,
  ChevronRight,
  AlertCircle
} from "lucide-react";
import { useState } from "react";

const todayMedications = [
  {
    id: 1,
    name: "Витамин D3",
    dosage: "2000 МЕ",
    time: "08:00",
    taken: true,
    instructions: "После еды",
    remaining: 24,
    total: 30,
  },
  {
    id: 2,
    name: "Омега-3",
    dosage: "1000 мг",
    time: "08:00",
    taken: true,
    instructions: "Во время еды",
    remaining: 18,
    total: 60,
  },
  {
    id: 3,
    name: "Магний B6",
    dosage: "2 таблетки",
    time: "14:00",
    taken: false,
    instructions: "После еды",
    remaining: 42,
    total: 60,
  },
  {
    id: 4,
    name: "Пробиотик",
    dosage: "1 капсула",
    time: "21:00",
    taken: false,
    instructions: "Перед сном",
    remaining: 12,
    total: 30,
  },
];

const upcomingRefills = [
  { name: "Пробиотик", daysLeft: 4, urgent: true },
  { name: "Витамин D3", daysLeft: 8, urgent: false },
];

const weeklyStats = [
  { day: "Пн", taken: 4, total: 4 },
  { day: "Вт", taken: 4, total: 4 },
  { day: "Ср", taken: 3, total: 4 },
  { day: "Чт", taken: 4, total: 4 },
  { day: "Пт", taken: 4, total: 4 },
  { day: "Сб", taken: 2, total: 4 },
  { day: "Вс", taken: 2, total: 4 },
];

const Medicine = () => {
  const [medications, setMedications] = useState(todayMedications);

  const toggleTaken = (id: number) => {
    setMedications(meds => 
      meds.map(med => 
        med.id === id ? { ...med, taken: !med.taken } : med
      )
    );
  };

  const takenCount = medications.filter(m => m.taken).length;
  const totalCount = medications.length;
  const progressPercent = (takenCount / totalCount) * 100;

  return (
    <PageLayout title="Приём лекарств">
      <div className="space-y-6">
        {/* Today's Progress */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-semibold text-foreground">Сегодня</h3>
            <span className="text-sm text-muted-foreground">
              {takenCount} из {totalCount} принято
            </span>
          </div>
          <Progress value={progressPercent} className="h-3 mb-2" />
          <p className="text-xs text-muted-foreground">
            {progressPercent === 100 
              ? "✓ Все лекарства приняты!" 
              : `Осталось принять: ${totalCount - takenCount}`
            }
          </p>
        </Card>

        {/* Refill Alerts */}
        {upcomingRefills.length > 0 && (
          <Card className="p-4 border-health-mood/30 bg-health-mood/5">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-4 h-4 text-health-mood" />
              <span className="text-sm font-medium text-foreground">Скоро закончатся</span>
            </div>
            <div className="space-y-2">
              {upcomingRefills.map((refill, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{refill.name}</span>
                  <Badge variant={refill.urgent ? "destructive" : "secondary"}>
                    {refill.daysLeft} дней
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Medication Schedule */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">Расписание</h3>
            <Button variant="ghost" size="sm" className="text-primary">
              <Calendar className="w-4 h-4 mr-1" />
              Календарь
            </Button>
          </div>
          
          <div className="space-y-3">
            {medications.map((med) => (
              <Card 
                key={med.id} 
                className={`p-4 transition-all ${
                  med.taken 
                    ? "bg-health-activity/5 border-health-activity/30" 
                    : "bg-card"
                }`}
              >
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => toggleTaken(med.id)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                      med.taken 
                        ? "bg-health-activity text-white" 
                        : "bg-secondary text-muted-foreground hover:bg-primary/10"
                    }`}
                  >
                    {med.taken ? <Check className="w-5 h-5" /> : <Pill className="w-5 h-5" />}
                  </button>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`font-medium ${med.taken ? "line-through text-muted-foreground" : "text-foreground"}`}>
                        {med.name}
                      </h4>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {med.time}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {med.dosage} · {med.instructions}
                    </p>
                    <div className="flex items-center gap-2">
                      <Progress value={(med.remaining / med.total) * 100} className="h-1.5 flex-1" />
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {med.remaining} шт.
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Weekly Stats */}
        <Card className="p-5">
          <h3 className="font-display font-semibold text-foreground mb-4">За неделю</h3>
          <div className="flex justify-between">
            {weeklyStats.map((day, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div className="flex flex-col gap-0.5">
                  {[...Array(day.total)].map((_, i) => (
                    <div 
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < day.taken ? "bg-health-activity" : "bg-secondary"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">{day.day}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Add Medication */}
        <Button className="w-full" size="lg">
          <Plus className="w-5 h-5 mr-2" />
          Добавить лекарство
        </Button>

        {/* Reminders Settings */}
        <Card className="p-4">
          <button className="w-full flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-health-medicine/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-health-medicine" />
              </div>
              <div className="text-left">
                <p className="font-medium text-foreground">Напоминания</p>
                <p className="text-sm text-muted-foreground">Настроить уведомления</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Medicine;
