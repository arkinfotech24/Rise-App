-- =====================================================================
-- Rise · account database (Supabase)
-- Run once: Supabase dashboard → SQL Editor → New query → paste → Run.
-- Each person gets ONE private row. Row Level Security means a signed-in
-- user can only ever read, change or delete their own row.
-- =====================================================================

create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now(),
  constraint profiles_data_size check (pg_column_size(data) < 1000000)   -- about 1 MB per person
);

alter table public.profiles enable row level security;

drop policy if exists "Read own profile"   on public.profiles;
drop policy if exists "Create own profile" on public.profiles;
drop policy if exists "Update own profile" on public.profiles;
drop policy if exists "Delete own profile" on public.profiles;

create policy "Read own profile"   on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "Create own profile" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy "Update own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "Delete own profile" on public.profiles for delete to authenticated using ((select auth.uid()) = id);

-- "Delete my account" button: removes the sign-in and (through the cascade) all saved data.
-- App Store and Google Play require apps with sign-up to offer this.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
