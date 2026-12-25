-- Usuarios y roles. Ejecutar despues de supabase_actas_lgb.sql. Se puede repetir.
create extension if not exists pgcrypto with schema extensions;
alter table usuarios_permitidos add column if not exists rol text not null default 'usuario' check (rol in ('admin','usuario'));

create or replace function es_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from usuarios_permitidos where email = lower(coalesce(auth.jwt() ->> 'email','')) and rol = 'admin')
$$;

-- "Juan" se guarda como juan@actas.local
create or replace function a_correo(usuario text) returns text language sql immutable as $$
  select case when position('@' in usuario) > 0 then lower(trim(usuario)) else lower(trim(usuario)) || '@actas.local' end
$$;

-- Funcion interna: nadie puede llamarla desde la app
create or replace function _crear_usuario(p_email text, p_clave text, p_rol text) returns void
language plpgsql security definer set search_path = public, extensions as $$
declare nuevo uuid := gen_random_uuid();
begin
  if not exists (select 1 from auth.users where email = p_email) then
    insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
      confirmation_token, recovery_token, email_change_token_new, email_change)
    values ('00000000-0000-0000-0000-000000000000', nuevo, 'authenticated', 'authenticated', p_email,
      crypt(p_clave, gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', '');
    insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)
    values (gen_random_uuid(), nuevo, nuevo::text, 'email',
      jsonb_build_object('sub', nuevo::text, 'email', p_email, 'email_verified', true), now(), now(), now());
  end if;
  insert into usuarios_permitidos (email, rol) values (p_email, p_rol) on conflict (email) do update set rol = excluded.rol;
end $$;

create or replace function admin_crear_usuario(p_usuario text, p_clave text, p_rol text default 'usuario') returns void
language plpgsql security definer set search_path = public as $$
begin
  if not es_admin() then raise exception 'Solo un administrador puede hacer esto'; end if;
  if trim(p_usuario) !~ '^[A-Za-z0-9._@-]{3,}$' then raise exception 'Usuario no valido (minimo 3 caracteres, sin espacios)'; end if;
  if length(p_clave) < 8 then raise exception 'La contraseña debe tener al menos 8 caracteres'; end if;
  if exists (select 1 from auth.users where email = a_correo(p_usuario)) then raise exception 'Ese usuario ya existe'; end if;
  perform _crear_usuario(a_correo(p_usuario), p_clave, p_rol);
end $$;

create or replace function admin_listar_usuarios() returns table (email text, rol text)
language plpgsql security definer set search_path = public as $$
begin
  if not es_admin() then raise exception 'Solo un administrador puede hacer esto'; end if;
  return query select u.email, u.rol from usuarios_permitidos u order by u.email;
end $$;

create or replace function admin_cambiar_clave(p_email text, p_clave text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not es_admin() then raise exception 'Solo un administrador puede hacer esto'; end if;
  if length(p_clave) < 8 then raise exception 'La contraseña debe tener al menos 8 caracteres'; end if;
  update auth.users set encrypted_password = crypt(p_clave, gen_salt('bf')), updated_at = now() where auth.users.email = p_email;
end $$;

create or replace function admin_eliminar_usuario(p_email text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not es_admin() then raise exception 'Solo un administrador puede hacer esto'; end if;
  if p_email = lower(auth.jwt() ->> 'email') then raise exception 'No puedes eliminar tu propio usuario'; end if;
  delete from usuarios_permitidos where usuarios_permitidos.email = p_email;
  delete from auth.users where auth.users.email = p_email;
end $$;

revoke all on function _crear_usuario(text,text,text) from public, anon, authenticated;
do $$
declare f text;
begin
  foreach f in array array['admin_crear_usuario(text,text,text)','admin_listar_usuarios()','admin_cambiar_clave(text,text)','admin_eliminar_usuario(text)'] loop
    execute format('revoke all on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop;
end $$;
