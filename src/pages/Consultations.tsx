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
import { useRegion, type RegionCode } from "@/hooks/useRegion";
import { useTranslation } from 'react-i18next';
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
  Crown,
  Heart,
  Brain,
  Bone,
  Stethoscope,
  Eye,
  Apple,
  Sparkles,
  Smile,
  type LucideIcon
} from "lucide-react";

// Icon mapping for specializations
const specializationIcons: Record<string, { icon: LucideIcon; color: string }> = {
  'кардиолог': { icon: Heart, color: 'text-rose-500' },
  'невролог': { icon: Brain, color: 'text-purple-500' },
  'гастроэнтеролог': { icon: Sparkles, color: 'text-orange-500' },
  'ортопед': { icon: Bone, color: 'text-teal-500' },
  'терапевт': { icon: Stethoscope, color: 'text-green-500' },
  'дерматолог': { icon: Sparkles, color: 'text-pink-500' },
  'диетолог': { icon: Apple, color: 'text-lime-500' },
  'эндокринолог': { icon: Sparkles, color: 'text-violet-500' },
  'офтальмолог': { icon: Eye, color: 'text-blue-500' },
  'психолог': { icon: Smile, color: 'text-cyan-500' },
  // English
  'cardiologist': { icon: Heart, color: 'text-rose-500' },
  'neurologist': { icon: Brain, color: 'text-purple-500' },
  'gastroenterologist': { icon: Sparkles, color: 'text-orange-500' },
  'orthopedist': { icon: Bone, color: 'text-teal-500' },
  'therapist': { icon: Stethoscope, color: 'text-green-500' },
  'dermatologist': { icon: Sparkles, color: 'text-pink-500' },
  'nutritionist': { icon: Apple, color: 'text-lime-500' },
  'endocrinologist': { icon: Sparkles, color: 'text-violet-500' },
  'ophthalmologist': { icon: Eye, color: 'text-blue-500' },
  'psychologist': { icon: Smile, color: 'text-cyan-500' },
};

