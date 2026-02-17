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

// Cache user ID to avoid calling getUser() on every event
let cachedUserId: string | null = null;
let userIdResolved = false;

const getCachedUserId = async (): Promise<string | null> => {
  if (userIdResolved) return cachedUserId;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    cachedUserId = session?.user?.id ?? null;
    userIdResolved = true;
  } catch {
    cachedUserId = null;
  }
  return cachedUserId;
};

// Listen for auth changes to update cache
supabase.auth.onAuthStateChange((_event, session) => {
  cachedUserId = session?.user?.id ?? null;
  userIdResolved = true;
});

export type AnalyticsEvent =
  | 'page_visit'
  | 'registration'
  | 'phone_form_view'
  | 'phone_entered'
  | 'paywall_view'
  | 'paywall_subscribe'
  | 'paywall_dismiss'
  | 'quiz_step_view';

export const trackEvent = async (
  eventType: AnalyticsEvent,
  metadata: Record<string, unknown> = {}
) => {
  try {
    const sessionId = getSessionId();
    const userId = await getCachedUserId();

    await (supabase.from('analytics_events') as any).insert({
      event_type: eventType,
      session_id: sessionId,
      user_id: userId,
      metadata,
    });
  } catch (e) {
    // Silent fail — analytics should never break the app
    console.warn('Analytics tracking failed:', e);
  }
};
