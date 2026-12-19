# WASL360

### Local roots. Shared opportunities.

Connecting seasonal visitor engagement with year-round economic, cultural and community opportunities in Al Dhafra, UAE.

**[Live Application](https://wasl360-omega.vercel.app/)** | **[Technical Documentation & Evidence](JUDGES.md)**

*Tatweer Hackathon 2026 — Community Track*

## The Problem

Liwa Festival brings together visitors with diverse purchasing interests, practical experiences, knowledge and connections. However, much of this engagement is concentrated around the festival season.

For Al Dhafra's local producers, entrepreneurs and communities, the opportunity extends beyond attracting visitors: it lies in maintaining commercial relationships, identifying unmet needs, exchanging knowledge and creating opportunities that continue throughout the year.

Existing regional initiatives address individual aspects of this challenge. WASL360 connects them through a shared platform for discovery, participation and collaboration.

## The Solution

WASL360 is a bilingual community opportunity platform serving visitors, residents, businesses, artisans, students, professionals and organizations.

| Section | Practical value |
| --- | --- |
| **Shop & Explore** | Discover local producers, express purchasing interests and identify commercial opportunities. |
| **Learn & Share** | Exchange practical experiences, discover learning resources and contribute useful insights. |
| **Culture & Community** | Explore heritage, share stories and maintain cultural and community engagement. |
| **Build & Collaborate** | Discover institutional support, find collaborators and develop practical opportunities. |

The four sections share a common recommendation and participation mechanism, allowing engagement in one area to inform opportunities in another.

## How It Works

```mermaid
flowchart LR
    A[Discover] --> B[Share interests and needs]
    B --> C[Opportunity intelligence]
    C --> D[Relevant resources and actions]
    D --> E[Collaboration]
    E --> F[Outcome confirmation]
```

The recommendation engine combines profile categories, interests, saved resource topics and personal submissions to identify relevant opportunities across the platform.

For example, someone interested in selling locally produced dates can discover regional merchant channels, entrepreneurship training and institutional support through a personalized workspace.

Each recommendation includes a relevance explanation. Opportunity briefs provide related resources and practical next steps.

Resource-based suggestions are distinguished from observed community demand. Purchasing interests are not treated as confirmed sales, and proposed collaborations are not treated as achieved outcomes.

## Try the Working MVP

**[Launch WASL360](https://wasl360-omega.vercel.app/)**

The following walkthrough demonstrates the platform's core functionality in approximately 5–10 minutes. No installation is required.

### 1. Explore Al Dhafra

Browse the four product sections without creating an account:

- **[Shop & Explore](https://wasl360-omega.vercel.app/shop-explore):** Discover regional merchant channels, local products and commercial resources.
- **[Learn & Share](https://wasl360-omega.vercel.app/learn-share):** Explore entrepreneurship training, agricultural learning and youth initiatives.
- **[Culture & Community](https://wasl360-omega.vercel.app/culture-community):** Discover heritage resources, cultural activities and regional experiences.
- **[Build & Collaborate](https://wasl360-omega.vercel.app/build-collaborate):** Explore institutional support, collaboration and volunteering opportunities.

Expand individual resource cards to view additional information, availability and official sources.

### 2. Create a Personalized Profile

1. Select **Create an account** and register using your email address.
2. Confirm your email if prompted and sign in.
3. Complete your profile by selecting one or more categories, such as Visitor, Resident or Business Owner.
4. Enter interests such as `business`, `local food`, `agriculture` and `learning`.

These interests provide initial inputs for the recommendation engine.

### 3. Experience Opportunity Intelligence

1. Open **Learn & Share** and save the Khalifa Fund entrepreneurship training resource.
2. Explore and save another relevant resource, such as Al Dhafra Youth Council.
3. Open **My workspace** from the account menu.
4. Review personalized recommendations, relevance explanations and opportunity briefs.
5. Follow related resources across different product sections.

For example, business and learning interests can connect entrepreneurship training with mentorship and institutional support.

This demonstrates how WASL360 combines different forms of user engagement to identify relevant opportunities rather than simply displaying a static directory.

### 4. Share an Interest or Post an Opportunity

From the homepage or any product section, select **Share an interest or idea** or **Post an opportunity**.

An illustrative interest submission could be:

| Field | Example |
| --- | --- |
| Section | Shop & Explore |
| Contribution | Purchasing interest or need |
| Title | Year-round access to Liwa dates |
| Description | I would like to discover local producers offering dates outside the festival season. |

Alternatively, explore the opportunity-posting workflow to propose a product, service, learning activity or collaboration.

After submitting, return to **My workspace** to review your submission and its status.

New contributions are subject to moderation before public publication. Please identify evaluation submissions as test entries rather than genuine commercial commitments.

### 5. Explore Collaboration and Outcome Tracking

Published opportunities created by registered participants support connection requests and mutually accepted collaboration.

The workflow progresses through:

**Connection request → Acceptance → Outcome proposal → Progress tracking → Beneficiary confirmation**

Externally sourced resources instead direct users to their official websites. They do not imply that the organizations are registered WASL360 participants or confirmed partners.

The complete collaboration workflow requires two registered accounts and an eligible published opportunity. 

The platform supports English and Arabic, responsive layouts, persistent user data, moderator-controlled publication, participant connections and outcome tracking.


## Differentiation and Feasibility

Unlike standalone tourism directories, marketplaces or volunteering platforms, WASL360 connects multiple forms of engagement through shared opportunity intelligence.

It complements existing initiatives such as SIAA, Experience Abu Dhabi, Khalifa Fund and Volunteers.ae rather than duplicating their infrastructure.

Businesses retain their existing purchasing channels, institutions retain their application procedures, and participants contribute according to their interests and availability.

The platform uses managed cloud infrastructure and deterministic recommendations, avoiding dedicated hardware, payment-processing infrastructure and mandatory AI inference costs.

A local community organization or dedicated platform operator could maintain regional content, moderate submissions and support participant onboarding. This operating arrangement remains proposed.

## Technical Foundation

| Layer | Technology |
| --- | --- |
| Application | Next.js 16, React 19, TypeScript |
| Interface | Tailwind CSS v4, English/Arabic localization |
| Authentication | Supabase Auth with SSR session management |
| Database | PostgreSQL, version-controlled migrations |
| Authorization | Row Level Security, explicit grants and validated server actions |
| Intelligence | Explainable deterministic recommendation logic |
| Deployment | Vercel |

The final local release passed lint, TypeScript and production build checks.

Architecture, implementation details, reproducibility instructions, verification evidence and limitations are available in **[JUDGES.md](JUDGES.md)**.

## User Testing and Changes Since Milestone 3

WASL360 was evaluated by five real participants across two testing rounds.

### Initial Testing — Milestone 3

A previous Liwa Festival visitor and a UAE resident tested the working core, focusing on regional discovery, profile personalization, interest submissions and workspace functionality.

The visitor's perspective helped assess how the platform could support continued access to local products and experiences after the festival. The resident's perspective helped evaluate the accessibility of learning resources, commercial opportunities and community participation.

### Follow-up Testing and Refinement

Following Milestone 3, three additional UAE residents tested the platform and found it useful for discovering regional resources and opportunities through a single interface.

Participant testing and subsequent developer verification identified the following practical improvements:

| Finding | Implemented improvement |
| --- | --- |
| Account controls were inconsistent when navigating between sections. | Introduced authentication-aware navigation and persistent workspace access. |
| Users could encounter two contribution forms without a clear distinction between their purposes. | Separated interest-sharing from opportunity-posting workflows. |
| Regional resources were difficult to browse due to lengthy bilingual descriptions. | Introduced language-specific content, concise cards and expandable details. |
| Recommendations depended heavily on recognized profile keywords. | Expanded matching to profile categories, saved topics and personal submissions. |
| Users needed clearer access to their submitted opportunities. | Added personal opportunity posts and publication status to the workspace. |
| External resources could be mistaken for participating organizations. | Introduced official source actions and restricted participant connection requests. |

### Functional Validation

Additional live developer testing using separate accounts demonstrated:

- Persistent profile information and saved resources.
- Personalized recommendations connecting business and learning interests with entrepreneurship training and mentorship resources.
- Explainable recommendations spanning multiple product sections.
- Appropriate empty states when insufficient community demand data was available.
- Separation of personal opportunity records between the accounts tested.

The evaluation provided initial evidence of usability and practical relevance while identifying concrete improvements for the final release.

WASL360 remains an MVP. Long-term adoption, commercial impact and comprehensive multi-account security testing require further evaluation.

---

**WASL360 — Al Dhafra, Abu Dhabi, United Arab Emirates**
