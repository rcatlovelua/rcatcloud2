create table if not exists public.rcatcloud_forum_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 180),
  body text not null check (char_length(body) between 1 and 20000),
  category text not null default 'Общее' check (char_length(category) between 1 and 40),
  author text not null default 'wondayss' check (char_length(author) between 1 and 40),
  created_at timestamptz not null default now()
);

create index if not exists rcatcloud_forum_posts_created_at_idx
  on public.rcatcloud_forum_posts (created_at desc);

alter table public.rcatcloud_forum_posts enable row level security;
revoke all on table public.rcatcloud_forum_posts from anon, authenticated;
grant select on table public.rcatcloud_forum_posts to anon, authenticated;

create policy "Public can read forum posts"
  on public.rcatcloud_forum_posts for select
  to anon, authenticated
  using (true);
