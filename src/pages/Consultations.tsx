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

// Specialization illustrations
import cardiologyImg from '@/assets/specializations/cardiology.png';
import neurologyImg from '@/assets/specializations/neurology.png';
import gastroImg from '@/assets/specializations/gastro.png';
import orthopedicsImg from '@/assets/specializations/orthopedics.png';
import therapistImg from '@/assets/specializations/therapist.png';
import dermatologyImg from '@/assets/specializations/dermatology.png';
import dietitianImg from '@/assets/specializations/dietitian.png';
import endocrinologyImg from '@/assets/specializations/endocrinology.png';
import ophthalmologyImg from '@/assets/specializations/ophthalmology.png';
import psychologyImg from '@/assets/specializations/psychology.png';

// Map specialization names to images
const specializationImages: Record<string, string> = {
  'кардиолог': cardiologyImg,
  'невролог': neurologyImg,
  'гастроэнтеролог': gastroImg,
  'ортопед': orthopedicsImg,
  'терапевт': therapistImg,
  'дерматолог': dermatologyImg,
  'диетолог': dietitianImg,
  'эндокринолог': endocrinologyImg,
  'офтальмолог': ophthalmologyImg,
  'психолог': psychologyImg,
};

const getSpecializationImage = (name: string): string | null => {
  const lowerName = name.toLowerCase();
  return specializationImages[lowerName] || null;
};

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

