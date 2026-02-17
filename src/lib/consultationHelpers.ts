import { Heart, Brain, Bone, Stethoscope, Eye, Apple, Sparkles, Smile, type LucideIcon } from 'lucide-react';
import { getRegionalDoctorPhoto } from '@/lib/doctorPhotos';
import type { RegionCode } from '@/hooks/useRegion';

export interface Specialization {
  id: string;
  name: string;
  icon: string | null;
  description: string | null;
}

export interface Doctor {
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

export const getSpecializationIcon = (name: string): { icon: LucideIcon; color: string } | null => {
  const lowerName = name.toLowerCase();
  for (const key of Object.keys(specializationIcons)) {
    if (lowerName.includes(key)) {
      return specializationIcons[key];
    }
  }
  return null;
};

export const isFemale = (name: string, region: RegionCode): boolean => {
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

export const getDoctorPhoto = (name: string, index: number, region: RegionCode): string => {
  return getRegionalDoctorPhoto(region, isFemale(name, region), index, name);
};

export const ALLOWED_SPECS = ['терапевт', 'кардиолог', 'офтальмолог', 'диетолог', 'ортопед', 'эндокринолог',
  'therapist', 'cardiologist', 'ophthalmologist', 'nutritionist', 'orthopedist', 'endocrinologist'];
