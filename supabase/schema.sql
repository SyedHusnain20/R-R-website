-- =====================================================================
-- R&R Digital Solutions: projects schema
-- Run once in the Supabase dashboard: SQL Editor -> New query -> Run.
-- Then run seed.sql to load your existing projects.
-- =====================================================================

-- ---------- Table ----------
create table if not exists public.projects (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique
                     check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),

  -- Card
  title            text not null,
  tagline          text not null default '',
  category         text not null check (category in ('business', 'ai-software')),
  tag              text not null default '',
  cover_image      text,
  icon             text,
  techs            text[] not null default '{}',
  sort_order       integer not null default 0,
  published        boolean not null default false,

  -- Detail page
  description      text not null default '',            -- Markdown
  workflow_steps   jsonb not null default '[]'::jsonb,  -- [{title, description}]
  workflow_image   text,
  problem          text,                                -- Markdown
  solution         text,                                -- Markdown
  results          text,                                -- Markdown
  metrics          jsonb not null default '[]'::jsonb,  -- [{value, label}]
  video_url        text,                                -- YouTube / Vimeo
  gallery_images   text[] not null default '{}',
  presentation_url text,                                -- PDF or PPTX
  live_url         text,
  repo_url         text,
  client           text,
  year             integer,

  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index if not exists projects_category_sort_idx
  on public.projects (category, sort_order);

-- ---------- Keep updated_at fresh ----------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- ---------- Who is the admin ----------
-- True only for accounts marked by make-admin.sql. app_metadata can't be
-- edited by the user, so signing up (even by mistake) grants nothing.
create or replace function public.is_admin()
returns boolean language sql stable set search_path = '' as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role' = 'admin', false)
$$;
grant execute on function public.is_admin() to anon, authenticated, service_role;

-- ---------- Row Level Security ----------
-- The public (anon key) can only READ published projects.
-- Only the admin can read drafts and write.
-- Keep "Allow new users to sign up" turned OFF as well.
alter table public.projects enable row level security;

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select
  to anon
  using (published = true);

drop policy if exists "Admin can read all projects" on public.projects;
create policy "Admin can read all projects"
  on public.projects for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admin can insert projects" on public.projects;
create policy "Admin can insert projects"
  on public.projects for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin can update projects" on public.projects;
create policy "Admin can update projects"
  on public.projects for update
  to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin can delete projects" on public.projects;
create policy "Admin can delete projects"
  on public.projects for delete
  to authenticated
  using (public.is_admin());

-- ---------- Data API access ----------
-- New Supabase projects do not expose tables to the app automatically.
-- These grants say which roles may touch the table at all; the RLS
-- policies above still decide which ROWS each role can see or change.
grant usage on schema public to anon, authenticated, service_role;
grant select on public.projects to anon;
grant select, insert, update, delete on public.projects to authenticated;
grant select, insert, update, delete on public.projects to service_role;

-- ---------- Storage buckets ----------
-- project-images: covers, gallery, workflow diagrams (max 5 MB, images only)
-- project-files:  presentations (max 25 MB, PDF / PPTX)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('project-images', 'project-images', true, 5242880,
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']),
  ('project-files', 'project-files', true, 26214400,
    array['application/pdf',
          'application/vnd.openxmlformats-officedocument.presentationml.presentation'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- The buckets are public, so image and PDF links work without any read policy.
-- A broad public SELECT policy would also let anyone LIST every file name, so
-- only the admin can read the object list (Storage needs it to delete files).
drop policy if exists "Public can read project media" on storage.objects;
drop policy if exists "Admin can read project media" on storage.objects;
create policy "Admin can read project media"
  on storage.objects for select
  to authenticated
  using (bucket_id in ('project-images', 'project-files') and public.is_admin());

drop policy if exists "Admin can upload project media" on storage.objects;
create policy "Admin can upload project media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id in ('project-images', 'project-files') and public.is_admin());

drop policy if exists "Admin can update project media" on storage.objects;
create policy "Admin can update project media"
  on storage.objects for update
  to authenticated
  using (bucket_id in ('project-images', 'project-files') and public.is_admin());

drop policy if exists "Admin can delete project media" on storage.objects;
create policy "Admin can delete project media"
  on storage.objects for delete
  to authenticated
  using (bucket_id in ('project-images', 'project-files') and public.is_admin());