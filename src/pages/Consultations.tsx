import { useState, useEffect } from 'react';
import { getConsultationAvatar, getConsultationReviewerName } from '@/lib/consultationAvatars';
import { getRegionalDoctorPhoto } from '@/lib/doctorPhotos';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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

// Check if name is female based on ending and region patterns
const isFemale = (name: string, region: RegionCode): boolean => {
  const firstName = name.split(' ')[0].replace('Dr.', '').replace('Dra.', '').trim();
  if (name.includes('Dra.')) return true;
  if (region === 'ru') {
    return firstName.endsWith('а') || firstName.endsWith('я');
  }
  const femalePatterns = ['María', 'Maria', 'Ana', 'Carmen', 'Isabel', 'Laura', 'Rosa', 'Patricia', 
    'Guadalupe', 'Teresa', 'Catarina', 'Inês', 'Sofia', 'Sabine', 'Andrea', 'Monika', 'Claudia', 
    'Petra', 'Marie', 'Sophie', 'Isabelle', 'Claire', 'Nathalie', 'Sarah', 'Emily', 'Jessica', 
    'Amanda', 'Rachel', 'Juliana', 'Fernanda', 'Camila', 'Beatriz', 'Yuki', 'Sakura', 'Mei', 'Min-Ji', 'Haruka'];
  return femalePatterns.some(pattern => firstName.includes(pattern));
};

const getDoctorPhoto = (name: string, index: number, region: RegionCode): string => {
  return getRegionalDoctorPhoto(region, isFemale(name, region), index, name);
};

// Regional reviews by category
// Map region to locale key for testimonial avatars
const regionToLocale: Record<RegionCode, string> = {
  ru: 'ru', en: 'en', es: 'es', br: 'pt', mx: 'es', pt: 'pt', de: 'de', fr: 'fr', asia: 'en',
};

// Review text templates per region and category
const reviewTexts: Record<RegionCode, Record<string, { text: string; date: string; rating: number; helpful: number }[]>> = {
  ru: {
    cardiology: [
      { text: 'После обследования выявили проблему с давлением, которую не замечали другие врачи. Назначенное лечение помогло уже через неделю.', date: '3 дня назад', rating: 5, helpful: 18 },
      { text: 'Очень внимательный кардиолог. Прошла полное обследование сердца, все объяснили понятным языком.', date: '1 неделю назад', rating: 5, helpful: 14 },
      { text: 'Хороший специалист, помог разобраться с аритмией. Единственное — долго ждал результаты ЭКГ.', date: '2 недели назад', rating: 4, helpful: 7 },
    ],
    neurology: [
      { text: 'Мучилась мигренями годами, этот невролог наконец-то поставил правильный диагноз и подобрал лечение!', date: '2 дня назад', rating: 5, helpful: 25 },
      { text: 'Обратился с болями в шее. Врач нашёл защемление нерва и назначил эффективную терапию.', date: '5 дней назад', rating: 5, helpful: 16 },
    ],
    general: [
      { text: 'Замечательный врач! Очень внимательно выслушала, назначила все необходимые анализы.', date: '1 день назад', rating: 5, helpful: 14 },
      { text: 'Обратился с простудой, врач назначил эффективное лечение. Уже через 3 дня чувствовал себя отлично!', date: '4 дня назад', rating: 5, helpful: 11 },
    ],
  },
  en: {
    cardiology: [
      { text: 'Found a blood pressure issue that other doctors missed. The treatment worked within a week.', date: '3 days ago', rating: 5, helpful: 18 },
      { text: 'Very attentive cardiologist. Complete heart exam, everything explained clearly.', date: '1 week ago', rating: 5, helpful: 14 },
    ],
    neurology: [
      { text: 'Suffered from migraines for years, this neurologist finally gave me the right diagnosis and treatment!', date: '2 days ago', rating: 5, helpful: 25 },
    ],
    general: [
      { text: 'Wonderful doctor! Very attentive, ordered all necessary tests.', date: '1 day ago', rating: 5, helpful: 14 },
    ],
  },
  es: {
    cardiology: [
      { text: 'Encontró un problema de presión que otros médicos no detectaron. El tratamiento funcionó en una semana.', date: 'hace 3 días', rating: 5, helpful: 18 },
      { text: 'Cardiólogo muy atento. Examen cardíaco completo, todo explicado claramente.', date: 'hace 1 semana', rating: 5, helpful: 14 },
    ],
    general: [
      { text: '¡Médico maravilloso! Muy atento, ordenó todas las pruebas necesarias.', date: 'hace 1 día', rating: 5, helpful: 14 },
    ],
  },
  br: {
    cardiology: [
      { text: 'Encontrou um problema de pressão que outros médicos não detectaram. O tratamento funcionou em uma semana.', date: 'há 3 dias', rating: 5, helpful: 18 },
    ],
    general: [
      { text: 'Médico maravilhoso! Muito atencioso, solicitou todos os exames necessários.', date: 'há 1 dia', rating: 5, helpful: 14 },
    ],
  },
  mx: {
    cardiology: [
      { text: 'Encontró un problema de presión que otros médicos no detectaron. ¡Excelente servicio!', date: 'hace 3 días', rating: 5, helpful: 18 },
    ],
    general: [
      { text: '¡Médico increíble! Muy profesional y amable.', date: 'hace 1 día', rating: 5, helpful: 14 },
    ],
  },
  pt: {
    cardiology: [
      { text: 'Encontrou um problema de pressão que outros médicos não detectaram. Excelente serviço!', date: 'há 3 dias', rating: 5, helpful: 18 },
    ],
    general: [
      { text: 'Médico maravilhoso! Muito profissional e atencioso.', date: 'há 1 dia', rating: 5, helpful: 14 },
    ],
  },
  de: {
    cardiology: [
      { text: 'Ein Blutdruckproblem gefunden, das andere Ärzte übersehen haben. Exzellenter Service!', date: 'vor 3 Tagen', rating: 5, helpful: 18 },
    ],
    general: [
      { text: 'Wunderbarer Arzt! Sehr professionell und aufmerksam.', date: 'vor 1 Tag', rating: 5, helpful: 14 },
    ],
  },
  fr: {
    cardiology: [
      { text: 'A trouvé un problème de tension que d\'autres médecins avaient manqué. Excellent service!', date: 'il y a 3 jours', rating: 5, helpful: 18 },
    ],
    general: [
      { text: 'Médecin merveilleux! Très professionnel et attentif.', date: 'il y a 1 jour', rating: 5, helpful: 14 },
    ],
  },
  asia: {
    cardiology: [
      { text: 'Found a blood pressure issue that other doctors missed. Excellent service!', date: '3 days ago', rating: 5, helpful: 18 },
    ],
    general: [
      { text: 'Wonderful doctor! Very professional and attentive.', date: '1 day ago', rating: 5, helpful: 14 },
    ],
  },
};

