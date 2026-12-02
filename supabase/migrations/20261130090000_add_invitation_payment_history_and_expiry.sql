begin;

alter table public.invitation_config
  add column sudah_dibayar boolean not null default false,
  add column expired_date timestamptz;

create table public.riwayat_pembayaran (
  id uuid primary key default gen_random_uuid(),
  id_undangan uuid references public.invitation_user (id) on delete set null,
  id_user uuid references auth.users (id) on delete set null,
  id_template text not null,
  nominal bigint not null check (nominal > 0),
  mata_uang text not null default 'IDR' check (mata_uang ~ '^[A-Z]{3}$'),
  metode text not null check (btrim(metode) <> ''),
  penyedia text not null check (btrim(penyedia) <> ''),
  referensi text not null check (btrim(referensi) <> ''),
  tanggal_dibayar timestamptz not null,
  tanggal_dibuat timestamptz not null default now(),
  unique (penyedia, referensi)
);

create index riwayat_pembayaran_user_date_idx
  on public.riwayat_pembayaran (id_user, tanggal_dibayar desc);
create index riwayat_pembayaran_invitation_idx
  on public.riwayat_pembayaran (id_undangan);

alter table public.riwayat_pembayaran enable row level security;
revoke all on public.riwayat_pembayaran from public, anon, authenticated, service_role;
grant select on public.riwayat_pembayaran to authenticated;
grant select, insert on public.riwayat_pembayaran to service_role;

create policy riwayat_pembayaran_owner_select on public.riwayat_pembayaran
  for select to authenticated using (id_user = (select auth.uid()));

-- Existing config column grants keep payment and expiry writes server-controlled.
create or replace function public.guard_invitation_config()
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
  if tg_op = 'UPDATE' then
    if new.id_undangan = old.id_undangan
      and new.config = old.config
      and new.versi_skema = old.versi_skema
      and new.tanggal_dibuat = old.tanggal_dibuat
      and (new.sudah_dibayar, new.expired_date) is distinct from (old.sudah_dibayar, old.expired_date)
    then
      return new;
    end if;
  elsif tg_op = 'DELETE' then
    if old.sudah_dibayar then
      raise exception 'Konfigurasi yang sudah dibayar tidak dapat dihapus.' using errcode = '23514';
    end if;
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

create function public.set_invitation_expiry()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  update public.invitation_config
  set expired_date = new.tanggal_terbit + interval '1 year'
  where id_undangan = new.id;
  return new;
end;
$$;

create trigger invitation_set_expiry after update of tanggal_terbit on public.invitation_user
  for each row when (old.tanggal_terbit is null and new.tanggal_terbit is not null)
  execute function public.set_invitation_expiry();

create function public.mark_invitation_paid()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if not exists (
    select 1 from public.invitation_user i
    where i.id = new.id_undangan and i.id_user = new.id_user and i.id_template = new.id_template
  ) then
    raise exception 'Pembayaran harus cocok dengan pemilik dan template undangan.' using errcode = '23514';
  end if;

  update public.invitation_config
  set sudah_dibayar = true
  where id_undangan = new.id_undangan and not sudah_dibayar;

  if not found and not exists (
    select 1 from public.invitation_config where id_undangan = new.id_undangan
  ) then
    insert into public.invitation_config (id_undangan, sudah_dibayar)
    values (new.id_undangan, true)
    on conflict (id_undangan) do update set sudah_dibayar = true
    where not invitation_config.sudah_dibayar;
  end if;

  return new;
end;
$$;

create trigger riwayat_pembayaran_mark_invitation_paid after insert on public.riwayat_pembayaran
  for each row execute function public.mark_invitation_paid();

revoke execute on function public.set_invitation_expiry() from public, anon, authenticated, service_role;
revoke execute on function public.mark_invitation_paid() from public, anon, authenticated, service_role;

update public.invitation_config c
set expired_date = i.tanggal_terbit + interval '1 year'
from public.invitation_user i
where i.id = c.id_undangan and i.tanggal_terbit is not null;

notify pgrst, 'reload schema';

commit;
