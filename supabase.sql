-- Actas LGB: ejecutar UNA vez en Supabase > SQL Editor > New query > Run
create table if not exists public.datos(
  k text primary key,
  v text not null,
  ver int not null default 1,
  por text,
  actualizado timestamptz not null default now()
);
create table if not exists public.datos_hist(
  id bigserial primary key,
  k text not null, v text not null, ver int, por text,
  actualizado timestamptz, archivado timestamptz not null default now()
);
alter table public.datos enable row level security;
alter table public.datos_hist enable row level security;
drop policy if exists "usuarios autenticados" on public.datos;
create policy "usuarios autenticados" on public.datos for all to authenticated using (true) with check (true);
drop policy if exists "historial lectura" on public.datos_hist;
create policy "historial lectura" on public.datos_hist for select to authenticated using (true);
revoke all on public.datos, public.datos_hist from anon;
grant select,insert,update on public.datos to authenticated;
grant select on public.datos_hist to authenticated;

create or replace function public.datos_antes() returns trigger language plpgsql security definer set search_path=public as $$
begin
  if tg_op='UPDATE' then
    insert into datos_hist(k,v,ver,por,actualizado) values(old.k,old.v,old.ver,old.por,old.actualizado);
    delete from datos_hist where k=old.k and id not in (select id from datos_hist where k=old.k order by id desc limit 30);
  end if;
  new.por := coalesce(auth.jwt()->>'email','');
  new.actualizado := now();
  return new;
end $$;
drop trigger if exists t_datos on public.datos;
create trigger t_datos before insert or update on public.datos for each row execute function public.datos_antes();
