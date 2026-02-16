import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface OnboardingData {
  name: string | null;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  gender: string | null;
  activityLevel: string | null;
  sleepQuality: string | null;
  waterIntake: string | null;
  symptoms: string[];
  medicalConditions: string[];
  goals: string[];
  targetWeight: number | null;
  dietPreferences: string[];
  motivation: string | null;
  timeline: string | null;
  email: string | null;
  phone: string | null;
  jointGoal: string | null;
}

export const useOnboardingData = () => {
  const { user } = useAuth();
  const [data, setData] = useState<OnboardingData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) {
        setData(null);
        setLoading(false);
        return;
      }

      try {
        const { data: onboardingData, error } = await supabase
          .from('onboarding_data')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle();

        if (onboardingData && !error) {
          setData({
            name: onboardingData.name,
            age: onboardingData.age,
            heightCm: onboardingData.height_cm,
            weightKg: onboardingData.weight_kg,
            gender: onboardingData.gender,
            activityLevel: onboardingData.activity_level,
            sleepQuality: onboardingData.sleep_quality,
            waterIntake: onboardingData.water_intake,
            symptoms: (onboardingData.symptoms as string[]) || [],
            medicalConditions: (onboardingData.medical_conditions as string[]) || [],
            goals: (onboardingData.goals as string[]) || [],
            targetWeight: onboardingData.target_weight,
            dietPreferences: (onboardingData.diet_preferences as string[]) || [],
            motivation: onboardingData.motivation,
            timeline: onboardingData.timeline,
            email: onboardingData.email,
            phone: onboardingData.phone,
            jointGoal: onboardingData.joint_goal,
          });
        }
      } catch (error) {
        console.error('Failed to fetch onboarding data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  return { data, loading };
};
