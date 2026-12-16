# R&R Digital Solutions website

The public website of R&R Digital Solutions, with a password-protected admin panel for managing the **Projects** (case studies) shown on it. Content changes need no code: sign in at `/admin`, edit, publish.

- **Public site:** home page, About, legal pages, and one detail page per project (`/projects/<slug>`).
- **Admin panel:** `/admin`. Create, edit, preview, publish / unpublish, reorder and delete projects; upload images and presentations. The same tabs also manage **Services**, **Process steps**, **Testimonials**, **Experience**, the **FAQ** and the **Chatbot** knowledge, and the **Inbox** shows contact form messages.
- **Owner guide:** [docs/admin-guide.md](docs/admin-guide.md) (how to add a project).
- **Security checklist:** [docs/security-checklist.md](docs/security-checklist.md) (things to check in Supabase and Vercel).

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Supabase (Postgres, Auth, Storage) · Zod · GSAP / Framer Motion / Lenis · Resend (contact form) · Groq (chatbot).

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

Without the two Supabase variables the site still runs and shows the built-in sample projects from `lib/projects-seed.ts`, and the admin login is disabled. Set up Supabase with [supabase/README.md](supabase/README.md) to turn the database on.

## Environment variables

Put them in `.env.local` for local work and in **Vercel → Project → Settings → Environment Variables** for the live site. After changing a variable on Vercel, redeploy.

| Variable | Needed for | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Projects database, admin login | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Projects database, admin login | The anon / publishable key. Never use the service-role key. |
| `RESEND_API_KEY` | Contact form email | Messages are also saved to the admin Inbox |
| `CONTACT_EMAIL_TO` | Contact form | Where inquiries are delivered |
| `GROQ_API_KEY` | Chatbot | |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Analytics (optional) | e.g. `G-XXXXXXXXXX` |
| `GOOGLE_SITE_VERIFICATION` | Search Console (optional) | The `content` value of Google's HTML-tag method |

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run check` | Fast checks of the trickiest helpers (file cleanup rules, form formats, schema) |
| `npm run db:seed-sql` | Regenerate `supabase/seed.sql` (from `lib/projects-seed.ts`) and `supabase/phase9-seed.sql` (from `lib/content-seed.ts` and `lib/faq.ts`) |

Before pushing a change, run `npx tsc --noEmit`, `npm run lint`, `npm run check` and `npm run build`.

## Editable sections

| Section | Where it shows | Admin tab |
|---|---|---|
| Projects | Home page and `/projects/<slug>` | Projects |
| Services (the cards under "Core Specializations") | Home page | Services |
| The Engineering Protocol steps | Home page | Process steps |
| Testimonials | Home page (hidden until one is published) | Testimonials |
| Experience | About page (hidden until one is published) | Experience |
| FAQ ("System Clarifications") and its search-engine markup | Home page (hidden while nothing is published) | FAQ |
| What the chatbot knows | Chat widget | Chatbot |

Services, Process steps and the FAQ start with the original wording. Testimonials and Experience start empty on purpose: nothing is invented, and their sections stay hidden until you publish a real entry. The simple sections are all built from one list in `lib/content/registry.ts` (fields, limits, validation); to add another, add an entry there, a table in SQL, and the public component.

## Contact form

A message is saved to the `contact_messages` table (the admin **Inbox**) first, then emailed through Resend. The visitor sees success if at least one of the two worked; the other failure is written to the server log. Visitors can only add messages, never read them. The form has a hidden spam trap and a limit of 5 messages per visitor every 15 minutes. Databases set up before Phase 9c need `supabase/phase9c-contact.sql` once.

## How the projects work

- Projects live in the Supabase table `projects`. The public site reads **published** rows only (enforced by Row Level Security, not just by the code).
- The admin is a normal Supabase user marked with `app_metadata.role = "admin"` (see `supabase/make-admin.sql`). Every admin page and every server action checks this again with `requireAdmin()`.
- Saving in the admin refreshes the home page, the project pages and the sitemap immediately. Edits made directly in the Supabase dashboard appear within an hour.
- The built-in sample projects (and the built-in Services / Process steps / FAQ) are used **only when the Supabase variables are missing** (or, for the newer sections, while their tables have not been created yet). If Supabase is configured but cannot be reached, the site never falls back to them (so a deleted or unpublished project can't reappear): visitors keep getting the last good pages, and a deploy made while the database is down fails instead of publishing an outdated site.
- Images and presentations are uploaded from the browser straight to Supabase Storage. Images are shrunk first (max 2000 px, WebP). Files that are replaced or removed are deleted from Storage on save, unless another project still uses them.

## Project layout

```
app/(site)/            public website (home, about, legal pages, projects/[slug])
app/(admin)/admin/     admin panel (login, dashboard, editor, preview) and its server actions
components/Admin/      admin form pieces (Markdown field, steps editor, media uploads)
components/Projects/   project cards on the home page
components/ProjectDetail/  project detail page
lib/                   data access (projects.ts, content.ts), content registry, shared schema, auth, Supabase clients, helpers
supabase/              schema.sql, seed.sql, make-admin.sql, phase8-hardening.sql, phase9-schema.sql, phase9-seed.sql, setup guide
scripts/               seed-SQL generator and helper checks
docs/                  owner guide and security checklist
```

## Deploying on Vercel

1. Import the repository in Vercel and choose the branch to deploy (production branch is set under Settings → Git).
2. Add every variable from the table above under Settings → Environment Variables.
3. Deploy. Add your domain under Settings → Domains.
4. Sign in at `https://<your-domain>/admin/login` and check that saving a project works.

If a build fails with `fetch failed` while collecting `/projects/[slug]`, the build could not reach Supabase. Check that the project is not paused and that both Supabase variables are set for that environment, then redeploy.

## Notes for developers

- Tailwind v4 needs complete class names: never build one like `` `text-${color}` ``. Category colors are complete strings in `lib/categories.ts`.
- In Next.js 15, `params` and `searchParams` are Promises: `const { id } = await params;`.
- Every admin write goes through `refresh()` in `app/(admin)/admin/project-actions.ts` so caches are cleared. Reuse it for any new write.
- To offer a new project icon, add it to `lib/icons.tsx`.
- The service-role key is not used anywhere and must never be added to the browser or to `NEXT_PUBLIC_*` variables.
