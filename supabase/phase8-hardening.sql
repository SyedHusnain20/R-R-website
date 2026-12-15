-- =====================================================================
-- Phase 8 hardening. Run ONCE in the Supabase SQL Editor on a project that
-- was set up with the Phase 2 version of schema.sql. It is safe to run again.
-- (A fresh setup does not need this file: schema.sql already contains it.)
--
-- Problem: the old "Public can read project media" policy let anyone with the
-- public anon key LIST every file name in the project buckets through the
-- Storage API. Public buckets do not need it: image and PDF links keep
-- working without it, so only the admin gets read access to the object list.
-- =====================================================================

drop policy if exists "Public can read project media" on storage.objects;

drop policy if exists "Admin can read project media" on storage.objects;
create policy "Admin can read project media"
  on storage.objects for select
  to authenticated
  using (bucket_id in ('project-images', 'project-files') and public.is_admin());

-- Quick check afterwards (should list only the four "Admin can ..." policies
-- for these buckets, and nothing that grants anon access):
--   select policyname, roles, cmd from pg_policies
--   where schemaname = 'storage' and tablename = 'objects';
