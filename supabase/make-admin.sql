-- Gives one user access to the admin panel.
-- 1. Create the user first: Authentication -> Users -> Add user.
-- 2. Put that email below.
-- 3. Run this in the SQL Editor, then sign in (sign out first if already in).

do $$
declare
  admin_email text := 'HasnainZainulabdin@gmail.com';  -- <-- CHANGE THIS
begin
  update auth.users
     set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
   where lower(email) = lower(admin_email);

  if not found then
    raise exception 'No user with email %. Create it under Authentication -> Users first.', admin_email;
  end if;

  raise notice '% is now an admin.', admin_email;
end $$;
