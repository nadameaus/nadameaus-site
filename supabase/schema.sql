-- Nademstech: per-user OC/story archives
create extension if not exists pgcrypto;

create table if not exists public.user_archives (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  story_id text not null unique,
  title text not null check (char_length(title) between 1 and 80),
  content jsonb not null default '{"version":1,"kind":"oc_story_archive","messages":[],"notes":""}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists user_archives_user_updated_idx
  on public.user_archives (user_id, updated_at desc);

alter table public.user_archives enable row level security;

drop policy if exists "Users can read their own archives" on public.user_archives;
create policy "Users can read their own archives"
  on public.user_archives for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create their own archives" on public.user_archives;
create policy "Users can create their own archives"
  on public.user_archives for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own archives" on public.user_archives;
create policy "Users can update their own archives"
  on public.user_archives for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own archives" on public.user_archives;
create policy "Users can delete their own archives"
  on public.user_archives for delete to authenticated
  using (auth.uid() = user_id);

create or replace function public.set_user_archives_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists user_archives_updated_at on public.user_archives;
create trigger user_archives_updated_at
before update on public.user_archives
for each row execute function public.set_user_archives_updated_at();
