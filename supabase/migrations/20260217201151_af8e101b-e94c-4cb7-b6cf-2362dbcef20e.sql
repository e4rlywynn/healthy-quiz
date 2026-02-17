-- Index for tickets lookup by user + status (used in Consultations)
CREATE INDEX IF NOT EXISTS idx_tickets_user_status ON public.tickets(user_id, status);

-- Index for analytics events filtering by type + date (used in admin dashboard)
CREATE INDEX IF NOT EXISTS idx_analytics_events_type_created ON public.analytics_events(event_type, created_at DESC);

-- Index for AB test variants lookup by test_id (used in useABTest join)
CREATE INDEX IF NOT EXISTS idx_ab_test_variants_test_id ON public.ab_test_variants(test_id);

-- Index for subscriptions check (used in has_active_subscription RPC)
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_status ON public.subscriptions(user_id, status, expires_at);

-- Index for ticket_messages by ticket (used in join query)
CREATE INDEX IF NOT EXISTS idx_ticket_messages_ticket_id ON public.ticket_messages(ticket_id);