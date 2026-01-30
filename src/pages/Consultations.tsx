import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { 
  Video, 
  MessageCircle, 
  Phone,
  Star,
  Calendar,
  Search,
  User,
  ArrowLeft,
  ThumbsUp,
  Crown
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
  avatar_url: string | null;
}

interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  helpful: number;
}

// Male doctor photos from Unsplash
const malePhotos = [
  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&h=200&fit=crop&crop=face',
];

// Female doctor photos from Unsplash
const femalePhotos = [
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face',
];

// Russian female names typically end with 'а' or 'я'
const isFemale = (name: string): boolean => {
  const firstName = name.split(' ')[0];
  return firstName.endsWith('а') || firstName.endsWith('я');
};

const getDoctorPhoto = (name: string, index: number): string => {
  if (isFemale(name)) {
    return femalePhotos[index % femalePhotos.length];
  }
  return malePhotos[index % malePhotos.length];
};

// Mock reviews data
const mockReviews: Review[] = [
  {
    id: '1',
    author: 'Анна М.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    date: '2 дня назад',
    text: 'Прекрасный специалист! Очень внимательно выслушала все жалобы, назначила необходимые анализы. Рекомендую!',
    helpful: 12
  },
  {
    id: '2',
    author: 'Дмитрий К.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    date: '1 неделю назад',
    text: 'Обратился с болями в спине. Врач провёл осмотр, объяснил причину проблемы и назначил эффективное лечение. Уже через неделю почувствовал улучшение.',
    helpful: 8
  },
  {
    id: '3',
    author: 'Елена С.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 4,
    date: '2 недели назад',
    text: 'Хороший врач, но пришлось немного подождать. В целом консультацией довольна, все понятно объяснил.',
    helpful: 5
  },
  {
    id: '4',
    author: 'Михаил В.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    date: '3 недели назад',
    text: 'Отличный специалист! Помог разобраться с хронической проблемой, которую не могли решить другие врачи. Очень благодарен!',
    helpful: 15
  },
  {
    id: '5',
    author: 'Ольга П.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    date: '1 месяц назад',
    text: 'Записалась на онлайн-консультацию. Очень удобно! Врач подробно ответил на все вопросы, дал рекомендации по питанию и образу жизни.',
    helpful: 9
  }
];


const Consultations = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpec, setSelectedSpec] = useState<Specialization | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasSubscription, setHasSubscription] = useState(false);

  const fetchData = async () => {
    const [specsRes, docsRes] = await Promise.all([
      supabase.from('specializations').select('*').order('name'),
      supabase.from('doctors').select('*').order('name')
    ]);

    if (specsRes.data) setSpecializations(specsRes.data);
    if (docsRes.data) setDoctors(docsRes.data);
    setLoading(false);
  };

  const checkSubscription = async () => {
    if (!user) {
      setHasSubscription(false);
      return;
    }
    
    const { data } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .gt('expires_at', new Date().toISOString())
      .maybeSingle();
    
    setHasSubscription(!!data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    checkSubscription();
  }, [user]);

  const handleBookAppointment = async (doctorId: string) => {
    if (!user) {
      toast({ title: 'Ошибка', description: 'Войдите в систему для записи', variant: 'destructive' });
      return;
    }

    if (!hasSubscription) {
      navigate('/paywall');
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

  // Get doctor index for photo
  const getDoctorIndex = (doctorId: string): number => {
    return doctors.findIndex(d => d.id === doctorId);
  };

  // Doctor detail view
  if (selectedDoctor) {
    const doctorIndex = getDoctorIndex(selectedDoctor.id);
    const doctorPhoto = selectedDoctor.avatar_url || getDoctorPhoto(selectedDoctor.name, doctorIndex);
    
    return (
      <PageLayout title="Врач">
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setSelectedDoctor(null)} className="mb-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад
          </Button>

          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <Avatar className="w-20 h-20 rounded-2xl">
                <AvatarImage src={doctorPhoto} alt={selectedDoctor.name} className="object-cover" />
                <AvatarFallback className="rounded-2xl bg-secondary">
                  <User className="w-10 h-10 text-muted-foreground" />
                </AvatarFallback>
              </Avatar>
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
                <span className="text-muted-foreground">Доступ</span>
                {hasSubscription ? (
                  <Badge variant="default" className="bg-health-activity">Премиум</Badge>
                ) : (
                  <Badge variant="secondary" className="gap-1">
                    <Crown className="w-3 h-3" />
                    Требуется подписка
                  </Badge>
                )}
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

          {/* Reviews Section */}
          <div>
            <div className="flex items-center justify-between mb-4 px-1">
              <h3 className="font-display font-semibold text-foreground">Отзывы пациентов</h3>
              <span className="text-sm text-muted-foreground">{selectedDoctor.reviews_count} отзывов</span>
            </div>
            
            <div className="space-y-3">
              {mockReviews.map((review) => (
                <Card key={review.id} className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={review.avatar} alt={review.author} />
                      <AvatarFallback>{review.author[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-foreground">{review.author}</span>
                        <span className="text-xs text-muted-foreground">{review.date}</span>
                      </div>
                      <div className="flex items-center gap-0.5 mt-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3 h-3 ${i < review.rating ? 'fill-health-mood text-health-mood' : 'text-muted'}`} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{review.text}</p>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="h-7 text-xs">
                      <ThumbsUp className="w-3 h-3 mr-1" />
                      Полезно ({review.helpful})
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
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
              filteredDoctors.map((doctor, idx) => {
                const doctorPhoto = doctor.avatar_url || getDoctorPhoto(doctor.name, doctors.indexOf(doctor));
                return (
                  <Card 
                    key={doctor.id} 
                    className="p-4 cursor-pointer hover:border-primary/50 transition-colors"
                    onClick={() => setSelectedDoctor(doctor)}
                  >
                    <div className="flex gap-4">
                      <Avatar className="w-14 h-14 rounded-xl">
                        <AvatarImage src={doctorPhoto} alt={doctor.name} className="object-cover" />
                        <AvatarFallback className="rounded-xl bg-secondary">
                          <User className="w-6 h-6 text-muted-foreground" />
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-foreground">{doctor.name}</h4>
                            {doctor.is_online && (
                              <div className="w-2.5 h-2.5 bg-health-activity rounded-full" />
                            )}
                          </div>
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
                          <Badge variant="secondary" className="gap-1 text-xs">
                            <Crown className="w-3 h-3" />
                            Премиум
                          </Badge>
                          <Button size="sm">Записаться</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })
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
            {doctors.slice(0, 5).map((doctor, idx) => {
              const doctorPhoto = doctor.avatar_url || getDoctorPhoto(doctor.name, idx);
              return (
                <Card 
                  key={doctor.id} 
                  className="p-4 cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => setSelectedDoctor(doctor)}
                >
                    <div className="flex gap-4">
                      <Avatar className="w-14 h-14 rounded-xl">
                        <AvatarImage src={doctorPhoto} alt={doctor.name} className="object-cover" />
                        <AvatarFallback className="rounded-xl bg-secondary">
                          <User className="w-6 h-6 text-muted-foreground" />
                        </AvatarFallback>
                      </Avatar>
                    
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-foreground">{doctor.name}</h4>
                              {doctor.is_online && (
                                <div className="w-2.5 h-2.5 bg-health-activity rounded-full" />
                              )}
                            </div>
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
                        <Badge variant="secondary" className="gap-1 text-xs">
                          <Crown className="w-3 h-3" />
                          Премиум
                        </Badge>
                        <Button size="sm">Записаться</Button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Consultations;
