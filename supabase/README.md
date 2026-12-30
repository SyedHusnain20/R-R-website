# Supabase setup (one-time, ~10 minutes)

1. Create a free project at https://supabase.com
2. Open **SQL Editor -> New query**, paste `schema.sql`, click **Run**.
3. New query again, paste `seed.sql`, click **Run**. Your 5 existing projects are now in the database.
4. **Connect** (or **Settings -> API Keys**): copy the Project URL and the publishable key.
5. Put them in `.env.local` (and in Vercel -> Settings -> Environment Variables):
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
6. **Authentication -> Sign In / Providers**: turn OFF "Allow new users to sign up".
   Then add your user under **Authentication -> Users** (tick Auto Confirm User).
   Finally, replace the placeholder email in `make-admin.sql` with that user's email and
   run it in the SQL Editor (don't commit your real email back to Git).
   The admin panel is at `/admin`.
7. Restart `npm run dev`. The Projects section now reads from the database.

Until step 5 is done, the site automatically shows the built-in seed projects
from `lib/projects-seed.ts`, so nothing breaks. Once the variables are set, the seed
list is never used again: if Supabase is unreachable, the site keeps serving its last
good pages instead of showing deleted or unpublished projects.

## Already set up before Phase 8?

Run `phase8-hardening.sql` once in the SQL Editor. It removes the public permission to
list file names in the project buckets (image and PDF links keep working). A fresh
setup does not need it, because `schema.sql` already contains the change.

See `../docs/security-checklist.md` for the other things to check (sign-ups off, admin
list, backups).

If you edit `lib/projects-seed.ts`, regenerate the SQL with `npm run db:seed-sql`.

## Phase 9: Services, Testimonials, Experience (and the tables for later phases)

Run these two files **once**, in this order, in the SQL Editor (both are safe to run again):

1. `phase9-schema.sql` creates every remaining table (services, process_steps,
   testimonials, experiences, faqs, chatbot_knowledge, contact_messages) with their
   security rules. The inbox and chatbot tables are created now but only used by
   later phases.
2. `phase9-seed.sql` loads the current Services, Process steps and FAQ text. A table
   that already has rows is never touched.

You can deploy the code before running the SQL: until the tables exist the site shows the
built-in Services, Process steps and FAQ and logs a reminder. Run `phase9-seed.sql`
too: once the `faqs` table exists but is empty, the FAQ section is hidden. After running the SQL, open any
Phase 9 tab in the admin and save or publish something (or wait up to an hour) to refresh
the public pages.

If you change the built-in text in `lib/content-seed.ts` or `lib/faq.ts`, regenerate the
seed with `npm run db:seed-sql`.

## Phase 10 and 11: the new design

Run `phase10-design-update.sql`, then `phase11-live-link.sql`, **before** deploying the new design
(both are safe to run again). Without them, saving a project, service or testimonial fails.

## Phase 9c: Contact inbox

If you ran `phase9-schema.sql` before Phase 9c, run `phase9c-contact.sql` once. It lets the
inbox save WhatsApp numbers and every project type the form offers.

## Phase 9d: Chatbot knowledge

Run `phase9d-seed.sql` once, **before** deploying the Phase 9d code. It copies the chatbot's
original text into `chatbot_knowledge` (a table that already has rows is left alone). If the
table exists but has no published entries, the bot has nothing to answer from.
