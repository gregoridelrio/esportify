-- Permitir que los clientes accedan al esquema public.
grant usage on schema public to anon, authenticated;

-- Deportes disponibles en Esportify.
create table public.sports (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  icon text,
  created_at timestamptz not null default now()
);

-- Barrios disponibles para mantener nombres consistentes.
create table public.neighborhoods (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

-- Pistas deportivas.
create table public.courts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  sport_id uuid not null references public.sports(id),
  neighborhood_id uuid not null references public.neighborhoods(id),
  location extensions.geography(point, 4326) not null,
  has_lighting boolean not null default false,
  is_covered boolean not null default false,
  created_at timestamptz not null default now()
);

-- Servicios y comodidades.
create table public.amenities (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

-- Relación muchos-a-muchos entre pistas y servicios.
create table public.court_amenities (
  court_id uuid not null references public.courts(id) on delete cascade,
  amenity_id uuid not null references public.amenities(id) on delete cascade,
  primary key (court_id, amenity_id)
);

-- Índice espacial para acelerar las consultas por ubicación.
create index courts_location_gix
  on public.courts using gist (location);

-- Índices para búsquedas y relaciones.
create index courts_sport_id_idx on public.courts(sport_id);
create index courts_neighborhood_id_idx on public.courts(neighborhood_id);
create index court_amenities_amenity_id_idx
  on public.court_amenities(amenity_id);

  
-- Perfil asociado a cada usuario de Supabase Auth.
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'user'
    check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

-- Fotografías asociadas a cada pista.
-- La imagen se almacenará en Supabase Storage;
-- aquí guardaremos su ruta dentro del bucket.
create table public.court_images (
  id uuid primary key default gen_random_uuid(),
  court_id uuid not null references public.courts(id) on delete cascade,
  storage_path text not null unique,
  alt_text text,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index court_images_court_id_idx
  on public.court_images(court_id);


-- Crea automáticamente el perfil de cada usuario nuevo.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, role)
  values (
    new.id,
    new.raw_user_meta_data ->> 'display_name',
    'user'
  );

  return new;
end;
$$;

-- Evita que los clientes invoquen directamente la función.
revoke execute on function public.handle_new_user()
from public, anon, authenticated;

-- Ejecuta la función al crear una cuenta en Supabase Auth.
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- Activar Row Level Security en todas las tablas.
alter table public.sports enable row level security;
alter table public.neighborhoods enable row level security;
alter table public.courts enable row level security;
alter table public.amenities enable row level security;
alter table public.court_amenities enable row level security;
alter table public.profiles enable row level security;
alter table public.court_images enable row level security;


-- Comprueba el rol del usuario autenticado.
-- SECURITY DEFINER permite consultar profiles sin provocar
-- una recursión con las políticas RLS de esa misma tabla.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = (select auth.uid())
      and p.role = 'admin'
  );
$$;

-- Solo los usuarios autenticados necesitan usar esta función
-- a través de las políticas de seguridad.
revoke execute on function public.is_admin()
from public, anon, authenticated;

grant execute on function public.is_admin()
to authenticated;

-- Permitir lectura pública del contenido de Esportify.
grant select on
  public.sports,
  public.neighborhoods,
  public.courts,
  public.amenities,
  public.court_amenities,
  public.court_images
to anon, authenticated;

-- Permitir operaciones de escritura a nivel de permisos SQL.
-- RLS limitará estas operaciones exclusivamente al administrador.
grant insert, update, delete on
  public.sports,
  public.neighborhoods,
  public.courts,
  public.amenities,
  public.court_amenities,
  public.court_images
to authenticated;

-- Los clientes no pueden modificar perfiles directamente.
revoke all on table public.profiles from anon, authenticated;

-- Los usuarios autenticados pueden consultar perfiles;
-- RLS limitará la lectura a su propio perfil o al administrador.
grant select on table public.profiles to authenticated;

-- Lectura pública del contenido.
create policy "Public can read sports"
on public.sports
for select to anon, authenticated
using (true);

create policy "Public can read neighborhoods"
on public.neighborhoods
for select to anon, authenticated
using (true);

create policy "Public can read courts"
on public.courts
for select to anon, authenticated
using (true);

create policy "Public can read amenities"
on public.amenities
for select to anon, authenticated
using (true);

create policy "Public can read court amenities"
on public.court_amenities
for select to anon, authenticated
using (true);

create policy "Public can read court images"
on public.court_images
for select to anon, authenticated
using (true);

-- Solo el administrador puede modificar el contenido.
create policy "Admins manage sports"
on public.sports
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

create policy "Admins manage neighborhoods"
on public.neighborhoods
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

create policy "Admins manage courts"
on public.courts
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

create policy "Admins manage amenities"
on public.amenities
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

create policy "Admins manage court amenities"
on public.court_amenities
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

create policy "Admins manage court images"
on public.court_images
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

-- Cada usuario puede consultar su propio perfil.
-- El administrador puede consultar todos los perfiles.
create policy "Users read own profile or admins read all"
on public.profiles
for select to authenticated
using (
  id = (select auth.uid())
  or (select public.is_admin())
);



-- Devuelve las pistas con el formato que espera el frontend.
create or replace function public.get_courts()
returns table (
  id uuid,
  name text,
  sport text,
  neighborhood text,
  address text,
  latitude double precision,
  longitude double precision,
  description text,
  amenities text[]
)
language sql
stable
security invoker
set search_path = ''
as $$
  select
    c.id,
    c.name,
    s.name as sport,
    n.name as neighborhood,
    null::text as address,
    extensions.st_y(c.location::extensions.geometry) as latitude,
    extensions.st_x(c.location::extensions.geometry) as longitude,
    c.description,
    coalesce(
      ca.amenities,
      array[]::text[]
    ) as amenities
  from public.courts c
  join public.sports s
    on s.id = c.sport_id
  join public.neighborhoods n
    on n.id = c.neighborhood_id
  left join lateral (
    select array_agg(a.name order by a.name) as amenities
    from public.court_amenities cam
    join public.amenities a
      on a.id = cam.amenity_id
    where cam.court_id = c.id
  ) ca on true;
$$;

-- Permite consultar las pistas mediante RPC sin iniciar sesión.
grant execute on function public.get_courts()
to anon, authenticated;

-- Solo los administradores pueden subir imágenes.
create policy "Admins can upload court images"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'court-images'
  and (select public.is_admin())
);

-- Solo los administradores pueden modificar imágenes.
create policy "Admins can update court images"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'court-images'
  and (select public.is_admin())
)
with check (
  bucket_id = 'court-images'
  and (select public.is_admin())
);

-- Solo los administradores pueden eliminar imágenes.
create policy "Admins can delete court images"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'court-images'
  and (select public.is_admin())
);
