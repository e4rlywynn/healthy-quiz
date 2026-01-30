import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Stethoscope, 
  Video, 
  MessageCircle, 
  Phone,
  Star,
  Clock,
  Calendar,
  Search,
  ChevronRight,
  User
} from "lucide-react";

const specializations = [
  { name: "Терапевт", icon: "🩺", available: 5 },
  { name: "Кардиолог", icon: "❤️", available: 3 },
  { name: "Невролог", icon: "🧠", available: 2 },
  { name: "Эндокринолог", icon: "🦋", available: 4 },
  { name: "Психолог", icon: "🧘", available: 8 },
  { name: "Диетолог", icon: "🥗", available: 6 },
];

const doctors = [
  {
    id: 1,
    name: "Елена Петрова",
    specialty: "Терапевт",
    experience: "15 лет",
    rating: 4.9,
    reviews: 234,
    price: 1500,
    nextSlot: "Сегодня, 14:00",
    avatar: null,
    online: true,
  },
  {
    id: 2,
    name: "Андрей Козлов",
    specialty: "Кардиолог",
    experience: "20 лет",
    rating: 4.8,
    reviews: 189,
    price: 2500,
    nextSlot: "Сегодня, 16:30",
    avatar: null,
    online: true,
  },
  {
    id: 3,
    name: "Мария Иванова",
    specialty: "Психолог",
    experience: "8 лет",
    rating: 5.0,
    reviews: 312,
    price: 2000,
    nextSlot: "Завтра, 10:00",
    avatar: null,
    online: false,
  },
];

const upcomingAppointments = [
  {
    id: 1,
    doctor: "Елена Петрова",
    specialty: "Терапевт",
    date: "25 января",
    time: "14:00",
    type: "video",
  },
];

const pastConsultations = [
  {
    id: 1,
    doctor: "Андрей Козлов",
    specialty: "Кардиолог",
    date: "20 января",
    summary: "Рекомендовано: контроль давления, ЭКГ через месяц",
  },
];

const Consultations = () => {
  return (
    <PageLayout title="Консультации">
      <div className="space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Найти врача или специальность" 
            className="pl-10"
          />
        </div>

        {/* Upcoming Appointment */}
        {upcomingAppointments.length > 0 && (
          <Card className="p-4 border-health-doctor/30 bg-health-doctor/5">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-health-doctor" />
              <span className="text-sm font-medium text-foreground">Ближайшая запись</span>
            </div>
            {upcomingAppointments.map((apt) => (
              <div key={apt.id} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">{apt.doctor}</p>
                  <p className="text-sm text-muted-foreground">
                    {apt.specialty} · {apt.date}, {apt.time}
                  </p>
                </div>
                <Button size="sm" className="bg-health-doctor hover:bg-health-doctor/90">
                  <Video className="w-4 h-4 mr-1" />
                  Войти
                </Button>
              </div>
            ))}
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <Button variant="outline" className="flex-col h-auto py-4 gap-2">
            <Video className="w-5 h-5 text-health-doctor" />
            <span className="text-xs">Видеозвонок</span>
          </Button>
          <Button variant="outline" className="flex-col h-auto py-4 gap-2">
            <MessageCircle className="w-5 h-5 text-health-community" />
            <span className="text-xs">Чат</span>
          </Button>
          <Button variant="outline" className="flex-col h-auto py-4 gap-2">
            <Phone className="w-5 h-5 text-health-activity" />
            <span className="text-xs">Звонок</span>
          </Button>
        </div>

        {/* Specializations */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Специальности</h3>
          <div className="grid grid-cols-3 gap-2">
            {specializations.map((spec) => (
              <Card key={spec.name} className="p-3 text-center hover:border-primary/50 cursor-pointer transition-colors">
                <span className="text-2xl mb-1 block">{spec.icon}</span>
                <p className="text-xs font-medium text-foreground">{spec.name}</p>
                <p className="text-xs text-muted-foreground">{spec.available} врачей</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Recommended Doctors */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">Рекомендуемые врачи</h3>
            <Button variant="ghost" size="sm" className="text-primary">
              Все
            </Button>
          </div>
          
          <div className="space-y-3">
            {doctors.map((doctor) => (
              <Card key={doctor.id} className="p-4">
                <div className="flex gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center">
                      <User className="w-6 h-6 text-muted-foreground" />
                    </div>
                    {doctor.online && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-health-activity rounded-full border-2 border-card" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4 className="font-medium text-foreground">{doctor.name}</h4>
                        <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-health-mood text-health-mood" />
                        <span className="text-sm font-medium">{doctor.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <span>Стаж {doctor.experience}</span>
                      <span>·</span>
                      <span>{doctor.reviews} отзывов</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-health-activity">
                        <Clock className="w-3 h-3" />
                        {doctor.nextSlot}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">{doctor.price} ₽</span>
                        <Button size="sm">Записаться</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Past Consultations */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">История</h3>
          <Card className="divide-y divide-border">
            {pastConsultations.map((cons) => (
              <button key={cons.id} className="w-full p-4 flex items-center justify-between text-left">
                <div>
                  <p className="font-medium text-foreground">{cons.doctor}</p>
                  <p className="text-sm text-muted-foreground">{cons.specialty} · {cons.date}</p>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{cons.summary}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              </button>
            ))}
          </Card>
        </div>
      </div>
    </PageLayout>
  );
};

export default Consultations;
