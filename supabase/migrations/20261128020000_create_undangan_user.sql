begin;

create table public.undangan_user (
  id uuid primary key default gen_random_uuid(),
  id_user uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id_template text not null check (id_template ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(id_template) <= 80),
  mempelai text not null check (length(btrim(mempelai)) between 1 and 163),
  tanggal_dibuat timestamptz not null default now(),
  tanggal_update timestamptz not null default now()
);

create index undangan_user_pemilik_update_idx
  on public.undangan_user (id_user, tanggal_update desc, id);

alter table public.undangan_user enable row level security;

revoke all on public.undangan_user from public, anon, authenticated;
grant select, delete on public.undangan_user to authenticated;
grant insert (id, id_template, mempelai) on public.undangan_user to authenticated;
grant update (mempelai) on public.undangan_user to authenticated;

create policy undangan_user_select on public.undangan_user
  for select to authenticated using ((select auth.uid()) = id_user);

create policy undangan_user_insert on public.undangan_user
  for insert to authenticated with check ((select auth.uid()) = id_user);

create policy undangan_user_update on public.undangan_user
  for update to authenticated
  using ((select auth.uid()) = id_user)
  with check ((select auth.uid()) = id_user);

create policy undangan_user_delete on public.undangan_user
  for delete to authenticated using ((select auth.uid()) = id_user);

create function public.set_undangan_user_tanggal_update()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.tanggal_update := now();
  return new;
end;
$$;

revoke execute on function public.set_undangan_user_tanggal_update() from public, anon, authenticated;

create trigger undangan_user_tanggal_update
before update on public.undangan_user
for each row execute function public.set_undangan_user_tanggal_update();

commit;