const getRegionalReviews = (region: RegionCode, category: string): Review[] => {
  const texts = reviewTexts[region] || reviewTexts.en;
  const categoryTexts = texts[category] || texts.general || [];
  const locale = regionToLocale[region] || 'en';

  return categoryTexts.map((t, i) => ({
    id: String(i + 1),
    author: getConsultationReviewerName(locale, i),
    avatar: getConsultationAvatar(locale, i),
    rating: t.rating,
    date: t.date,
    text: t.text,
    helpful: t.helpful,
  }));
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
  const [questionText, setQuestionText] = useState('');
  const [showMyQuestions, setShowMyQuestions] = useState(false);
  const [myQuestions, setMyQuestions] = useState<{id: string; doctor_name: string; question: string; created_at: string; answer: string | null}[]>([]);

  // Generate regional doctor names for display
  const getRegionalDoctorName = (originalName: string, index: number): string => {
    const isFemaleDoctor = isFemale(originalName, 'ru'); // Check original name
    const names = isFemaleDoctor ? doctorNames.female : doctorNames.male;
    return names[index % names.length];
  };

  // Only show these specializations for now
  const allowedSpecs = ['терапевт', 'кардиолог', 'офтальмолог', 'диетолог', 'ортопед', 'эндокринолог',
    'therapist', 'cardiologist', 'ophthalmologist', 'nutritionist', 'orthopedist', 'endocrinologist'];

  const fetchData = async () => {
    const [specsRes, docsRes] = await Promise.all([
      supabase.from('specializations').select('*').order('name'),
      supabase.from('doctors').select('*').order('name')
    ]);

    if (specsRes.data) {
      const filtered = specsRes.data.filter(s => 
        allowedSpecs.some(a => s.name.toLowerCase().includes(a))
      );
      setSpecializations(filtered);
    }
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

  const handleSendQuestion = async (doctorId: string) => {
    if (!user) {
      toast({ title: t('consultations.error'), description: t('consultations.loginRequired'), variant: 'destructive' });
      return;
    }

    if (!hasSubscription) {
      navigate('/paywall');
      return;
    }

    if (!questionText.trim()) return;

    try {
      // Check if there's already an open ticket with this doctor
      const { data: existingTicket } = await supabase
        .from('tickets')
        .select('id')
        .eq('user_id', user.id)
        .eq('doctor_id', doctorId)
        .eq('status', 'open')
        .maybeSingle();

      let ticketId: string;

      if (existingTicket) {
        ticketId = existingTicket.id;
      } else {
        const { data: newTicket, error: ticketError } = await supabase
          .from('tickets')
          .insert({ user_id: user.id, doctor_id: doctorId, status: 'open' })
          .select('id')
          .single();

        if (ticketError || !newTicket) throw ticketError;
        ticketId = newTicket.id;
      }

      // Add message to ticket
      const { error: msgError } = await supabase
        .from('ticket_messages')
        .insert({ ticket_id: ticketId, sender_role: 'user', content: questionText.trim() });

      if (msgError) throw msgError;

      setQuestionText('');
      toast({ title: t('consultations.booked'), description: t('consultations.bookedDescription') });
      setSelectedDoctor(null);
    } catch (e: any) {
      console.error(e);
      toast({ title: t('consultations.error'), description: e.message, variant: 'destructive' });
    }
  };

  // Load user tickets from DB
  const loadMyTickets = async () => {
    if (!user) return;
    const { data: tickets } = await supabase
      .from('tickets')
      .select('id, doctor_id, status, created_at, updated_at')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });

    if (!tickets) return;

    const ticketList: typeof myQuestions = [];
    for (const ticket of tickets) {
      const doctor = doctors.find(d => d.id === ticket.doctor_id);
      const doctorIndex = doctors.indexOf(doctor!);
      const displayName = doctor ? getRegionalDoctorName(doctor.name, doctorIndex) : 'Врач';

      const { data: messages } = await supabase
        .from('ticket_messages')
        .select('content, sender_role, created_at')
        .eq('ticket_id', ticket.id)
        .order('created_at', { ascending: true });

      const userMsg = messages?.find(m => m.sender_role === 'user');
      const doctorMsg = messages?.filter(m => m.sender_role === 'doctor').pop();

      ticketList.push({
        id: ticket.id,
        doctor_name: displayName,
        question: userMsg?.content || '',
        created_at: ticket.created_at,
        answer: doctorMsg?.content || null,
      });
    }
    setMyQuestions(ticketList);
  };

  useEffect(() => {
    if (user && doctors.length > 0) loadMyTickets();
  }, [user, doctors]);

  const filteredDoctors = selectedSpec
    ? doctors.filter(d => d.specialization_id === selectedSpec.id)
    : doctors.filter(d => 
        d.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const getSpecName = (specId: string | null) => {
    const spec = specializations.find(s => s.id === specId);
    if (!spec) return '';
    return t(`consultations.specs.${spec.name}`, spec.name);
  };

  const getSpecDescription = (spec: Specialization) => {
    return t(`consultations.specDesc.${spec.description}`, spec.description || '');
  };

  const getSpecDisplayName = (spec: Specialization) => {
    return t(`consultations.specs.${spec.name}`, spec.name);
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

  // My Questions view
  if (showMyQuestions) {
    return (
      <PageLayout title={t('consultations.myQuestions')}>
        <div className="space-y-4">
          <Button variant="ghost" onClick={() => setShowMyQuestions(false)} className="mb-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('common.back')}
          </Button>

          {myQuestions.length === 0 ? (
            <Card className="p-6 text-center">
              <MessageCircle className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">{t('consultations.noQuestions')}</p>
            </Card>
          ) : (
            myQuestions.map((q) => (
              <Card key={q.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">{new Date(q.created_at).toLocaleDateString()}</p>
                    <p className="text-xs text-primary font-medium">{q.doctor_name}</p>
                  </div>
                </div>
                <p className="text-sm text-foreground font-medium">{q.question}</p>
                {q.answer ? (
                  <div className="bg-primary/5 rounded-lg p-3 border border-primary/10">
                    <p className="text-xs text-primary font-medium mb-1">{t('consultations.doctor')}</p>
                    <p className="text-sm text-foreground">{q.answer}</p>
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground italic">{t('consultations.questionSent')}</p>
                )}
              </Card>
            ))
          )}
        </div>
      </PageLayout>
    );
  }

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

            {/* Message form instead of booking */}
            <div className="space-y-3">
              <Textarea
                placeholder={t('consultations.yourQuestion')}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                className="min-h-[80px]"
              />
              <Button 
                className="w-full" 
                size="lg"
                onClick={() => handleSendQuestion(selectedDoctor.id)}
                disabled={!questionText.trim()}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                {t('consultations.sendQuestion')}
              </Button>
            </div>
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
      <PageLayout title={getSpecDisplayName(selectedSpec)}>
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setSelectedSpec(null)} className="mb-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('common.back')}
          </Button>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">{selectedSpec.icon}</span>
            <div>
              <h2 className="text-xl font-bold text-foreground">{getSpecDisplayName(selectedSpec)}</h2>
              <p className="text-sm text-muted-foreground">{getSpecDescription(selectedSpec)}</p>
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
        <div className="grid grid-cols-1 gap-3">
          <Button variant="outline" className="flex-row h-auto py-4 gap-3 justify-start px-4" onClick={() => setShowMyQuestions(true)}>
            <MessageCircle className="w-5 h-5 text-health-community" />
            <span className="text-sm font-medium">{t('consultations.chat')}</span>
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
                    <span className="text-sm font-medium">{getSpecDisplayName(spec)}</span>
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
