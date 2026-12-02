begin;

alter table public.undangan_user rename to invitation_user;
alter table public.invitation_user add column tanggal_terbit timestamptz;

create table public.invitation_config (
  id_undangan uuid primary key references public.invitation_user (id) on delete cascade,
  config jsonb not null default '{}'::jsonb check (jsonb_typeof(config) = 'object'),
  versi_skema integer not null default 1 check (versi_skema > 0),
  tanggal_dibuat timestamptz not null default now(),
  tanggal_update timestamptz not null default now()
);

create table public.invitation_rsvp (
  id uuid primary key default gen_random_uuid(),
  id_undangan uuid not null references public.invitation_user (id) on delete cascade,
  nama_tamu text not null check (length(btrim(nama_tamu)) between 1 and 80),
  kehadiran text not null check (kehadiran in ('attending', 'not-attending')),
  jumlah_tamu integer not null,
  ucapan text check (length(ucapan) <= 600),
  tanggal_dibuat timestamptz not null default now(),
  tanggal_update timestamptz not null default now(),
  check (
    (kehadiran = 'attending' and jumlah_tamu between 1 and 4)
    or (kehadiran = 'not-attending' and jumlah_tamu = 0)
  )
);

create index invitation_rsvp_invitation_created_idx
  on public.invitation_rsvp (id_undangan, tanggal_dibuat desc);

alter table public.invitation_config enable row level security;
alter table public.invitation_rsvp enable row level security;

revoke all on public.invitation_config, public.invitation_rsvp from public, anon, authenticated;
grant select, delete on public.invitation_config to authenticated;
grant insert (id_undangan, config, versi_skema) on public.invitation_config to authenticated;
grant update (config, versi_skema) on public.invitation_config to authenticated;
grant select on public.invitation_rsvp to authenticated;
grant insert (id_undangan, nama_tamu, kehadiran, jumlah_tamu, ucapan)
  on public.invitation_rsvp to anon, authenticated;
grant update (tanggal_terbit) on public.invitation_user to authenticated;

create policy invitation_config_owner on public.invitation_config
  for all to authenticated
  using (exists (
    select 1 from public.invitation_user i
    where i.id = id_undangan and i.id_user = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.invitation_user i
    where i.id = id_undangan and i.id_user = (select auth.uid())
  ));

create policy invitation_rsvp_owner_select on public.invitation_rsvp
  for select to authenticated using (exists (
    select 1 from public.invitation_user i
    where i.id = id_undangan and i.id_user = (select auth.uid())
  ));

-- The insert trigger checks publication without exposing invitations or responses.
create policy invitation_rsvp_public_insert on public.invitation_rsvp
  for insert to anon, authenticated with check (true);

create function public.guard_invitation_publication()
returns trigger language plpgsql set search_path = '' as $$
begin
  if old.tanggal_terbit is not null then
    raise exception 'Undangan terbit tidak dapat diubah.' using errcode = '23514';
  end if;
  if new.tanggal_terbit is not null then
    if not exists (
      select 1 from public.invitation_config c
      where c.id_undangan = old.id and c.config <> '{}'::jsonb
    ) then
      raise exception 'Isi konfigurasi sebelum menerbitkan undangan.' using errcode = '23514';
    end if;
    new.tanggal_terbit := now();
  end if;
  return new;
end;
$$;

create function public.guard_invitation_config()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  invitation_id uuid;
  owner_id uuid;
  published_at timestamptz;
begin
  invitation_id := case when tg_op = 'DELETE' then old.id_undangan else new.id_undangan end;

  -- Config changes and publication serialize on the same parent row.
  select i.id_user, i.tanggal_terbit into owner_id, published_at
  from public.invitation_user i where i.id = invitation_id
  for no key update;

  -- The FK cascade can remove the config after the parent was deleted.
  if tg_op = 'DELETE' and not found then return old; end if;
  if not found or (auth.uid() is not null and owner_id <> auth.uid()) then
    raise exception 'Undangan tidak tersedia.' using errcode = '42501';
  end if;
  if published_at is not null then
    raise exception 'Konfigurasi undangan terbit tidak dapat diubah.' using errcode = '23514';
  end if;

  if tg_op = 'DELETE' then return old; end if;
  if tg_op = 'UPDATE' and new.id_undangan is distinct from old.id_undangan then
    raise exception 'Pemilik konfigurasi tidak dapat dipindah.' using errcode = '23514';
  end if;
  return new;
end;
$$;

create function public.guard_invitation_rsvp()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if not exists (
    select 1 from public.invitation_user i
    where i.id = new.id_undangan and i.tanggal_terbit is not null
  ) then
    raise exception 'Undangan belum menerima RSVP.' using errcode = '23514';
  end if;
  return new;
end;
$$;

revoke execute on function public.guard_invitation_publication() from public, anon, authenticated;
revoke execute on function public.guard_invitation_config() from public, anon, authenticated;
revoke execute on function public.guard_invitation_rsvp() from public, anon, authenticated;

create trigger invitation_user_guard_publication before update on public.invitation_user
  for each row execute function public.guard_invitation_publication();
create trigger invitation_config_guard before insert or update or delete on public.invitation_config
  for each row execute function public.guard_invitation_config();
create trigger invitation_rsvp_guard before insert on public.invitation_rsvp
  for each row execute function public.guard_invitation_rsvp();

alter function public.set_undangan_user_tanggal_update() rename to set_invitation_tanggal_update;
create trigger invitation_config_tanggal_update before update on public.invitation_config
  for each row execute function public.set_invitation_tanggal_update();
create trigger invitation_rsvp_tanggal_update before update on public.invitation_rsvp
  for each row execute function public.set_invitation_tanggal_update();

notify pgrst, 'reload schema';

commit;
