-- Story Chat: run this once in Supabase → SQL Editor → New query → Run.
-- One table holds everything a user saves: profile, chats and own characters.
-- Each row is one saved item (key = 'profile', 'customCharacters', 'chat:nami', ...).

create table if not exists public.user_data (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  key        text not null,
  value      jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

-- Row Level Security: every user can only see and change their own rows.
alter table public.user_data enable row level security;

drop policy if exists "users read own data"   on public.user_data;
drop policy if exists "users add own data"    on public.user_data;
drop policy if exists "users change own data" on public.user_data;
drop policy if exists "users delete own data" on public.user_data;

create policy "users read own data"   on public.user_data for select to authenticated using ((select auth.uid()) = user_id);
create policy "users add own data"    on public.user_data for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "users change own data" on public.user_data for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "users delete own data" on public.user_data for delete to authenticated using ((select auth.uid()) = user_id);
