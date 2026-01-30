import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface OnboardingData {
  name: string | null;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  symptoms: string[];
  goals: string[];
  timeline: string | null;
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
            symptoms: (onboardingData.symptoms as string[]) || [],
            goals: (onboardingData.goals as string[]) || [],
            timeline: onboardingData.timeline,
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
