-- WASL360 outcome integrity hardening
-- Additive correction for the already-applied 0003 policy.

drop policy if exists "Participants can propose outcomes" on public.outcomes;

create policy "Participants can propose outcomes"
on public.outcomes
for insert
to authenticated
with check (
  (select auth.uid()) = initiated_by
  and status = 'proposed'
  and beneficiary_user_id <> (select auth.uid())
  and exists (
    select 1
    from public.connections as c
    where c.id = public.outcomes.connection_id
      and c.opportunity_id = public.outcomes.opportunity_id
      and c.status = 'accepted'
      and (select auth.uid()) in (c.requester_id, c.recipient_id)
      and beneficiary_user_id in (c.requester_id, c.recipient_id)
  )
);
