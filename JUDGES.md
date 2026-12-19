# WASL360 — Technical Documentation and Evidence

**Tatweer Hackathon 2026 — Community Track**

[Live Application](https://wasl360-omega.vercel.app/) | [Product Overview and Demonstration Guide](README.md)

## 1. System Architecture

WASL360 uses a modular full-stack architecture in which four product sections share authentication, persistent data, recommendation logic and collaboration workflows.

```mermaid
flowchart TD
    U[Visitors and local participants] --> UI[Bilingual Next.js interface]
    UI --> AUTH[Supabase Authentication]
    UI --> SA[Validated server actions]
    AUTH --> DB[(PostgreSQL)]
    SA --> RLS[Row Level Security]
    RLS --> DB
    DB --> REC[Deterministic recommendation engine]
    REC --> W[Personalized workspace]
    W --> A[Resources and participant actions]
    A --> SA
    M[Authorized moderator] --> SA
```

The architecture reuses common application services across all four sections, reducing duplication and operational complexity.

## 2. Opportunity Intelligence and Data Flow

The recommendation mechanism combines multiple forms of user engagement:

```mermaid
flowchart TD
    A[Profile categories and interests] --> E[Topic normalization and relevance scoring]
    B[Saved resource topics] --> E
    C[Personal interests and submissions] --> E
    D[Published regional resources] --> E
    E --> F[Ranked relevant recommendations]
    F --> G[Relevance explanations]
    F --> H[Opportunity briefs]
    H --> I[Explore resources or express interest]
    H --> J[Participant collaboration]
    J --> K[Outcome tracking]
    K --> L[Beneficiary confirmation]
```

The engine evaluates authorized records, normalizes relevant topics, scores matches and excludes zero-score personalized recommendations.

Opportunity briefs connect relevant resources across product sections and provide actionable suggestions.

For example, business and learning interests can lead to entrepreneurship training, mentorship and regional merchant resources.

The system distinguishes resource-based suggestions from observed community demand. It does not fabricate demand or predict revenue.

### Implementation References

| Component | Source |
| --- | --- |
| Recommendation engine and workspace data | [data.ts](src/lib/opportunities/data.ts) |
| Opportunity briefs and personal activity | [workspace-dashboard.tsx](src/components/workspace-dashboard.tsx) |
| Shared data types | [types.ts](src/lib/opportunities/types.ts) |
| Submission and collaboration logic | [actions.ts](src/app/opportunities/actions.ts) |
| Database schema and security policies | [SQL migrations](supabase/migrations/) |
| Sourced regional records | [Regional content](supabase/content/) |

## 3. Database and Security

```mermaid
erDiagram
    PROFILE ||--o{ PROFILE_INTEREST : selects
    PROFILE ||--o{ PROFILE_CATEGORY : selects
    PROFILE ||--o{ DEMAND_SIGNAL : submits
    PROFILE ||--o{ OPPORTUNITY : creates
    PROFILE ||--o{ SAVED_OPPORTUNITY : saves
    OPPORTUNITY ||--o{ OPPORTUNITY_TOPIC : classified_by
    OPPORTUNITY ||--o{ SAVED_OPPORTUNITY : referenced_by
    OPPORTUNITY ||--o{ CONNECTION : supports
    CONNECTION ||--o{ OUTCOME : tracks
```

The diagram represents the principal logical relationships. The SQL migrations contain the authoritative database definitions.

Security controls include:

- Supabase authentication and server-side session management.
- PostgreSQL Row Level Security and explicit database permissions.
- Ownership-based access to private records.
- Separation of profile categories from privileged permissions.
- Moderator-controlled publication and verification.
- Restrictions on connection requests to external resources.
- Connection and beneficiary integrity checks for collaborative outcomes.
- Privacy-thresholded aggregation of community submissions.

Migration 0006 strengthens outcome integrity by associating outcomes with their corresponding accepted connections and preventing self-beneficiary outcomes.

These controls are implemented in the application and database policies; they do not constitute formal security certification.

## 4. Verification and Evidence

The final release passed the following local checks:

| Check | Result |
| --- | --- |
| ESLint | Passed |
| TypeScript | Passed |
| Next.js production build | Passed |
| Git diff validation | Passed |
| Staged-file and credential review | Passed |

Five real participants contributed to the initial evaluation of WASL360. Testing findings and subsequent improvements are documented in the [README](README.md).

Additional live developer testing demonstrated persistent saved resources, profile-based recommendations, relevance explanations and cross-section resource discovery.

The hosted application uses Supabase-backed persistent data and sixteen externally sourced regional resources. These resources are not fabricated user activity or simulated partnerships.

Opportunity briefs represent potential actions rather than guaranteed outcomes.

Comprehensive automated browser testing, independent security auditing and full live multi-account authorization testing remain future validation requirements.

## 5. Reproducing the Application

The hosted MVP is the recommended evaluation method. A detailed walkthrough is provided in the README.

For local technical evaluation, the requirements are Node.js, npm, Git and a Supabase project.

```bash
git clone https://github.com/sisayyigezu/wasl360.git
cd wasl360
npm ci
```

Create `.env.local` using `.env.example` as a reference:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Apply the numbered database migrations in order, configure Supabase authentication and import the regional content using an authorized moderator account.

Start the application:

```bash
npm run dev
```

Quality checks:

```bash
npm run lint
npm run typecheck
npm run build
```

## 6. Feasibility, Impact and Limitations

WASL360 complements existing regional infrastructure instead of requiring businesses and institutions to replace their operational systems.

| Operational area | Approach |
| --- | --- |
| Hosting | Managed Vercel infrastructure |
| Database and authentication | Supabase |
| Recommendations | Deterministic application logic; no mandatory AI inference costs |
| Commerce | Existing merchant and purchasing channels |
| Content maintenance | Periodic source and availability review |
| Moderation | Authorized human review |

A dedicated platform operator or local community organization could maintain the platform. No operating partnership is currently claimed.

The MVP uses lightweight managed infrastructure. Future operating costs depend on traffic, database usage, authentication email delivery and moderation workload.

Potential impact includes continued customer engagement, improved access to regional resources, entrepreneurial discovery and practical community collaboration.

Future evaluation would measure returning users, recurring purchasing interests, resource referrals, accepted collaborations and beneficiary-confirmed outcomes.

The current MVP does not include predictive market analysis, advanced topic-level demand aggregation or automated economic impact measurement. Long-term regional impact remains to be validated.

---

**WASL360 — Connecting seasonal engagement with year-round local opportunities.**
