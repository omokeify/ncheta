-- Orders, prices, addresses, notifications and staff. Row-level security is on with no policies:
-- only the app's server (service key) can read or write, after checking who is asking.

create table public.shop_docs (
  collection text not null,
  id text not null,
  owner_id uuid references auth.users (id) on delete set null,
  data jsonb not null,
  version integer not null default 1,
  primary key (collection, id)
);

create index shop_docs_owner on public.shop_docs (collection, owner_id);

alter table public.shop_docs enable row level security;
