import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useRegion } from '@/hooks/useRegion';
import { ALLOWED_SPECS, isFemale, type Specialization, type Doctor } from '@/lib/consultationHelpers';

export const useConsultationsData = () => {
  const { user } = useAuth();
  const { doctorNames } = useRegion();

  const { data: specializations = [], isLoading: specsLoading } = useQuery({
    queryKey: ['specializations'],
    queryFn: async () => {
      const { data } = await supabase.from('specializations').select('*').order('name');
      return (data || []).filter((s: any) =>
        ALLOWED_SPECS.some(a => s.name.toLowerCase().includes(a))
      ) as Specialization[];
    },
    staleTime: 10 * 60 * 1000,
  });

  const { data: doctors = [], isLoading: docsLoading } = useQuery({
    queryKey: ['doctors'],
    queryFn: async () => {
      const { data } = await supabase.from('doctors').select('*').order('name');
      return (data || []) as Doctor[];
    },
    staleTime: 10 * 60 * 1000,
  });

  const { data: myTickets = [], refetch: refetchTickets } = useQuery({
    queryKey: ['my-tickets', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data: tickets } = await supabase
        .from('tickets')
        .select('id, doctor_id, status, created_at, updated_at, ticket_messages(content, sender_role, created_at)')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (!tickets) return [];

      return tickets.map((ticket: any) => {
        const doctor = doctors.find(d => d.id === ticket.doctor_id);
        const doctorIndex = doctors.indexOf(doctor!);
        const displayName = doctor ? getRegionalDoctorName(doctor.name, doctorIndex) : 'Врач';

        const messages = (ticket.ticket_messages || []).sort(
          (a: any, b: any) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        );
        const userMsg = messages.find((m: any) => m.sender_role === 'user');
        const doctorMsg = [...messages].reverse().find((m: any) => m.sender_role === 'doctor');

        return {
          id: ticket.id,
          doctor_name: displayName,
          question: userMsg?.content || '',
          created_at: ticket.created_at,
          answer: doctorMsg?.content || null,
        };
      });
    },
    enabled: !!user && doctors.length > 0,
    staleTime: 2 * 60 * 1000,
  });

  const getRegionalDoctorName = (originalName: string, index: number): string => {
    const isFemaleDoctor = isFemale(originalName, 'ru');
    const names = isFemaleDoctor ? doctorNames.female : doctorNames.male;
    return names[index % names.length];
  };

  return {
    specializations,
    doctors,
    myTickets,
    refetchTickets,
    loading: specsLoading || docsLoading,
    getRegionalDoctorName,
  };
};