const getSpecializationIcon = (name: string): { icon: LucideIcon; color: string } | null => {
  const lowerName = name.toLowerCase();
  for (const key of Object.keys(specializationIcons)) {
    if (lowerName.includes(key)) {
      return specializationIcons[key];
    }
  }
  return null;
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

// Check if name is female based on ending and region patterns
const isFemale = (name: string, region: RegionCode): boolean => {
  const firstName = name.split(' ')[0].replace('Dr.', '').replace('Dra.', '').trim();
  
  // Spanish/Portuguese: Dra. prefix indicates female
  if (name.includes('Dra.')) return true;
  
  // Russian names ending with а/я are typically female
  if (region === 'ru') {
    return firstName.endsWith('а') || firstName.endsWith('я');
  }
  
  // Common female names patterns
  const femalePatterns = ['María', 'Maria', 'Ana', 'Carmen', 'Isabel', 'Laura', 'Rosa', 'Patricia', 
    'Guadalupe', 'Teresa', 'Catarina', 'Inês', 'Sofia', 'Sabine', 'Andrea', 'Monika', 'Claudia', 
    'Petra', 'Marie', 'Sophie', 'Isabelle', 'Claire', 'Nathalie', 'Sarah', 'Emily', 'Jessica', 
    'Amanda', 'Rachel', 'Juliana', 'Fernanda', 'Camila', 'Beatriz', 'Yuki', 'Sakura', 'Mei', 'Min-Ji', 'Haruka'];
  
  return femalePatterns.some(pattern => firstName.includes(pattern));
};

const getDoctorPhoto = (name: string, index: number, region: RegionCode): string => {
  if (isFemale(name, region)) {
    return femalePhotos[index % femalePhotos.length];
  }
  return malePhotos[index % malePhotos.length];
};

// Regional reviews by category
const getRegionalReviews = (region: RegionCode, category: string): Review[] => {
  const reviewTemplates: Record<RegionCode, Record<string, Review[]>> = {
    ru: {
      cardiology: [
        { id: '1', author: 'Сергей Н.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: '3 дня назад', text: 'После обследования выявили проблему с давлением, которую не замечали другие врачи. Назначенное лечение помогло уже через неделю.', helpful: 18 },
        { id: '2', author: 'Людмила В.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 неделю назад', text: 'Очень внимательный кардиолог. Прошла полное обследование сердца, все объяснили понятным языком.', helpful: 14 },
        { id: '3', author: 'Павел К.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 4, date: '2 недели назад', text: 'Хороший специалист, помог разобраться с аритмией. Единственное — долго ждал результаты ЭКГ.', helpful: 7 },
      ],
      neurology: [
        { id: '1', author: 'Ирина С.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face', rating: 5, date: '2 дня назад', text: 'Мучилась мигренями годами, этот невролог наконец-то поставил правильный диагноз и подобрал лечение!', helpful: 25 },
        { id: '2', author: 'Андрей М.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: '5 дней назад', text: 'Обратился с болями в шее. Врач нашёл защемление нерва и назначил эффективную терапию.', helpful: 16 },
      ],
      general: [
        { id: '1', author: 'Мария И.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 день назад', text: 'Замечательный врач! Очень внимательно выслушала, назначила все необходимые анализы.', helpful: 14 },
        { id: '2', author: 'Николай К.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: '4 дня назад', text: 'Обратился с простудой, врач назначил эффективное лечение. Уже через 3 дня чувствовал себя отлично!', helpful: 11 },
      ],
    },
    en: {
      cardiology: [
        { id: '1', author: 'John S.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: '3 days ago', text: 'Found a blood pressure issue that other doctors missed. The treatment worked within a week.', helpful: 18 },
        { id: '2', author: 'Sarah M.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 week ago', text: 'Very attentive cardiologist. Complete heart exam, everything explained clearly.', helpful: 14 },
      ],
      neurology: [
        { id: '1', author: 'Emily K.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face', rating: 5, date: '2 days ago', text: 'Suffered from migraines for years, this neurologist finally gave me the right diagnosis and treatment!', helpful: 25 },
      ],
      general: [
        { id: '1', author: 'Michael R.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 day ago', text: 'Wonderful doctor! Very attentive, ordered all necessary tests.', helpful: 14 },
      ],
    },
    es: {
      cardiology: [
        { id: '1', author: 'Carlos G.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'hace 3 días', text: 'Encontró un problema de presión que otros médicos no detectaron. El tratamiento funcionó en una semana.', helpful: 18 },
        { id: '2', author: 'María L.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'hace 1 semana', text: 'Cardiólogo muy atento. Examen cardíaco completo, todo explicado claramente.', helpful: 14 },
      ],
      general: [
        { id: '1', author: 'Antonio R.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'hace 1 día', text: '¡Médico maravilloso! Muy atento, ordenó todas las pruebas necesarias.', helpful: 14 },
      ],
    },
    br: {
      cardiology: [
        { id: '1', author: 'João P.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'há 3 dias', text: 'Encontrou um problema de pressão que outros médicos não detectaram. O tratamento funcionou em uma semana.', helpful: 18 },
      ],
      general: [
        { id: '1', author: 'Ana C.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'há 1 dia', text: 'Médico maravilhoso! Muito atencioso, solicitou todos os exames necessários.', helpful: 14 },
      ],
    },
    mx: {
      cardiology: [
        { id: '1', author: 'Miguel Á.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'hace 3 días', text: 'Encontró un problema de presión que otros médicos no detectaron. ¡Excelente servicio!', helpful: 18 },
      ],
      general: [
        { id: '1', author: 'Guadalupe H.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'hace 1 día', text: '¡Médico increíble! Muy profesional y amable.', helpful: 14 },
      ],
    },
    pt: {
      cardiology: [
        { id: '1', author: 'Manuel S.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'há 3 dias', text: 'Encontrou um problema de pressão que outros médicos não detectaram. Excelente serviço!', helpful: 18 },
      ],
      general: [
        { id: '1', author: 'Teresa L.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'há 1 dia', text: 'Médico maravilhoso! Muito profissional e atencioso.', helpful: 14 },
      ],
    },
    de: {
      cardiology: [
        { id: '1', author: 'Thomas M.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'vor 3 Tagen', text: 'Ein Blutdruckproblem gefunden, das andere Ärzte übersehen haben. Exzellenter Service!', helpful: 18 },
      ],
      general: [
        { id: '1', author: 'Sabine K.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'vor 1 Tag', text: 'Wunderbarer Arzt! Sehr professionell und aufmerksam.', helpful: 14 },
      ],
    },
    fr: {
      cardiology: [
        { id: '1', author: 'Pierre D.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'il y a 3 jours', text: 'A trouvé un problème de tension que d\'autres médecins avaient manqué. Excellent service!', helpful: 18 },
      ],
      general: [
        { id: '1', author: 'Marie C.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 5, date: 'il y a 1 jour', text: 'Médecin merveilleux! Très professionnel et attentif.', helpful: 14 },
      ],
    },
    asia: {
      cardiology: [
        { id: '1', author: 'Kenji T.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', rating: 5, date: '3 days ago', text: 'Found a blood pressure issue that other doctors missed. Excellent service!', helpful: 18 },
      ],
      general: [
        { id: '1', author: 'Yuki S.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', rating: 5, date: '1 day ago', text: 'Wonderful doctor! Very professional and attentive.', helpful: 14 },
      ],
    },
  };

  const regionReviews = reviewTemplates[region] || reviewTemplates.en;
  return regionReviews[category] || regionReviews.general || [];
};

// Get reviews based on doctor's specialization
const getReviewsForDoctor = (specName: string, region: RegionCode): Review[] => {
  const name = specName.toLowerCase();
  if (name.includes('кардио') || name.includes('cardio')) return getRegionalReviews(region, 'cardiology');
  if (name.includes('невро') || name.includes('neuro')) return getRegionalReviews(region, 'neurology');
  return getRegionalReviews(region, 'general');
};

const Consultations = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region, doctorNames, reviewers } = useRegion();
  
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpec, setSelectedSpec] = useState<Specialization | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [hasSubscription, setHasSubscription] = useState(false);

  // Generate regional doctor names for display
  const getRegionalDoctorName = (originalName: string, index: number): string => {
    const isFemaleDoctor = isFemale(originalName, 'ru'); // Check original name
    const names = isFemaleDoctor ? doctorNames.female : doctorNames.male;
    return names[index % names.length];
  };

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
      toast({ title: t('consultations.error'), description: t('consultations.loginRequired'), variant: 'destructive' });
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
      toast({ title: t('consultations.error'), description: error.message, variant: 'destructive' });
    } else {
      toast({ title: t('consultations.booked'), description: t('consultations.bookedDescription') });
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
      <PageLayout title={t('consultations.title')}>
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
    const displayName = getRegionalDoctorName(selectedDoctor.name, doctorIndex);
    const doctorPhoto = selectedDoctor.avatar_url || getDoctorPhoto(displayName, doctorIndex, region);
    
    return (
      <PageLayout title={t('consultations.doctor')}>
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setSelectedDoctor(null)} className="mb-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('common.back')}
          </Button>

          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <Avatar className="w-20 h-20 rounded-2xl">
                <AvatarImage src={doctorPhoto} alt={displayName} className="object-cover" />
                <AvatarFallback className="rounded-2xl bg-secondary">
                  <User className="w-10 h-10 text-muted-foreground" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-bold text-foreground">{displayName}</h2>
                <p className="text-muted-foreground">{getSpecName(selectedDoctor.specialization_id)}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Star className="w-4 h-4 fill-health-mood text-health-mood" />
                  <span className="font-medium">{selectedDoctor.rating}</span>
                  <span className="text-muted-foreground text-sm">
                    ({selectedDoctor.reviews_count} {t('consultations.reviews')})
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">{t('consultations.experience')}</span>
                <span className="font-medium">{selectedDoctor.experience_years} {t('consultations.years')}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">{t('consultations.access')}</span>
                {hasSubscription ? (
                  <Badge variant="default" className="bg-health-activity">{t('consultations.premium')}</Badge>
                ) : (
                  <Badge variant="secondary" className="gap-1">
                    <Crown className="w-3 h-3" />
                    {t('consultations.subscriptionRequired')}
                  </Badge>
                )}
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">{t('consultations.status')}</span>
                <Badge variant={selectedDoctor.is_online ? "default" : "secondary"}>
                  {selectedDoctor.is_online ? t('consultations.online') : t('consultations.offline')}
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
              {t('consultations.bookAppointment')}
            </Button>
          </Card>

          {/* Reviews Section */}
          <div>
            <div className="flex items-center justify-between mb-4 px-1">
              <h3 className="font-display font-semibold text-foreground">{t('consultations.patientReviews')}</h3>
              <span className="text-sm text-muted-foreground">{selectedDoctor.reviews_count} {t('consultations.reviews')}</span>
            </div>
            
            <div className="space-y-3">
              {getReviewsForDoctor(getSpecName(selectedDoctor.specialization_id), region).map((review) => (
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
                      {t('consultations.helpful')} ({review.helpful})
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
            {t('common.back')}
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
                <p className="text-muted-foreground">{t('consultations.noDoctors')}</p>
              </Card>
            ) : (
              filteredDoctors.map((doctor, idx) => {
                const displayName = getRegionalDoctorName(doctor.name, doctors.indexOf(doctor));
                const doctorPhoto = doctor.avatar_url || getDoctorPhoto(displayName, doctors.indexOf(doctor), region);
                return (
                  <Card 
                    key={doctor.id} 
                    className="p-4 cursor-pointer hover:border-primary/50 transition-colors"
                    onClick={() => setSelectedDoctor(doctor)}
                  >
                    <div className="flex gap-4">
                      <Avatar className="w-14 h-14 rounded-xl">
                        <AvatarImage src={doctorPhoto} alt={displayName} className="object-cover" />
                        <AvatarFallback className="rounded-xl bg-secondary">
                          <User className="w-6 h-6 text-muted-foreground" />
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-foreground">{displayName}</h4>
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
                          <span>{t('consultations.experience')} {doctor.experience_years} {t('consultations.years')}</span>
                          <span>·</span>
                          <span>{doctor.reviews_count} {t('consultations.reviews')}</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="gap-1 text-xs">
                            <Crown className="w-3 h-3" />
                            {t('consultations.premium')}
                          </Badge>
                          <Button size="sm">{t('consultations.book')}</Button>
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
    <PageLayout title={t('consultations.title')}>
      <div className="space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder={t('consultations.searchPlaceholder')} 
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <Button variant="outline" className="flex-col h-auto py-4 gap-2">
            <Video className="w-5 h-5 text-health-doctor" />
            <span className="text-xs">{t('consultations.videoCall')}</span>
          </Button>
          <Button variant="outline" className="flex-col h-auto py-4 gap-2">
            <MessageCircle className="w-5 h-5 text-health-community" />
            <span className="text-xs">{t('consultations.chat')}</span>
          </Button>
          <Button variant="outline" className="flex-col h-auto py-4 gap-2">
            <Phone className="w-5 h-5 text-health-activity" />
            <span className="text-xs">{t('consultations.call')}</span>
          </Button>
        </div>

        {/* Specializations - Outline Button Style */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">{t('consultations.specializations')}</h3>
          <div className="flex flex-col gap-2">
            {specializations.map((spec) => {
              const doctorCount = doctors.filter(d => d.specialization_id === spec.id).length;
              const specIconData = getSpecializationIcon(spec.name);
              const IconComponent = specIconData?.icon;
              
              return (
                <Button
                  key={spec.id}
                  variant="outline"
                  onClick={() => setSelectedSpec(spec)}
                  className="flex items-center justify-between h-14 px-4 gap-3"
                >
                  {/* Left side - Text */}
                  <div className="flex flex-col items-start text-left">
                    <span className="text-sm font-medium">{spec.name}</span>
                    {doctorCount > 0 && (
                      <span className="text-xs text-muted-foreground">{doctorCount} {t('consultations.doctorsCount')}</span>
                    )}
                  </div>
                  
                  {/* Right side - Icon */}
                  <div className="flex items-center justify-center w-10 h-10">
                    {IconComponent ? (
                      <IconComponent className={`w-6 h-6 ${specIconData.color}`} />
                    ) : (
                      <span className="text-2xl">{spec.icon}</span>
                    )}
                  </div>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Recommended Doctors */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">{t('consultations.recommendedDoctors')}</h3>
          </div>
          
          <div className="space-y-3">
            {doctors.slice(0, 5).map((doctor, idx) => {
              const displayName = getRegionalDoctorName(doctor.name, idx);
              const doctorPhoto = doctor.avatar_url || getDoctorPhoto(displayName, idx, region);
              return (
                <Card 
                  key={doctor.id} 
                  className="p-4 cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => setSelectedDoctor(doctor)}
                >
                    <div className="flex gap-4">
                      <Avatar className="w-14 h-14 rounded-xl">
                        <AvatarImage src={doctorPhoto} alt={displayName} className="object-cover" />
                        <AvatarFallback className="rounded-xl bg-secondary">
                          <User className="w-6 h-6 text-muted-foreground" />
                        </AvatarFallback>
                      </Avatar>
                    
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-foreground">{displayName}</h4>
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
                        <span>{t('consultations.experience')} {doctor.experience_years} {t('consultations.years')}</span>
                        <span>·</span>
                        <span>{doctor.reviews_count} {t('consultations.reviews')}</span>
                      </div>
                      
                        <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="gap-1 text-xs">
                          <Crown className="w-3 h-3" />
                          {t('consultations.premium')}
                        </Badge>
                        <Button size="sm">{t('consultations.book')}</Button>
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
