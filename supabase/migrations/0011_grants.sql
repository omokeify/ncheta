-- Newer Supabase projects give the API roles no access to new tables unless asked. Run after the others.
-- Row-level security still decides which rows; this only says which tables each role may touch.

-- The signed-in person's session only reads, and only their own rows.
grant select on public.profiles, public.photos, public.albums, public.album_photos, public.books to authenticated;

-- The app's server, using the secret key, does all the writing.
grant select, insert, update, delete on public.profiles, public.photos, public.albums, public.album_photos, public.books, public.shop_docs to service_role;
