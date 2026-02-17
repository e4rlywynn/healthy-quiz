import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '@/components/PageLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { useRegion } from '@/hooks/useRegion';
import { useTranslation } from 'react-i18next';
import { useSubscription } from '@/hooks/useSubscription';
import { useConsultationsData } from '@/hooks/useConsultationsData';
import { getDoctorPhoto, type Specialization, type Doctor } from '@/lib/consultationHelpers';
import { getReviewsForDoctor } from '@/lib/reviewTexts';
import DoctorCard from '@/components/consultations/DoctorCard';
import TicketsList from '@/components/consultations/TicketsList';
import SpecializationGrid from '@/components/consultations/SpecializationGrid';
import {
  MessageCircle,
  Star,
  Search,
  User,
  ArrowLeft,
  ThumbsUp,
  Crown,
} from 'lucide-react';

const Consultations = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region } = useRegion();
  const { hasSubscription } = useSubscription();
  const { specializations, doctors, myTickets, refetchTickets, loading, getRegionalDoctorName } = useConsultationsData();

  const [selectedSpec, setSelectedSpec] = useState<Specialization | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [showMyQuestions, setShowMyQuestions] = useState(false);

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

      const { error: msgError } = await supabase
        .from('ticket_messages')
        .insert({ ticket_id: ticketId, sender_role: 'user', content: questionText.trim() });
      if (msgError) throw msgError;

      setQuestionText('');
      toast({ title: t('consultations.booked'), description: t('consultations.bookedDescription') });
      setSelectedDoctor(null);
      refetchTickets();
    } catch (e: any) {
      console.error(e);
      toast({ title: t('consultations.error'), description: e.message, variant: 'destructive' });
    }
  };

  const filteredDoctors = selectedSpec
    ? doctors.filter(d => d.specialization_id === selectedSpec.id)
    : doctors.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()));

  if (loading) {
    return (
      <PageLayout title={t('consultations.title')}>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </PageLayout>
    );
  }

  // My Questions view
  if (showMyQuestions) {
    return (
      <PageLayout title={t('consultations.myQuestions')}>
        <TicketsList tickets={myTickets} onBack={() => setShowMyQuestions(false)} />
      </PageLayout>
    );
  }

  // Doctor detail view
  if (selectedDoctor) {
    const doctorIndex = doctors.findIndex(d => d.id === selectedDoctor.id);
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
                <Badge variant={selectedDoctor.is_online ? 'default' : 'secondary'}>
                  {selectedDoctor.is_online ? t('consultations.online') : t('consultations.offline')}
                </Badge>
              </div>
            </div>

            {selectedDoctor.bio && (
              <p className="text-sm text-muted-foreground mb-6">{selectedDoctor.bio}</p>
            )}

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

          {/* Reviews */}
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
                          <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-health-mood text-health-mood' : 'text-muted'}`} />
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
              filteredDoctors.map((doctor) => {
                const idx = doctors.indexOf(doctor);
                const displayName = getRegionalDoctorName(doctor.name, idx);
                const doctorPhoto = doctor.avatar_url || getDoctorPhoto(displayName, idx, region);
                return (
                  <DoctorCard
                    key={doctor.id}
                    doctor={doctor}
                    displayName={displayName}
                    doctorPhoto={doctorPhoto}
                    onClick={() => setSelectedDoctor(doctor)}
                  />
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
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={t('consultations.searchPlaceholder')}
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-3">
          <Button variant="outline" className="flex-row h-auto py-4 gap-3 justify-start px-4" onClick={() => setShowMyQuestions(true)}>
            <MessageCircle className="w-5 h-5 text-health-community" />
            <span className="text-sm font-medium">{t('consultations.chat')}</span>
          </Button>
        </div>

        <SpecializationGrid
          specializations={specializations}
          doctors={doctors}
          onSelect={setSelectedSpec}
          getSpecDisplayName={getSpecDisplayName}
        />

        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">{t('consultations.recommendedDoctors')}</h3>
          </div>
          <div className="space-y-3">
            {doctors.slice(0, 5).map((doctor, idx) => {
              const displayName = getRegionalDoctorName(doctor.name, idx);
              const doctorPhoto = doctor.avatar_url || getDoctorPhoto(displayName, idx, region);
              return (
                <DoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  displayName={displayName}
                  doctorPhoto={doctorPhoto}
                  specName={getSpecName(doctor.specialization_id)}
                  onClick={() => setSelectedDoctor(doctor)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Consultations;
