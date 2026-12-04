-- Accounts and photo library. Run once in the Supabase SQL editor, or with `supabase db push`.
-- People may read only their own rows. All writes are made by the app's server with the service key.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  marketing_consent boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.photos (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('image', 'video')),
  content_type text not null,
  bytes bigint not null check (bytes > 0),
  file_name text not null,
  fingerprint text not null,
  taken_at timestamptz not null,
  has_thumb boolean not null default false,
  ready boolean not null default false,
  created_at timestamptz not null default now(),
  unique (owner_id, fingerprint)
);

create table public.albums (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);

create table public.album_photos (
  album_id uuid not null references public.albums (id) on delete cascade,
  photo_id uuid not null references public.photos (id) on delete cascade,
  primary key (album_id, photo_id)
);

create index albums_owner on public.albums (owner_id);
create index album_photos_photo on public.album_photos (photo_id);

alter table public.profiles enable row level security;
alter table public.photos enable row level security;
alter table public.albums enable row level security;
alter table public.album_photos enable row level security;

create policy "read own profile" on public.profiles for select using (id = auth.uid());
create policy "read own photos" on public.photos for select using (owner_id = auth.uid());
create policy "read own albums" on public.albums for select using (owner_id = auth.uid());
create policy "read own album photos" on public.album_photos for select using (
  exists (select 1 from public.albums a where a.id = album_id and a.owner_id = auth.uid())
);
