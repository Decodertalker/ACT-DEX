-- Ejecutar DESPUÉS de supabase_actas_lgb.sql. Se puede repetir sin perder datos.
create table if not exists comentarios (
  id bigint generated always as identity primary key,
  periodo_id bigint not null references periodos(id) on delete cascade,
  texto text not null,
  autor text default (auth.jwt() ->> 'email'),
  creado_en timestamptz not null default now()
);

create table if not exists archivos (
  id bigint generated always as identity primary key,
  periodo_id bigint not null references periodos(id) on delete cascade,
  tipo text not null check (tipo in ('soporte','cambio','reincidencias')),
  nombre text not null,
  ruta text not null unique,
  kpi_provisional boolean not null default false,
  creado_en timestamptz not null default now()
);

do $$
declare t text;
begin
  foreach t in array array['comentarios','archivos'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists solo_permitidos on %I', t);
    execute format('create policy solo_permitidos on %I for all to authenticated using (es_permitido()) with check (es_permitido())', t);
    execute format('grant select, insert, update, delete on %I to authenticated', t);
  end loop;
end $$;

-- Carpeta privada para guardar los Excel de cada período
insert into storage.buckets (id, name, public) values ('actas','actas', false)
on conflict (id) do nothing;

drop policy if exists actas_permitidos on storage.objects;
create policy actas_permitidos on storage.objects for all to authenticated
  using (bucket_id = 'actas' and es_permitido())
  with check (bucket_id = 'actas' and es_permitido());
