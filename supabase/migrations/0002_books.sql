-- Books made in the Studio. Run after 0001. As before: people read their own rows, the server writes.

create table public.books (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  pages integer not null check (pages > 0),
  book jsonb not null,
  updated_at timestamptz not null default now()
);

create index books_owner on public.books (owner_id, updated_at desc);

alter table public.books enable row level security;

create policy "read own books" on public.books for select using (owner_id = auth.uid());
