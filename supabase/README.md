# Supabase setup (one-time, ~10 minutes)

1. Create a free project at https://supabase.com
2. Open **SQL Editor -> New query**, paste `schema.sql`, click **Run**.
3. New query again, paste `seed.sql`, click **Run**. Your 5 existing projects are now in the database.
4. **Project Settings -> API**: copy the Project URL and the `anon` public key.
5. Put them in `.env.local` (and in Vercel -> Settings -> Environment Variables):
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
6. **Authentication -> Providers -> Email**: turn OFF "Allow new users to sign up".
   (Phase 5 needs this so you are the only person who can ever log in.)
7. Restart `npm run dev`. The Projects section now reads from the database.

Until step 5 is done, the site automatically shows the built-in seed projects
from `lib/projects-seed.ts`, so nothing breaks.

If you edit `lib/projects-seed.ts`, regenerate the SQL with `npm run db:seed-sql`.
