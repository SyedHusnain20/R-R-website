-- =====================================================================
-- R&R Digital Solutions: Phase 9 schema (all remaining content tables)
-- Run ONCE in the Supabase SQL Editor (after schema.sql). Safe to run again.
-- Then run phase9-seed.sql to load the current Services / Process / FAQ text.
--
-- Tables
--   services, process_steps, testimonials, experiences   (Phase 9a, in use)
--   faqs                                                  (Phase 9b)
--   contact_messages                                      (Phase 9c)
--   chatbot_knowledge                                     (Phase 9d)
-- Creating them all now means you only run SQL once; each later phase only
-- adds code. The pages keep working without the tables that are not used yet.
-- =====================================================================

-- Shared helpers (already created by schema.sql; repeated so this file stands alone).
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.is_admin()
returns boolean language sql stable set search_path = '' as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role' = 'admin', false)
$$;
grant execute on function public.is_admin() to anon, authenticated, service_role;

-- ---------- Tables ----------
-- New rows from the admin start as drafts (published = false), like projects.

create table if not exists public.services (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 1 and 80),
  description text not null default '' check (char_length(description) <= 300),
  icon        text,
  sort_order  integer not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.process_steps (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 1 and 60),
  description text not null default '' check (char_length(description) <= 300),
  sort_order  integer not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.testimonials (
  id          uuid primary key default gen_random_uuid(),
  quote       text not null check (char_length(quote) between 1 and 600),
  author_name text not null check (char_length(author_name) between 1 and 80),
  author_role text not null default '' check (char_length(author_role) <= 80),
  company     text not null default '' check (char_length(company) <= 80),
  sort_order  integer not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.experiences (
  id           uuid primary key default gen_random_uuid(),
  person       text not null default '' check (char_length(person) <= 80),
  role         text not null check (char_length(role) between 1 and 120),
  organization text not null check (char_length(organization) between 1 and 120),
  location     text not null default '' check (char_length(location) <= 80),
  period       text not null default '' check (char_length(period) <= 80),
  description  text not null default '' check (char_length(description) <= 1000),
  sort_order   integer not null default 0,
  published    boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.faqs (
  id          uuid primary key default gen_random_uuid(),
  question    text not null check (char_length(question) between 1 and 200),
  answer      text not null check (char_length(answer) between 1 and 1000),
  sort_order  integer not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.chatbot_knowledge (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (char_length(title) between 1 and 120),
  keywords    text[] not null default '{}',
  content     text not null check (char_length(content) between 1 and 4000),
  sort_order  integer not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Messages sent through the contact form (inbox in Phase 9c).
create table if not exists public.contact_messages (
  id           uuid primary key default gen_random_uuid(),
  name         text not null check (char_length(name) between 2 and 200),
  -- An email address or a phone / WhatsApp number.
  email        text not null check (char_length(email) between 3 and 320
                                    and (email like '%_@_%' or email ~ '^[+]?[0-9 ().-]{7,25}$')),
  project_type text not null
                 check (project_type in ('AI Automation', 'Custom Software Development', 'Data Analytics', 'Digital Strategy',
                                  'Web Application', 'Custom Chatbots', 'Custom Development')),
  message      text not null check (char_length(message) between 10 and 5000),
  status       text not null default 'new' check (status in ('new', 'read', 'archived')),
  created_at   timestamptz not null default now()
);
create index if not exists contact_messages_created_idx on public.contact_messages (created_at desc);

-- ---------- Triggers, Row Level Security, grants ----------
-- The six content tables share the same rules:
--   the public (anon key) can only READ rows with published = true,
--   only the admin can read drafts and write.
do $$
declare
  t text;
begin
  foreach t in array array['services', 'process_steps', 'testimonials', 'experiences', 'faqs', 'chatbot_knowledge']
  loop
    execute format('create index if not exists %I on public.%I (sort_order)', t || '_sort_idx', t);

    execute format('drop trigger if exists %I on public.%I', t || '_set_updated_at', t);
    execute format(
      'create trigger %I before update on public.%I for each row execute function public.set_updated_at()',
      t || '_set_updated_at', t);

    execute format('alter table public.%I enable row level security', t);

    execute format('drop policy if exists "Public can read published" on public.%I', t);
    execute format('create policy "Public can read published" on public.%I for select to anon using (published = true)', t);

    execute format('drop policy if exists "Admin can read all" on public.%I', t);
    execute format('create policy "Admin can read all" on public.%I for select to authenticated using (public.is_admin())', t);

    execute format('drop policy if exists "Admin can insert" on public.%I', t);
    execute format('create policy "Admin can insert" on public.%I for insert to authenticated with check (public.is_admin())', t);

    execute format('drop policy if exists "Admin can update" on public.%I', t);
    execute format('create policy "Admin can update" on public.%I for update to authenticated using (public.is_admin()) with check (public.is_admin())', t);

    execute format('drop policy if exists "Admin can delete" on public.%I', t);
    execute format('create policy "Admin can delete" on public.%I for delete to authenticated using (public.is_admin())', t);

    execute format('grant select on public.%I to anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated, service_role', t);
  end loop;
end $$;

-- contact_messages: visitors may only ADD a message (never read, change or
-- delete any); only the admin can read and manage them.
alter table public.contact_messages enable row level security;

drop policy if exists "Anyone can send a message" on public.contact_messages;
create policy "Anyone can send a message"
  on public.contact_messages for insert
  to anon, authenticated
  with check (status = 'new');

drop policy if exists "Admin can read all" on public.contact_messages;
create policy "Admin can read all"
  on public.contact_messages for select
  to authenticated using (public.is_admin());

drop policy if exists "Admin can update" on public.contact_messages;
create policy "Admin can update"
  on public.contact_messages for update
  to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin can delete" on public.contact_messages;
create policy "Admin can delete"
  on public.contact_messages for delete
  to authenticated using (public.is_admin());

grant usage on schema public to anon, authenticated, service_role;
grant insert on public.contact_messages to anon;
grant select, insert, update, delete on public.contact_messages to authenticated, service_role;

-- Check afterwards: every table below should show rowsecurity = true.
--   select tablename, rowsecurity from pg_tables
--   where schemaname = 'public' order by tablename;
