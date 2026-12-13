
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
4. Open a third query, copy the complete contents of
   `supabase/migrations/0003_opportunity_core.sql`, paste it, and click
   **Run**.
5. Confirm the result with:

```sql
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in (
    'profiles', 'profile_categories', 'profile_interests',
    'moderators', 'opportunities', 'opportunity_topics',
    'demand_signals', 'saved_opportunities', 'connections', 'outcomes'
  );

select tablename, policyname, roles, cmd
from pg_policies
where schemaname = 'public'
  and tablename in (
    'profiles', 'profile_categories', 'profile_interests',
    'opportunities', 'opportunity_topics', 'demand_signals',
    'saved_opportunities', 'connections', 'outcomes'
  )
order by tablename, policyname;

select routine_name
from information_schema.routines
where routine_schema = 'public'
  and routine_name in ('is_moderator', 'get_public_demand_summary');
```

All three migrations must be run successfully. Manual SQL Editor execution does not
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
verified opportunity and demand tables, explicit grants, moderator-only
verification and cross-account RLS policies. The `--dry-run` step lets you
review the target before the write.

After creating and confirming the first moderator account through the app, run
this operator-only statement in SQL Editor. Never expose this operation in the
browser or grant moderation based on a profile category:

```sql
insert into public.moderators (user_id)
select id
from auth.users
where email = 'moderator@example.com'
on conflict (user_id) do nothing;
```

No regional businesses, programmes, activities or metrics are seeded by these
migrations. A moderator must publish real, sourced records before the public
feeds contain data.

#### Configure authentication redirects

In **Authentication → URL Configuration**:

- Set **Site URL** to the canonical production URL, for example
  `https://app.example.com`.
- Add these exact local redirect URLs:
  `http://localhost:3000/auth/confirm` and
  `http://localhost:3000/auth/callback`.
- Add the matching production URLs:
  `https://app.example.com/auth/confirm` and
  `https://app.example.com/auth/callback`.
- If preview deployments need account testing, add a narrowly scoped Vercel
  pattern such as
  `https://*-<team-or-account-slug>.vercel.app/auth/confirm` and the matching
  `/auth/callback` pattern. Use the exact preview URL instead if preview
  testing is temporary.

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

For a first test, leave **Confirm email** enabled. After changing the setting,
send a new signup email rather than reusing an old token. The app accepts only
relative `next` paths, so a redirect cannot be turned into an external URL.

#### Configure Vercel

In **Vercel → Project → Settings → Environment Variables**, add the following
for Development, Preview and Production as appropriate:

```text
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your-real-key
NEXT_PUBLIC_SITE_URL=https://app.example.com
```

Set `NEXT_PUBLIC_SITE_URL` separately per environment:

- Development: `http://localhost:3000`.
- Production: the canonical HTTPS domain, such as `https://app.example.com`.
- Preview: leave it unset so the server uses Vercel's automatic `VERCEL_URL`, or
  set the exact preview domain for a controlled test. The matching preview URL
  must also be in Supabase's redirect allowlist.

Redeploy after changing Vercel variables; existing deployments do not receive
updated values. To pull Development variables locally with the Vercel CLI:

```powershell
vercel link
vercel env pull .env.local
```

The application uses no AI API for the current core. Recommendations are
deterministic and grounded in the user's stored interests, opportunity topics,
titles and summaries. No AI environment variable is required. A future AI
provider must be added as a server-only integration with its own secret and a
deterministic fallback; never put that key in `NEXT_PUBLIC_*` variables.

## Live integration test protocol

Run this after local variables, migrations, email settings and (for moderation)
the operator SQL statement are complete:

1. Start the app with `npm run dev`, open `/create-account`, register Account A
   with a real inbox, click the confirmation email and confirm that the app
   returns to `/profile` or `/workspace`.
2. Save a profile with at least one category and two interests. Refresh the
   workspace and confirm the profile data persists after signing out and back
   in.
3. As Account A, submit one signal and one opportunity. Confirm both appear in
   Account A's workspace as `pending_review`. Confirm an anonymous browser and
   Account B cannot see those pending rows.
4. As the moderator account, open `/moderation`, verify the source details and
   publish only a record with a real public source. Confirm the public section
   shows the record, its source link and verification date. Archive a test
   record and confirm it disappears from public discovery.
5. As Account B, save the published opportunity. Confirm it appears in Account
   B's workspace and not in Account A's saved list. Request a connection. As
   Account A, accept it; then propose a bounded outcome. As Account B, move it
   through confirmation and confirm it. Check that an outcome is not labelled
   confirmed before the beneficiary confirms it.
6. Repeat the browse, signup, workspace and moderation checks under `/ar` and
   verify that the document direction is RTL and the labels remain natural.
7. For an authorization smoke test, use two separate accounts and inspect the
   browser network responses while attempting to access each other's profile,
   pending submissions, saved rows, connections and outcomes. Expected results
   are empty/denied results according to the table policy, never another user's
   private data. Profile categories must not change these results.

For a database-side structural check, rerun the verification queries above and
confirm `rowsecurity = true` for every application table. Confirm there are no
grants to `anon` for private tables, and that `moderators` has no direct grant.
The hosted RLS exercise itself still requires the configured project and two
real authenticated sessions; it cannot be honestly completed from this
credential-free workspace.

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
Supabase client boundary, account workflows, the opportunity intelligence
schema, verified-source public feeds, bilingual submissions, personalized
workspaces, deterministic recommendations, consent-based connections,
beneficiary-confirmed outcomes and moderator review. It is locally linted,
type-checked, built and route-probed without credentials. Live email delivery,
database persistence, RLS isolation, moderator publication and outcome flows
remain the final external integration checks described above.


