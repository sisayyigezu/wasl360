-- WASL360 opportunity intelligence and outcome foundation
--
-- Public records are visible only after a moderator has supplied a source,
-- verification date and verification identity. Profile categories never grant
-- moderation or any other privileged access.

create table if not exists public.moderators (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default timezone('utc'::text, now())
);

create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  section_slug text not null check (
    section_slug in (
      'shop-explore',
      'learn-share',
      'culture-community',
      'build-collaborate'
    )
  ),
  record_kind text not null check (
    record_kind in ('listing', 'resource', 'activity', 'collaboration')
  ),
  title text not null check (char_length(trim(title)) between 3 and 160),
  summary text not null check (char_length(trim(summary)) between 1 and 500),
  description text check (description is null or char_length(description) <= 4000),
  location_name text check (location_name is null or char_length(location_name) <= 160),
  source_url text check (
    source_url is null or source_url ~* '^https?://[^[:space:]]+$'
  ),
  source_label text check (source_label is null or char_length(source_label) <= 160),
  verified_at timestamptz,
  verified_by uuid references auth.users (id) on delete set null,
  created_by uuid not null references auth.users (id) on delete cascade,
  owner_user_id uuid not null references auth.users (id) on delete cascade,
  status text not null default 'draft' check (
    status in ('draft', 'pending_review', 'published', 'archived', 'completed')
  ),
  visibility text not null default 'public' check (
    visibility in ('public', 'authenticated')
  ),
  deadline_at timestamptz,
  deliverables text check (deliverables is null or char_length(deliverables) <= 4000),
  acceptance_criteria text check (
    acceptance_criteria is null or char_length(acceptance_criteria) <= 4000
  ),
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  constraint published_opportunities_must_be_verified check (
    status <> 'published' or (
      source_url is not null
      and source_label is not null
      and verified_at is not null
      and verified_by is not null
    )
  )
);

create table if not exists public.opportunity_topics (
  opportunity_id uuid not null references public.opportunities (id) on delete cascade,
  topic_slug text not null check (
    char_length(topic_slug) between 1 and 80
    and topic_slug = lower(topic_slug)
  ),
  created_at timestamptz not null default timezone('utc'::text, now()),
  primary key (opportunity_id, topic_slug)
);

create table if not exists public.demand_signals (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users (id) on delete cascade,
  section_slug text not null check (
    section_slug in (
      'shop-explore',
      'learn-share',
      'culture-community',
      'build-collaborate'
    )
  ),
  signal_kind text not null check (
    signal_kind in ('interest', 'need', 'offer', 'experience', 'feedback')
  ),
  title text not null check (char_length(trim(title)) between 3 and 160),
  body text not null check (char_length(trim(body)) between 1 and 4000),
  consent_to_contact boolean not null default false,
  status text not null default 'draft' check (
    status in ('draft', 'pending_review', 'published', 'archived')
  ),
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now())
);

create table if not exists public.saved_opportunities (
  user_id uuid not null references auth.users (id) on delete cascade,
  opportunity_id uuid not null references public.opportunities (id) on delete cascade,
  created_at timestamptz not null default timezone('utc'::text, now()),
  primary key (user_id, opportunity_id)
);

create table if not exists public.connections (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references public.opportunities (id) on delete cascade,
  requester_id uuid not null references auth.users (id) on delete cascade,
  recipient_id uuid not null references auth.users (id) on delete cascade,
  message text check (message is null or char_length(message) <= 2000),
  status text not null default 'pending' check (
    status in ('pending', 'accepted', 'declined', 'cancelled')
  ),
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  constraint connections_distinct_users check (requester_id <> recipient_id),
  constraint connections_unique_request unique (opportunity_id, requester_id, recipient_id)
);

create table if not exists public.outcomes (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references public.opportunities (id) on delete cascade,
  connection_id uuid not null unique references public.connections (id) on delete cascade,
  initiated_by uuid not null references auth.users (id) on delete cascade,
  beneficiary_user_id uuid not null references auth.users (id) on delete cascade,
  status text not null default 'proposed' check (
    status in (
      'proposed',
      'in_progress',
      'awaiting_confirmation',
      'confirmed',
      'disputed',
      'cancelled'
    )
  ),
  summary text not null check (char_length(trim(summary)) between 1 and 2000),
  completion_notes text check (
    completion_notes is null or char_length(completion_notes) <= 4000
  ),
  confirmed_by uuid references auth.users (id) on delete set null,
  confirmed_at timestamptz,
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  constraint confirmed_outcomes_need_confirmation check (
    status <> 'confirmed' or (confirmed_by is not null and confirmed_at is not null)
  )
);

