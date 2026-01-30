import { useState, useEffect } from 'react';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { 
  Video, 
  MessageCircle, 
  Phone,
  Star,
  Clock,
  Calendar,
  Search,
  ChevronRight,
  User,
  ArrowLeft
} from "lucide-react";

interface Specialization {
  id: string;
  name: string;
  icon: string | null;
  description: string | null;
}

interface Doctor {
  id: string;
  name: string;
  specialization_id: string | null;
  experience_years: number | null;
  rating: number | null;
  reviews_count: number | null;
  price: number | null;
  bio: string | null;
  is_online: boolean | null;
}

const Consultations = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpec, setSelectedSpec] = useState<Specialization | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchData = async () => {
    const [specsRes, docsRes] = await Promise.all([
      supabase.from('specializations').select('*').order('name'),
      supabase.from('doctors').select('*').order('name')
    ]);

    if (specsRes.data) setSpecializations(specsRes.data);
    if (docsRes.data) setDoctors(docsRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleBookAppointment = async (doctorId: string) => {
    if (!user) {
      toast({ title: 'Ошибка', description: 'Войдите в систему для записи', variant: 'destructive' });
      return;
    }

    const scheduledAt = new Date();
    scheduledAt.setDate(scheduledAt.getDate() + 1);
    scheduledAt.setHours(10, 0, 0, 0);

    const { error } = await supabase.from('appointments').insert([{
      user_id: user.id,
      doctor_id: doctorId,
      scheduled_at: scheduledAt.toISOString(),
      type: 'video',
      status: 'scheduled'
    }]);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Записано!', description: 'Вы записаны на консультацию' });
      setSelectedDoctor(null);
    }
  };

  const filteredDoctors = selectedSpec
    ? doctors.filter(d => d.specialization_id === selectedSpec.id)
    : doctors.filter(d => 
        d.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const getSpecName = (specId: string | null) => {
    const spec = specializations.find(s => s.id === specId);
    return spec?.name || '';
  };

  if (loading) {
    return (
      <PageLayout title="Консультации">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </PageLayout>
    );
  }

  // Doctor detail view
  if (selectedDoctor) {
    return (
      <PageLayout title="Врач">
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setSelectedDoctor(null)} className="mb-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад
          </Button>

          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center">
                <User className="w-10 h-10 text-muted-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">{selectedDoctor.name}</h2>
                <p className="text-muted-foreground">{getSpecName(selectedDoctor.specialization_id)}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Star className="w-4 h-4 fill-health-mood text-health-mood" />
                  <span className="font-medium">{selectedDoctor.rating}</span>
                  <span className="text-muted-foreground text-sm">
                    ({selectedDoctor.reviews_count} отзывов)
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Стаж</span>
                <span className="font-medium">{selectedDoctor.experience_years} лет</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Стоимость</span>
                <span className="font-medium">{selectedDoctor.price} ₽</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Статус</span>
                <Badge variant={selectedDoctor.is_online ? "default" : "secondary"}>
                  {selectedDoctor.is_online ? "Онлайн" : "Оффлайн"}
                </Badge>
              </div>
            </div>

            {selectedDoctor.bio && (
              <p className="text-sm text-muted-foreground mb-6">{selectedDoctor.bio}</p>
            )}

            <Button 
              className="w-full" 
              size="lg"
              onClick={() => handleBookAppointment(selectedDoctor.id)}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Записаться на приём
            </Button>
          </Card>
        </div>
      </PageLayout>
    );
  }

  // Specialization doctors list
  if (selectedSpec) {
    return (
      <PageLayout title={selectedSpec.name}>
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setSelectedSpec(null)} className="mb-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад
          </Button>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">{selectedSpec.icon}</span>
            <div>
              <h2 className="text-xl font-bold text-foreground">{selectedSpec.name}</h2>
              <p className="text-sm text-muted-foreground">{selectedSpec.description}</p>
            </div>
          </div>

          <div className="space-y-3">
            {filteredDoctors.length === 0 ? (
              <Card className="p-6 text-center">
                <p className="text-muted-foreground">Нет врачей в этой специальности</p>
              </Card>
            ) : (
              filteredDoctors.map((doctor) => (
                <Card 
                  key={doctor.id} 
                  className="p-4 cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => setSelectedDoctor(doctor)}
                >
                  <div className="flex gap-4">
                    <div className="relative">
                      <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center">
                        <User className="w-6 h-6 text-muted-foreground" />
                      </div>
                      {doctor.is_online && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-health-activity rounded-full border-2 border-card" />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-medium text-foreground">{doctor.name}</h4>
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-health-mood text-health-mood" />
                          <span className="text-sm font-medium">{doctor.rating}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <span>Стаж {doctor.experience_years} лет</span>
                        <span>·</span>
                        <span>{doctor.reviews_count} отзывов</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">{doctor.price} ₽</span>
                        <Button size="sm">Записаться</Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </PageLayout>
    );
  }

  // Main view
  return (
    <PageLayout title="Консультации">
      <div className="space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Найти врача или специальность" 
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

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
              <Card 
                key={spec.id} 
                className="p-3 text-center hover:border-primary/50 cursor-pointer transition-colors"
                onClick={() => setSelectedSpec(spec)}
              >
                <span className="text-2xl mb-1 block">{spec.icon}</span>
                <p className="text-xs font-medium text-foreground">{spec.name}</p>
                <p className="text-xs text-muted-foreground">
                  {doctors.filter(d => d.specialization_id === spec.id).length} врачей
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Recommended Doctors */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">Рекомендуемые врачи</h3>
          </div>
          
          <div className="space-y-3">
            {doctors.slice(0, 5).map((doctor) => (
              <Card 
                key={doctor.id} 
                className="p-4 cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => setSelectedDoctor(doctor)}
              >
                <div className="flex gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center">
                      <User className="w-6 h-6 text-muted-foreground" />
                    </div>
                    {doctor.is_online && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-health-activity rounded-full border-2 border-card" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4 className="font-medium text-foreground">{doctor.name}</h4>
                        <p className="text-sm text-muted-foreground">{getSpecName(doctor.specialization_id)}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-health-mood text-health-mood" />
                        <span className="text-sm font-medium">{doctor.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <span>Стаж {doctor.experience_years} лет</span>
                      <span>·</span>
                      <span>{doctor.reviews_count} отзывов</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">{doctor.price} ₽</span>
                      <Button size="sm">Записаться</Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Consultations;
