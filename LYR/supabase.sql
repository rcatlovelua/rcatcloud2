-- LYR Studio schema. Run in Supabase SQL Editor.
create table if not exists public.lyr_tracks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  artist text not null default '',
  audio_path text not null,
  audio_url text not null,
  artwork_url text,
  lyrics text not null default '',
  sync_data jsonb not null default '[]'::jsonb,
  source text not null default 'upload',
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.lyr_tracks enable row level security;
grant select on public.lyr_tracks to anon, authenticated;
grant insert, update, delete on public.lyr_tracks to authenticated;
drop policy if exists "Public can read published LYR tracks" on public.lyr_tracks;
create policy "Public can read published LYR tracks" on public.lyr_tracks for select to anon, authenticated using (is_public = true or (select auth.uid()) = user_id);
drop policy if exists "Users can publish own LYR tracks" on public.lyr_tracks;
create policy "Users can publish own LYR tracks" on public.lyr_tracks for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Users can update own LYR tracks" on public.lyr_tracks;
create policy "Users can update own LYR tracks" on public.lyr_tracks for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "Users can delete own LYR tracks" on public.lyr_tracks;
create policy "Users can delete own LYR tracks" on public.lyr_tracks for delete to authenticated using ((select auth.uid()) = user_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('lyr-tracks', 'lyr-tracks', true, 104857600, array['audio/mpeg','audio/mp4','audio/aac','audio/wav','audio/ogg','audio/webm','audio/flac'])
on conflict (id) do update set public = true, file_size_limit = 104857600, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "LYR users upload own audio" on storage.objects;
create policy "LYR users upload own audio" on storage.objects for insert to authenticated with check (bucket_id = 'lyr-tracks' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "LYR owners read own audio" on storage.objects;
create policy "LYR owners read own audio" on storage.objects for select to authenticated using (bucket_id = 'lyr-tracks' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists "LYR owners delete own audio" on storage.objects;
create policy "LYR owners delete own audio" on storage.objects for delete to authenticated using (bucket_id = 'lyr-tracks' and (storage.foldername(name))[1] = (select auth.uid())::text);