create index if not exists opportunities_section_status_idx
  on public.opportunities (section_slug, status, visibility, created_at desc);
create index if not exists opportunities_owner_idx
  on public.opportunities (owner_user_id, status, created_at desc);
create index if not exists opportunities_creator_idx
  on public.opportunities (created_by, status, created_at desc);
create index if not exists demand_signals_section_status_idx
  on public.demand_signals (section_slug, status, signal_kind, created_at desc);
create index if not exists connections_recipient_status_idx
  on public.connections (recipient_id, status, created_at desc);
create index if not exists connections_requester_status_idx
  on public.connections (requester_id, status, created_at desc);
create index if not exists outcomes_beneficiary_status_idx
  on public.outcomes (beneficiary_user_id, status, created_at desc);

drop trigger if exists opportunities_set_updated_at on public.opportunities;
create trigger opportunities_set_updated_at
before update on public.opportunities
for each row execute function public.set_updated_at();

drop trigger if exists demand_signals_set_updated_at on public.demand_signals;
create trigger demand_signals_set_updated_at
before update on public.demand_signals
for each row execute function public.set_updated_at();

drop trigger if exists connections_set_updated_at on public.connections;
create trigger connections_set_updated_at
before update on public.connections
for each row execute function public.set_updated_at();

drop trigger if exists outcomes_set_updated_at on public.outcomes;
create trigger outcomes_set_updated_at
before update on public.outcomes
for each row execute function public.set_updated_at();

create or replace function public.is_moderator()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.moderators
    where user_id = auth.uid()
  );
$$;

create or replace function public.get_public_demand_summary()
returns table (
  section_slug text,
  signal_kind text,
  signal_count bigint
)
language sql
stable
security definer
set search_path = public
as $$
  select ds.section_slug, ds.signal_kind, count(*)::bigint as signal_count
  from public.demand_signals as ds
  where ds.status = 'published'
  group by ds.section_slug, ds.signal_kind
  having count(*) >= 3
  order by ds.section_slug, ds.signal_kind;
$$;

alter table public.moderators enable row level security;
alter table public.opportunities enable row level security;
alter table public.opportunity_topics enable row level security;
alter table public.demand_signals enable row level security;
alter table public.saved_opportunities enable row level security;
alter table public.connections enable row level security;
alter table public.outcomes enable row level security;

revoke all on public.moderators from anon, authenticated, public;
revoke all on public.opportunities from anon, authenticated, public;
revoke all on public.opportunity_topics from anon, authenticated, public;
revoke all on public.demand_signals from anon, authenticated, public;
revoke all on public.saved_opportunities from anon, authenticated, public;
revoke all on public.connections from anon, authenticated, public;
revoke all on public.outcomes from anon, authenticated, public;

grant select on public.opportunities to anon, authenticated;
grant insert, update, delete on public.opportunities to authenticated;
grant select on public.opportunity_topics to anon, authenticated;
grant insert, update, delete on public.opportunity_topics to authenticated;
grant select, insert, delete on public.saved_opportunities to authenticated;
grant select, insert, update, delete on public.demand_signals to authenticated;
grant select, insert, update(status), delete on public.connections to authenticated;
grant select, insert, update(status, completion_notes, confirmed_by, confirmed_at), delete on public.outcomes to authenticated;

revoke all on function public.is_moderator() from public;
grant execute on function public.is_moderator() to anon, authenticated;
revoke all on function public.get_public_demand_summary() from public;
grant execute on function public.get_public_demand_summary() to anon, authenticated;

drop policy if exists "Published opportunities are discoverable" on public.opportunities;
create policy "Published opportunities are discoverable"
on public.opportunities
for select
to anon, authenticated
using (
  status = 'published'
  and source_url is not null
  and source_label is not null
  and verified_at is not null
  and verified_by is not null
  and (visibility = 'public' or (select auth.uid()) is not null)
);

drop policy if exists "Owners can view their opportunities" on public.opportunities;
create policy "Owners can view their opportunities"
on public.opportunities
for select
to authenticated
using ((select auth.uid()) in (created_by, owner_user_id));

