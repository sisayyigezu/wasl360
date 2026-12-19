-- Prevent participant connections to externally sourced resources.
-- Safe to rerun: the existing policy is replaced atomically by name.

drop policy if exists "Users can request connections" on public.connections;

create policy "Users can request connections"
on public.connections
for insert
to authenticated
with check (
  (select auth.uid()) = requester_id
  and requester_id <> recipient_id
  and exists (
    select 1
    from public.opportunities as o
    where o.id = opportunity_id
      and o.owner_user_id = recipient_id
      and o.record_origin = 'user_submitted'
      and o.status = 'published'
      and o.source_url is not null
      and o.source_label is not null
      and o.verified_at is not null
      and o.verified_by is not null
  )
);
