import { supabase } from '@/integrations/supabase/client';

// Generate a session ID for anonymous tracking
const getSessionId = (): string => {
  let sessionId = sessionStorage.getItem('analytics_session_id');
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem('analytics_session_id', sessionId);
  }
  return sessionId;
};

export type AnalyticsEvent =
  | 'page_visit'           // Посещение приложения
  | 'registration'         // Регистрация
  | 'phone_form_view'      // Просмотр формы с номером телефона
  | 'phone_entered'        // Номер телефона введён
  | 'paywall_view'         // Просмотр пейволла
  | 'paywall_subscribe'    // Подписка после пейволла
  | 'paywall_dismiss'      // Отказ от пейволла
  | 'quiz_step_view';      // Просмотр шага квиза

export const trackEvent = async (
  eventType: AnalyticsEvent,
  metadata: Record<string, unknown> = {}
) => {
  try {
    const sessionId = getSessionId();
    const { data: { user } } = await supabase.auth.getUser();

    await (supabase.from('analytics_events') as any).insert({
      event_type: eventType,
      session_id: sessionId,
      user_id: user?.id || null,
      metadata,
    });
  } catch (e) {
    // Silent fail — analytics should never break the app
    console.warn('Analytics tracking failed:', e);
  }
};
