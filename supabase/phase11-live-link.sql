-- Phase 11: an optional live-site link for each service card.
-- Run once in the Supabase SQL Editor, AFTER phase10-design-update.sql and
-- BEFORE deploying this code. Safe to run again.

alter table public.services
  add column if not exists live_url text;

-- Make the API see the new column at once.
notify pgrst, 'reload schema';
