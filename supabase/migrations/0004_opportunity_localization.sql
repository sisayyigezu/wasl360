-- WASL360 localized opportunity presentation
-- Additive migration: preserves existing records, RLS and recommendation data.

alter table public.opportunities
  add column if not exists title_ar text,
  add column if not exists summary_ar text,
  add column if not exists description_ar text,
  add column if not exists record_origin text not null default 'user_submitted',
  add column if not exists availability_type text not null default 'ongoing';

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'opportunities_title_ar_length'
  ) then
    alter table public.opportunities
      add constraint opportunities_title_ar_length
      check (title_ar is null or char_length(trim(title_ar)) between 3 and 160);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'opportunities_summary_ar_length'
  ) then
    alter table public.opportunities
      add constraint opportunities_summary_ar_length
      check (summary_ar is null or char_length(trim(summary_ar)) between 1 and 500);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'opportunities_description_ar_length'
  ) then
    alter table public.opportunities
      add constraint opportunities_description_ar_length
      check (description_ar is null or char_length(description_ar) <= 4000);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'opportunities_record_origin_check'
  ) then
    alter table public.opportunities
      add constraint opportunities_record_origin_check
      check (record_origin in ('external_resource', 'user_submitted'));
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'opportunities_availability_type_check'
  ) then
    alter table public.opportunities
      add constraint opportunities_availability_type_check
      check (availability_type in ('ongoing', 'seasonal', 'historical', 'time_bounded'));
  end if;
end;
$$;

-- Normalize the bilingual records created by the first regional content import.
-- Records that do not use the import's English/Arabic markers are untouched.
update public.opportunities
set
  title_ar = nullif(btrim(split_part(title, ' | ', 2)), ''),
  title = btrim(split_part(title, ' | ', 1)),
  description_ar = nullif(btrim(split_part(description, ' Arabic: ', 2)), ''),
  description = nullif(btrim(split_part(split_part(description, ' Arabic: ', 1), 'English: ', 2)), ''),
  summary_ar = nullif(left(btrim(split_part(description, ' Arabic: ', 2)), 500), ''),
  record_origin = 'external_resource',
  availability_type = case
    when source_url like '%volunteers.ae/%' then 'time_bounded'
    when source_url like '%liwa-international-festival-2027%' then 'seasonal'
    when source_url like '%liwa-dates-festival%' then 'seasonal'
    when source_url like '%youth-council-organises-first-youth-circle%' then 'historical'
    else 'ongoing'
  end
where title like '% | %'
  and description like 'English:% Arabic: %';