drop policy if exists "Moderators can view all opportunities" on public.opportunities;
create policy "Moderators can view all opportunities"
on public.opportunities
for select
to authenticated
using ((select public.is_moderator()));

drop policy if exists "Users can submit opportunities" on public.opportunities;
create policy "Users can submit opportunities"
on public.opportunities
for insert
to authenticated
with check (
  (select auth.uid()) = created_by
  and (select auth.uid()) = owner_user_id
  and status in ('draft', 'pending_review')
  and verified_at is null
  and verified_by is null
);

drop policy if exists "Owners can edit pending opportunities" on public.opportunities;
create policy "Owners can edit pending opportunities"
on public.opportunities
for update
to authenticated
using (
  (select auth.uid()) = created_by
  and status in ('draft', 'pending_review')
)
with check (
  (select auth.uid()) = created_by
  and (select auth.uid()) = owner_user_id
  and status in ('draft', 'pending_review')
  and verified_at is null
  and verified_by is null
);

drop policy if exists "Owners can delete pending opportunities" on public.opportunities;
create policy "Owners can delete pending opportunities"
on public.opportunities
for delete
to authenticated
using (
  (select auth.uid()) = created_by
  and status in ('draft', 'pending_review')
);

drop policy if exists "Moderators can manage opportunities" on public.opportunities;
create policy "Moderators can manage opportunities"
on public.opportunities
for all
to authenticated
using ((select public.is_moderator()))
with check ((select public.is_moderator()));

drop policy if exists "Discoverable opportunity topics are visible" on public.opportunity_topics;
create policy "Discoverable opportunity topics are visible"
on public.opportunity_topics
for select
to anon, authenticated
using (
  exists (
    select 1 from public.opportunities as o
    where o.id = opportunity_id
      and (
        (
          o.status = 'published'
          and o.source_url is not null
          and o.source_label is not null
          and o.verified_at is not null
          and o.verified_by is not null
          and (o.visibility = 'public' or (select auth.uid()) is not null)
        )
        or (select auth.uid()) in (o.created_by, o.owner_user_id)
        or (select public.is_moderator())
      )
  )
);

drop policy if exists "Owners can manage opportunity topics" on public.opportunity_topics;
create policy "Owners can manage opportunity topics"
on public.opportunity_topics
for all
to authenticated
using (
  exists (
    select 1 from public.opportunities as o
    where o.id = opportunity_id
      and (select auth.uid()) = o.created_by
      and o.status in ('draft', 'pending_review')
  )
)
with check (
  exists (
    select 1 from public.opportunities as o
    where o.id = opportunity_id
      and (select auth.uid()) = o.created_by
      and o.status in ('draft', 'pending_review')
  )
);

drop policy if exists "Moderators can manage opportunity topics" on public.opportunity_topics;
create policy "Moderators can manage opportunity topics"
on public.opportunity_topics
for all
to authenticated
using ((select public.is_moderator()))
with check ((select public.is_moderator()));

drop policy if exists "Users can view their demand signals" on public.demand_signals;
create policy "Users can view their demand signals"
on public.demand_signals
for select
to authenticated
using ((select auth.uid()) = created_by);

drop policy if exists "Users can submit demand signals" on public.demand_signals;
create policy "Users can submit demand signals"
on public.demand_signals
for insert
to authenticated
with check (
  (select auth.uid()) = created_by
  and status in ('draft', 'pending_review')
);

drop policy if exists "Owners can edit pending demand signals" on public.demand_signals;
create policy "Owners can edit pending demand signals"
on public.demand_signals
for update
to authenticated
using (
  (select auth.uid()) = created_by
  and status in ('draft', 'pending_review')
)
with check (
  (select auth.uid()) = created_by
  and status in ('draft', 'pending_review')
);

drop policy if exists "Owners can delete pending demand signals" on public.demand_signals;
create policy "Owners can delete pending demand signals"
on public.demand_signals
for delete
to authenticated
using (
  (select auth.uid()) = created_by
  and status in ('draft', 'pending_review')
);

drop policy if exists "Moderators can manage demand signals" on public.demand_signals;
create policy "Moderators can manage demand signals"
on public.demand_signals
for all
to authenticated
using ((select public.is_moderator()))
with check ((select public.is_moderator()));

