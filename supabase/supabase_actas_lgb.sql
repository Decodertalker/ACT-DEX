-- Actas LGB: tablas y seguridad. Ejecutar completo en Supabase > SQL Editor.
create table if not exists usuarios_permitidos (email text primary key check (email = lower(email)));

create or replace function es_permitido() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from usuarios_permitidos where email = lower(coalesce(auth.jwt() ->> 'email','')))
$$;

create table if not exists periodos (
  id bigint generated always as identity primary key,
  anio int not null, mes int not null check (mes between 1 and 12), periodo int not null check (periodo between 1 and 3),
  precio_soporte numeric not null, precio_cambio numeric not null, precio_km numeric not null, iva numeric not null default 0.15,
  generado_en timestamptz not null default now(),
  unique (anio, mes, periodo)
);

create table if not exists kpi_mensual (
  anio int not null, mes int not null check (mes between 1 and 12),
  base numeric not null, respuesta numeric not null, calidad_tecnica numeric not null, calidad_servicio numeric not null,
  primary key (anio, mes)
);

create table if not exists ordenes (
  id bigint generated always as identity primary key,
  periodo_id bigint not null references periodos(id) on delete cascade,
  acta text not null check (acta in ('soporte','cambio')),
  codigo_dano text not null, telefono text not null, cliente text,
  fecha_asignacion timestamp, problema text, tipo_dano text, actividad text, fecha_atencion timestamp,
  departamento text, municipio text, tecnico text,
  km numeric not null default 0, pagada boolean not null default true, motivo_no_pago text,
  unique (periodo_id, codigo_dano)
);

create table if not exists reincidencias (
  id bigint generated always as identity primary key,
  anio int not null, mes int not null check (mes between 1 and 12), periodo int not null check (periodo between 1 and 3),
  telefono text not null, cliente text,
  unique (anio, mes, periodo, telefono)
);
create index if not exists reincidencias_telefono on reincidencias (telefono);

create table if not exists zonaje (
  departamento text not null, municipio text not null, distancia numeric not null,
  km_pagar numeric generated always as (greatest(distancia - 30, 0)) stored,
  primary key (departamento, municipio)
);

create table if not exists rutas (
  id bigint generated always as identity primary key,
  departamento text not null, municipios text[] not null, misma_ruta boolean not null,
  unique (departamento, municipios)
);

create table if not exists push_suscripciones (
  endpoint text primary key, email text not null, datos jsonb not null
);

alter table usuarios_permitidos enable row level security;
drop policy if exists ver_propio on usuarios_permitidos;
create policy ver_propio on usuarios_permitidos for select to authenticated
  using (email = lower(auth.jwt() ->> 'email'));

do $$
declare t text;
begin
  foreach t in array array['periodos','kpi_mensual','ordenes','reincidencias','zonaje','rutas','push_suscripciones'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists solo_permitidos on %I', t);
    execute format('create policy solo_permitidos on %I for all to authenticated using (es_permitido()) with check (es_permitido())', t);
    execute format('grant select, insert, update, delete on %I to authenticated', t);
  end loop;
end $$;
grant select on usuarios_permitidos to authenticated;

insert into zonaje (departamento, municipio, distancia) values
  ('NUEVA SEGOVIA','OCOTAL',0),
  ('NUEVA SEGOVIA','CIUDAD ANTIGUA',28),
  ('NUEVA SEGOVIA','DIPILTO',13),
  ('NUEVA SEGOVIA','EL JICARO',56),
  ('NUEVA SEGOVIA','JALAPA',68),
  ('NUEVA SEGOVIA','MACUELIZO',19),
  ('NUEVA SEGOVIA','MOZONTE',9),
  ('NUEVA SEGOVIA','MURRA',75),
  ('NUEVA SEGOVIA','QUILALI',78),
  ('NUEVA SEGOVIA','SAN FERNANDO',25),
  ('NUEVA SEGOVIA','SANTA MARIA',50),
  ('NUEVA SEGOVIA','WIWILI',116),
  ('MADRIZ','SOMOTO',0),
  ('MADRIZ','LAS SABANAS',21),
  ('MADRIZ','PALACAGUINA',23),
  ('MADRIZ','SAN JOSE DE CUSMAPA',33),
  ('MADRIZ','SAN JUAN DE RIO COCO',68),
  ('MADRIZ','SAN LUCAS',9),
  ('MADRIZ','TELPANECA',43),
  ('MADRIZ','TOTOGALPA',20),
  ('MADRIZ','YALAGUINA',12),
  ('ESTELI','ESTELI',0),
  ('ESTELI','CONDEGA',37),
  ('ESTELI','LA TRINIDAD',24),
  ('ESTELI','PUEBLO NUEVO',59),
  ('ESTELI','SAN JUAN DE LIMAY',47),
  ('ESTELI','SAN NICOLAS',26)
on conflict (departamento, municipio) do update set distancia = excluded.distancia;

-- CAMBIA este correo por el tuyo (en minúsculas) antes de ejecutar:
insert into usuarios_permitidos (email) values ('tu-correo@ejemplo.com') on conflict do nothing;
