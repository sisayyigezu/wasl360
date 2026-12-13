-- WASL360 account foundation
--
-- This migration keeps profile categories and interests separate from
-- authorization. A category such as business_owner never grants privileged
-- access by itself. Apply this migration only after creating a Supabase
-- project and reviewing the policies for the target environment.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  preferred_locale text not null default 'en'
    check (preferred_locale in ('en', 'ar')),
  created_at timestamptz not null default timezone('utc'::text, now()),
  updated_at timestamptz not null default timezone('utc'::text, now()),
  constraint profiles_display_name_length
    check (display_name is null or char_length(display_name) between 1 and 120)
);

create table if not exists public.profile_categories (
  profile_id uuid not null references public.profiles (id) on delete cascade,
  category_slug text not null,
  created_at timestamptz not null default timezone('utc'::text, now()),
  primary key (profile_id, category_slug),
  constraint profile_categories_slug_check check (
    category_slug in (
      'visitor',
      'resident',
      'business_owner',
      'artisan',
      'student',
      'professional',
      'organization_representative'
    )
  )
);

create table if not exists public.profile_interests (
  profile_id uuid not null references public.profiles (id) on delete cascade,
  interest_slug text not null,
  created_at timestamptz not null default timezone('utc'::text, now()),
  primary key (profile_id, interest_slug),
  constraint profile_interests_slug_length
    check (char_length(interest_slug) between 1 and 80),
  constraint profile_interests_slug_lowercase
    check (interest_slug = lower(interest_slug))
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, preferred_locale)
  values (
    new.id,
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'display_name', '')), ''),
    case
      when new.raw_user_meta_data ->> 'preferred_locale' = 'ar' then 'ar'
      else 'en'
    end
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.profile_categories enable row level security;
alter table public.profile_interests enable row level security;

revoke all on public.profiles from anon;
revoke all on public.profile_categories from anon;
revoke all on public.profile_interests from anon;

grant select, update on public.profiles to authenticated;
grant select, insert, delete on public.profile_categories to authenticated;
grant select, insert, delete on public.profile_interests to authenticated;

drop policy if exists "Profiles are private to their owner" on public.profiles;
create policy "Profiles are private to their owner"
on public.profiles
for select
to authenticated
using ((select auth.uid()) = id);

drop policy if exists "Owners can update their profile" on public.profiles;
create policy "Owners can update their profile"
on public.profiles
for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

drop policy if exists "Owners can manage their categories" on public.profile_categories;
create policy "Owners can manage their categories"
on public.profile_categories
for all
to authenticated
using ((select auth.uid()) = profile_id)
with check ((select auth.uid()) = profile_id);

drop policy if exists "Owners can manage their interests" on public.profile_interests;
create policy "Owners can manage their interests"
on public.profile_interests
for all
to authenticated
using ((select auth.uid()) = profile_id)
with check ((select auth.uid()) = profile_id);
