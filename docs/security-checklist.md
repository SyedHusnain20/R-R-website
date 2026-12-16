# Security checklist

Things the code cannot check for you. Go through them once after setting up, and again after any change to the Supabase project.

## Supabase

- [ ] **Authentication → Sign In / Providers → Email → "Allow new users to sign up" is OFF.** (Even if someone signed up, they would not be an admin, but there is no reason to allow it.)
- [ ] **Only your own account is an admin.** In the SQL Editor run:
      `select email, raw_app_meta_data->>'role' as role from auth.users;`
      Only the people who should manage the site may show `admin`.
- [ ] **Your admin password is long and unique** (a password manager passphrase of 16+ characters). The site slows down repeated guesses, but that is only a speed bump (see "Login rate limit" below).
- [ ] **Consider adding multi-factor authentication** if your Supabase plan offers it for your users.
- [ ] **Row Level Security is on for `projects`.** Table Editor → `projects` should not show an "RLS disabled" warning. Any new table you add later needs RLS and policies too.
- [ ] **Storage policies are up to date.** If you set the database up before Phase 8, run `supabase/phase8-hardening.sql` once. Then this query should show no policy that applies to `anon` or `public` on the project buckets:
      `select policyname, roles, cmd from pg_policies where schemaname = 'storage' and tablename = 'objects';`
- [ ] **Phase 9 tables have RLS on.** After running `phase9-schema.sql`, this should list all tables with `rowsecurity = true`:
      `select tablename, rowsecurity from pg_tables where schemaname = 'public' order by tablename;`
- [ ] **No service-role key anywhere.** It must not be in `.env.local`, in Vercel, or in the code. The site only needs the anon / publishable key.
- [ ] **Backups.** Open Database → Backups and see what your plan includes. The free plan has no automatic daily backups you can restore from yourself, so export your data now and then (Table Editor → `projects` → Export CSV) and keep your uploaded files' originals.

## Contact messages

- [ ] **Run `supabase/phase9c-contact.sql` once.**
- [ ] **Treat messages as untrusted.** Anyone can send them: be careful with links and requests inside a message.
- [ ] **Spam limits are basic.** The hidden spam field and the 5-per-15-minutes limit work on the website form only (and the limit is in memory). Someone who copies the public anon key could add rows directly; the database still limits their length. If spam appears, add a CAPTCHA (for example Cloudflare Turnstile).
- [ ] **Delete old messages** you no longer need, and delete a person's messages if they ask.

## Repository

- [ ] `.env.local` is never committed (it is in `.gitignore`). If a key was ever committed or pasted somewhere public, rotate it in the Supabase / Resend / Groq dashboard.
- [ ] `supabase/make-admin.sql` in the repository contains only the placeholder email. Put your real email in only while running it in the SQL Editor, and never commit it back.
- [ ] Your admin email appeared in this repository's Git history before Phase 8. If the repository is public and that matters to you, either accept it (an email address is not a secret) or make the repository private.
- [ ] `.patch` files are ignored by Git, so they are not committed by accident.

## Vercel

- [ ] Both Supabase variables are set for **Production** (and Preview if you use previews).
- [ ] Deployment protection / preview protection is configured the way you want.
- [ ] Only trusted people have access to the Vercel project and the GitHub repository.

## Login rate limit (what it can and cannot do)

The admin login counts attempts per IP address (5 attempts, then a 15-minute wait). That counter lives in memory of the running server. On Vercel, requests can be handled by different server instances, and the counter resets when the site is redeployed, so an attacker can sometimes get more than 5 guesses. Supabase also applies its own rate limits to sign-ins. Together with a long, unique password this is adequate for a single-admin site; if you later need stronger protection, add a shared store (for example Upstash Redis / Vercel KV) for the counter, and turn on MFA.

## Files that visitors can see

Everything you upload to the `project-images` and `project-files` buckets is **public** by design: anyone with the link can open it. Never upload anything confidential (client documents, internal pricing) as a presentation or image.
