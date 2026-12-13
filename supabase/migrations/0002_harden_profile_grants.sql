-- Keep the account tables private to the explicit authenticated grants.
-- This is separate from 0001 so an already-applied foundation migration never
-- needs to be edited in place.

revoke all on public.profiles from anon, authenticated, public;
revoke all on public.profile_categories from anon, authenticated, public;
revoke all on public.profile_interests from anon, authenticated, public;

grant select, update on public.profiles to authenticated;
grant select, insert, delete on public.profile_categories to authenticated;
grant select, insert, delete on public.profile_interests to authenticated;