drop policy if exists "Users can manage their saved opportunities" on public.saved_opportunities;
create policy "Users can manage their saved opportunities"
on public.saved_opportunities
for all
to authenticated
using ((select auth.uid()) = user_id)
with check (
  (select auth.uid()) = user_id
  and exists (
    select 1 from public.opportunities as o
    where o.id = opportunity_id
      and o.status = 'published'
      and o.source_url is not null
      and o.source_label is not null
      and o.verified_at is not null
      and o.verified_by is not null
      and (o.visibility = 'public' or (select auth.uid()) is not null)
  )
);

drop policy if exists "Participants can view connections" on public.connections;
create policy "Participants can view connections"
on public.connections
for select
to authenticated
using (
  (select auth.uid()) in (requester_id, recipient_id)
  or (select public.is_moderator())
);

drop policy if exists "Users can request connections" on public.connections;
create policy "Users can request connections"
on public.connections
for insert
to authenticated
with check (
  (select auth.uid()) = requester_id
  and requester_id <> recipient_id
  and exists (
    select 1 from public.opportunities as o
    where o.id = opportunity_id
      and o.owner_user_id = recipient_id
      and o.status = 'published'
      and o.source_url is not null
      and o.source_label is not null
      and o.verified_at is not null
      and o.verified_by is not null
  )
);

drop policy if exists "Recipients can respond to connections" on public.connections;
create policy "Recipients can respond to connections"
on public.connections
for update
to authenticated
using ((select auth.uid()) = recipient_id and status = 'pending')
with check (
  (select auth.uid()) = recipient_id
  and status in ('accepted', 'declined')
);

drop policy if exists "Requesters can cancel connections" on public.connections;
create policy "Requesters can cancel connections"
on public.connections
for update
to authenticated
using ((select auth.uid()) = requester_id and status = 'pending')
with check ((select auth.uid()) = requester_id and status = 'cancelled');

drop policy if exists "Participants can delete inactive connections" on public.connections;
create policy "Participants can delete inactive connections"
on public.connections
for delete
to authenticated
using (
  (select auth.uid()) in (requester_id, recipient_id)
  and status in ('pending', 'cancelled')
);

drop policy if exists "Moderators can manage connections" on public.connections;
create policy "Moderators can manage connections"
on public.connections
for all
to authenticated
using ((select public.is_moderator()))
with check ((select public.is_moderator()));

drop policy if exists "Participants can view outcomes" on public.outcomes;
create policy "Participants can view outcomes"
on public.outcomes
for select
to authenticated
using (
  (select auth.uid()) in (initiated_by, beneficiary_user_id)
  or (select public.is_moderator())
);

drop policy if exists "Participants can propose outcomes" on public.outcomes;
create policy "Participants can propose outcomes"
on public.outcomes
for insert
to authenticated
with check (
  (select auth.uid()) = initiated_by
  and status = 'proposed'
  and exists (
    select 1
    from public.connections as c
    where c.id = connection_id
      and c.opportunity_id = opportunity_id
      and c.status = 'accepted'
      and (select auth.uid()) in (c.requester_id, c.recipient_id)
      and beneficiary_user_id in (c.requester_id, c.recipient_id)
  )
);

drop policy if exists "Initiators can update active outcomes" on public.outcomes;
create policy "Initiators can update active outcomes"
on public.outcomes
for update
to authenticated
using (
  (select auth.uid()) = initiated_by
  and status in ('proposed', 'in_progress', 'awaiting_confirmation')
)
with check (
  (select auth.uid()) = initiated_by
  and status in ('proposed', 'in_progress', 'awaiting_confirmation', 'cancelled')
  and confirmed_by is null
  and confirmed_at is null
);

drop policy if exists "Beneficiaries can confirm outcomes" on public.outcomes;
create policy "Beneficiaries can confirm outcomes"
on public.outcomes
for update
to authenticated
using (
  (select auth.uid()) = beneficiary_user_id
  and status in ('awaiting_confirmation', 'in_progress')
)
with check (
  (select auth.uid()) = beneficiary_user_id
  and status in ('confirmed', 'disputed')
  and (status <> 'confirmed' or (confirmed_by = (select auth.uid()) and confirmed_at is not null))
);

drop policy if exists "Moderators can manage outcomes" on public.outcomes;
create policy "Moderators can manage outcomes"
on public.outcomes
for all
to authenticated
using ((select public.is_moderator()))
with check ((select public.is_moderator()));