// Unique reviews pools by specialization type
const reviewsPool: Record<string, Review[]> = {
  cardiology: [
    { id: '1', author: 'Сергей Н.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: '3 дня назад', text: 'После обследования выявили проблему с давлением, которую не замечали другие врачи. Назначенное лечение помогло уже через неделю.', helpful: 18 },
    { id: '2', author: 'Людмила В.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 неделю назад', text: 'Очень внимательный кардиолог. Прошла полное обследование сердца, все объяснили понятным языком.', helpful: 14 },
    { id: '3', author: 'Павел К.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 4, date: '2 недели назад', text: 'Хороший специалист, помог разобраться с аритмией. Единственное — долго ждал результаты ЭКГ.', helpful: 7 },
    { id: '4', author: 'Марина Д.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face', rating: 5, date: '3 недели назад', text: 'Благодаря этому врачу вовремя обнаружили проблему с клапаном. Очень благодарна за профессионализм!', helpful: 22 },
    { id: '5', author: 'Олег Т.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 месяц назад', text: 'Отличный кардиолог! Помог подобрать препараты для контроля давления без побочных эффектов.', helpful: 11 }
  ],
  neurology: [
    { id: '1', author: 'Ирина С.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face', rating: 5, date: '2 дня назад', text: 'Мучилась мигренями годами, этот невролог наконец-то поставил правильный диагноз и подобрал лечение!', helpful: 25 },
    { id: '2', author: 'Андрей М.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: '5 дней назад', text: 'Обратился с болями в шее. Врач нашёл защемление нерва и назначил эффективную терапию.', helpful: 16 },
    { id: '3', author: 'Татьяна Л.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 4, date: '1 неделю назад', text: 'Грамотный специалист, хорошо разбирается в своей области. Рекомендую для сложных случаев.', helpful: 9 },
    { id: '4', author: 'Виктор П.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 5, date: '2 недели назад', text: 'Помог справиться с бессонницей, которая мучила меня полгода. Очень благодарен!', helpful: 13 },
    { id: '5', author: 'Елена К.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 месяц назад', text: 'Прекрасный невролог! Внимательно выслушал, провёл детальное обследование, все объяснил.', helpful: 19 }
  ],
  gastro: [
    { id: '1', author: 'Алексей Р.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face', rating: 5, date: '4 дня назад', text: 'Наконец-то нашёл причину болей в животе! Врач назначил гастроскопию и подобрал диету.', helpful: 21 },
    { id: '2', author: 'Наталья Ф.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 неделю назад', text: 'Долго страдала от гастрита. Этот гастроэнтеролог вылечил меня за 3 недели!', helpful: 17 },
    { id: '3', author: 'Денис В.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 4, date: '2 недели назад', text: 'Хороший врач, помог с проблемами пищеварения. Диета немного строгая, но результат есть.', helpful: 8 },
    { id: '4', author: 'Оксана М.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 5, date: '3 недели назад', text: 'Профессионал своего дела! Выявил хеликобактер и назначил правильное лечение.', helpful: 15 },
    { id: '5', author: 'Игорь Б.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 месяц назад', text: 'Обратился с изжогой, врач провёл обследование и подобрал эффективное лечение.', helpful: 12 }
  ],
  orthopedics: [
    { id: '1', author: 'Владимир С.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 5, date: '2 дня назад', text: 'Травмировал колено на тренировке. Ортопед быстро поставил диагноз и назначил реабилитацию.', helpful: 19 },
    { id: '2', author: 'Анна П.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 неделю назад', text: 'Мучилась с болями в спине. Врач назначил МРТ, нашёл грыжу и подобрал лечение без операции!', helpful: 24 },
    { id: '3', author: 'Кирилл Н.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 4, date: '10 дней назад', text: 'Хороший травматолог-ортопед. Помог восстановиться после перелома руки.', helpful: 10 },
    { id: '4', author: 'Светлана Г.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face', rating: 5, date: '3 недели назад', text: 'У ребёнка было плоскостопие, врач подобрал стельки и упражнения. Очень благодарна!', helpful: 16 },
    { id: '5', author: 'Роман Д.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 месяц назад', text: 'Профессиональный ортопед! Вылечил артроз тазобедренного сустава консервативными методами.', helpful: 21 }
  ],
  general: [
    { id: '1', author: 'Мария И.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 день назад', text: 'Замечательный врач! Очень внимательно выслушала, назначила все необходимые анализы.', helpful: 14 },
    { id: '2', author: 'Николай К.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: '4 дня назад', text: 'Обратился с простудой, врач назначил эффективное лечение. Уже через 3 дня чувствовал себя отлично!', helpful: 11 },
    { id: '3', author: 'Юлия Б.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 4, date: '1 неделю назад', text: 'Хороший терапевт, помог разобраться с общим недомоганием и направил к нужным специалистам.', helpful: 8 },
    { id: '4', author: 'Артём Ш.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 5, date: '2 недели назад', text: 'Прошёл профилактический осмотр. Врач очень тщательный, нашёл начальную стадию диабета.', helpful: 20 },
    { id: '5', author: 'Валентина С.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 месяц назад', text: 'Прекрасный специалист! Веду у этого врача всю семью, всегда довольны.', helpful: 17 }
  ]
};

// Get reviews based on doctor's specialization
const getReviewsForDoctor = (specId: string | null, specName: string): Review[] => {
  const name = specName.toLowerCase();
  if (name.includes('кардио')) return reviewsPool.cardiology;
  if (name.includes('невро')) return reviewsPool.neurology;
  if (name.includes('гастро')) return reviewsPool.gastro;
  if (name.includes('ортопед') || name.includes('травм')) return reviewsPool.orthopedics;
  return reviewsPool.general;
};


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
              {getReviewsForDoctor(selectedDoctor.specialization_id, getSpecName(selectedDoctor.specialization_id)).map((review) => (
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

        {/* Specializations - Neon Dark Cards */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Специальности</h3>
          <div className="flex flex-col gap-3">
            {specializations.map((spec, index) => {
              // Neon glow colors for each specialization
              const neonConfigs = [
                { glow: 'shadow-[0_0_15px_rgba(59,130,246,0.5)]', border: 'border-blue-500/50', accent: 'text-blue-400' },
                { glow: 'shadow-[0_0_15px_rgba(236,72,153,0.5)]', border: 'border-pink-500/50', accent: 'text-pink-400' },
                { glow: 'shadow-[0_0_15px_rgba(249,115,22,0.5)]', border: 'border-orange-500/50', accent: 'text-orange-400' },
                { glow: 'shadow-[0_0_15px_rgba(20,184,166,0.5)]', border: 'border-teal-500/50', accent: 'text-teal-400' },
                { glow: 'shadow-[0_0_15px_rgba(34,197,94,0.5)]', border: 'border-green-500/50', accent: 'text-green-400' },
                { glow: 'shadow-[0_0_15px_rgba(244,114,182,0.5)]', border: 'border-pink-400/50', accent: 'text-pink-300' },
                { glow: 'shadow-[0_0_15px_rgba(163,230,53,0.5)]', border: 'border-lime-500/50', accent: 'text-lime-400' },
                { glow: 'shadow-[0_0_15px_rgba(192,132,252,0.5)]', border: 'border-purple-500/50', accent: 'text-purple-400' },
                { glow: 'shadow-[0_0_15px_rgba(34,211,238,0.5)]', border: 'border-cyan-500/50', accent: 'text-cyan-400' },
                { glow: 'shadow-[0_0_15px_rgba(45,212,191,0.5)]', border: 'border-teal-400/50', accent: 'text-teal-300' },
              ];
              const config = neonConfigs[index % neonConfigs.length];
              const doctorCount = doctors.filter(d => d.specialization_id === spec.id).length;
              const specImage = getSpecializationImage(spec.name);
              
              return (
                <button
                  key={spec.id}
                  onClick={() => setSelectedSpec(spec)}
                  className={`
                    relative flex items-center justify-between
                    h-20 rounded-2xl overflow-hidden
                    bg-slate-900/80 dark:bg-slate-950/90
                    border ${config.border}
                    ${config.glow}
                    transition-all duration-300
                    hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]
                    active:scale-[0.99]
                  `}
                >
                  {/* Left side - Text */}
                  <div className="flex flex-col items-start text-left pl-5 z-10">
                    <span className={`text-sm font-semibold ${config.accent}`}>{spec.name}</span>
                    {doctorCount > 0 && (
                      <span className="text-xs text-slate-400 mt-0.5">{doctorCount} врачей</span>
                    )}
                  </div>
                  
                  {/* Right side - Neon Illustration */}
                  <div className="relative w-24 h-full flex items-center justify-center">
                    {specImage ? (
                      <img 
                        src={specImage} 
                        alt={spec.name} 
                        className="w-16 h-16 object-contain"
                      />
                    ) : (
                      <span className="text-3xl">{spec.icon}</span>
                    )}
                  </div>
                </button>
              );
            })}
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
