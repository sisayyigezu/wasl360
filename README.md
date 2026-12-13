
# WASL360

**Discover more of Al Dhafra.**

WASL360 is a public community opportunity platform for Al Dhafra,
United Arab Emirates. It brings local discovery, knowledge exchange,
cultural participation and practical collaboration into one place.

## Product Overview

The public experience is organized around four connected sections:

- **Shop & Explore:** Discover local businesses, products and experiences.
- **Learn & Share:** Exchange ideas, share experiences and find useful resources.
- **Culture & Community:** Explore traditions, meet people and find shared interests.
- **Build & Collaborate:** Find partners, explore opportunities and bring ideas to life.

## Technology

- Next.js
- TypeScript
- Tailwind CSS
- Supabase SSR clients and PostgreSQL migrations

## Local Development

### Requirements

- Node.js 22 LTS
- npm
- Git

### Installation

```bash
git clone https://github.com/sisayyigezu/wasl360.git
cd wasl360
npm install
npm run dev
```

Open http://localhost:3000.

The public foundation is available in English at `/` and Arabic at `/ar`.
The four section routes are `/shop-explore`, `/learn-share`,
`/culture-community` and `/build-collaborate`.

### Supabase configuration

The application uses the public Supabase URL and publishable key only. The
database migration is reproducible and has not been applied automatically.

#### Connect the existing project

1. In the Supabase dashboard, open the `wasl360` project and copy its Project
   URL and publishable key from **Connect**. The project reference is the
   subdomain in the dashboard URL, such as `abcdefghijklmnopqrst` in
   `https://supabase.com/dashboard/project/abcdefghijklmnopqrst`.
2. Create the local environment file:

```powershell
Copy-Item .env.example .env.local
```

3. Edit `.env.local` with the real public values:

```text
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your-real-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Only these public values belong in the application environment. Never add a
service-role key, database password, CLI access token or private key to
`.env.local`, browser code or the repository.

#### Apply the migration

For the first live-backend verification, apply the files through the Supabase
dashboard SQL Editor in this order:

1. Open **SQL Editor → New query** in the `wasl360` project.
2. Copy the complete contents of
   `supabase/migrations/0001_initial_schema.sql`, paste them into the query,
   and click **Run**.
3. Open a second query, copy the complete contents of
   `supabase/migrations/0002_harden_profile_grants.sql`, paste them, and click
   **Run**.
4. Confirm the result with:

```sql
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in ('profiles', 'profile_categories', 'profile_interests');

select tablename, policyname, roles, cmd
from pg_policies
where schemaname = 'public'
  and tablename in ('profiles', 'profile_categories', 'profile_interests')
order by tablename, policyname;
```

Both migrations must be run successfully. Manual SQL Editor execution does not
populate the CLI migration-history table; do not run `supabase db push` for
these same files afterward unless you deliberately reconcile that history.
For future schema work, add a new migration file and use one consistent
migration workflow.

As an alternative for a migration-tracked deployment, initialize and link the
CLI from the repository root, then review the dry run before pushing:

```powershell
npx.cmd supabase init
npx.cmd supabase login
npx.cmd supabase link --project-ref <project-ref>
npx.cmd supabase db push --remote --dry-run
npx.cmd supabase db push --remote
```

The migrations create the private profile tables, the new-user profile trigger,
explicit authenticated grants and owner-only RLS policies. The `--dry-run`
step lets you review the target before the write.

#### Configure authentication redirects

In **Authentication → URL Configuration**:

- Set **Site URL** to the canonical production URL, for example
  `https://app.example.com`.
- Add the local confirmation/callback URLs:
  `http://localhost:3000/auth/confirm**` and
  `http://localhost:3000/auth/callback**`.
- Add the matching production URLs:
  `https://app.example.com/auth/confirm**` and
  `https://app.example.com/auth/callback**`.
- If preview deployments need account testing, add a narrowly scoped Vercel
  pattern such as
  `https://*-<team-or-account-slug>.vercel.app/auth/confirm**` and the matching
  `/auth/callback**` pattern.

The app sends confirmation links to `/auth/confirm?next=...`. In **Authentication
→ Emails → Confirm signup**, use the redirect-aware link so the `next` value is
preserved:

```html
<a href="{{ .RedirectTo }}&token_hash={{ .TokenHash }}&type=email">
  Confirm your WASL360 account
</a>
```

Keep email/password enabled and keep email confirmation enabled for the first
real-user test. The confirmation route verifies the token and writes the
session into secure SSR cookies. The callback route also supports PKCE code
exchange for future providers.

#### Configure Vercel

In **Vercel → Project → Settings → Environment Variables**, add the following
for Development, Preview and Production as appropriate:

```text
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your-real-key
```

Set `NEXT_PUBLIC_SITE_URL` separately per environment:

- Development: `http://localhost:3000`.
- Production: the canonical HTTPS domain, such as `https://app.example.com`.
- Preview: leave it unset so the server uses Vercel's automatic `VERCEL_URL`, or
  set the exact preview domain for a controlled test.

Redeploy after changing Vercel variables; existing deployments do not receive
updated values. To pull Development variables locally with the Vercel CLI:

```powershell
vercel link
vercel env pull .env.local
```

The migrations in `supabase/migrations/0001_initial_schema.sql` and
`supabase/migrations/0002_harden_profile_grants.sql` create private profile,
category and interest tables with Row Level Security and explicit grants. The
application now includes account pages at `/sign-in`, `/create-account`, `/profile` and
`/workspace`, with Arabic equivalents under `/ar`. They remain visibly
unavailable until the public Supabase environment is configured.

## Quality Checks

```bash
npm run lint
npx next typegen
npm run typecheck
npm run build
```

## Project Status

Under active development.

The current release establishes the responsive, localized public foundation,
Supabase client boundary, safe environment validation, an unapplied account
schema and configuration-independent account workflows. Persistent submissions,
verified regional content, opportunity intelligence and outcome tracking are not
yet connected.


