-- =====================================================================
-- R&R Digital Solutions: Phase 10 schema update
-- Run ONCE in the Supabase SQL Editor. Safe to run again.
-- Adds:
--   services.image_url      - uploaded image preview for each service
--   services.project_url    - link to the project or case study for that service
--   testimonials.image_url  - small photo/logo of the client or organization
--   projects.showcase_slot  - optional 'large' | 'small' home page slot
-- =====================================================================

alter table public.services
  add column if not exists image_url text,
  add column if not exists project_url text;

alter table public.testimonials
  add column if not exists image_url text;

alter table public.projects
  add column if not exists showcase_slot text;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'projects_showcase_slot_check'
  ) then
    alter table public.projects
      add constraint projects_showcase_slot_check
      check (showcase_slot is null or showcase_slot in ('large', 'small'));
  end if;
end $$;
