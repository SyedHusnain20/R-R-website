-- Gives one user access to the admin panel.
-- 1. Create the user first: Authentication -> Users -> Add user (tick "Auto Confirm User").
-- 2. Replace the placeholder email below with that user's email.
--    Do NOT commit your real email back to Git: this repository may be public.
-- 3. Run this in the SQL Editor, then sign in (sign out first if already in).

do $$
declare
  admin_email text := 'admin@example.com';  -- <-- CHANGE THIS
begin
  if lower(admin_email) = 'admin@example.com' then
    raise exception 'Replace admin_email with the email of your admin user first.';
  end if;

  update auth.users
     set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
   where lower(email) = lower(admin_email);

  if not found then
    raise exception 'No user with email %. Create it under Authentication -> Users first.', admin_email;
  end if;

  raise notice '% is now an admin.', admin_email;
end $$;
