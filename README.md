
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

Supabase is prepared but not connected to a project in this repository yet.
Copy `.env.example` to `.env.local` and add the project URL and publishable
key from the Supabase project Connect dialog:

```powershell
Copy-Item .env.example .env.local
```

Only `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` belong in the local browser-safe
configuration. Never add a service-role key to `.env.local`, browser code or
the repository. After linking the Supabase CLI to the intended project, apply
the reproducible migration with `npx supabase db push`.

The migration in `supabase/migrations/0001_initial_schema.sql` creates private
profile, category and interest tables with Row Level Security. It has not been
applied to an external project yet.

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
Supabase client boundary, safe environment validation and an unapplied account
schema. Authentication, persistent submissions, verified regional content,
opportunity intelligence and outcome tracking are not yet connected.


