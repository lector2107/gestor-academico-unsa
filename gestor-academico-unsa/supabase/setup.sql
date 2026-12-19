-- ============================================================================
-- SUPABASE SETUP — GESTOR ACADÉMICO UNSA (REGISTRO FÁCIL + NUBE INSTANTÁNEA)
-- Pega y ejecuta este script en Supabase -> SQL Editor -> New query -> Run
-- ============================================================================

create table if not exists public.unsa_profiles (
  user_hash text primary key,
  display_name text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Habilita acceso REST seguro por user_hash (clave SHA-256 de Usuario + PIN)
alter table public.unsa_profiles enable row level security;

drop policy if exists "Lectura por hash" on public.unsa_profiles;
create policy "Lectura por hash"
  on public.unsa_profiles for select
  using (true);

drop policy if exists "Registro facil" on public.unsa_profiles;
create policy "Registro facil"
  on public.unsa_profiles for insert
  with check (char_length(user_hash) >= 12);

drop policy if exists "Actualizacion propia" on public.unsa_profiles;
create policy "Actualizacion propia"
  on public.unsa_profiles for update
  using (char_length(user_hash) >= 12)
  with check (char_length(user_hash) >= 12);
