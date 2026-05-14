-- Rulează în Supabase: SQL Editor → New query → Paste → Run
-- Tabele separate de auth.users (schema auth).

create table if not exists public.app_users (
  id text primary key,
  email text not null unique,
  password_hash text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.app_profiles (
  id text primary key,
  user_id text not null unique references public.app_users (id) on delete cascade,
  public_slug text not null unique,
  display_name text not null,
  bike_model text,
  bike_year text,
  blood_type text,
  allergies text,
  ice_contact_name text,
  ice_contact_phone text,
  medical_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists app_profiles_public_slug_idx
  on public.app_profiles (public_slug);

alter table public.app_users enable row level security;
alter table public.app_profiles enable row level security;
-- Fără politici pentru rolul anon: acces doar prin service_role din serverul Next.

comment on table public.app_users is 'RiderTag: conturi locale (email + parolă hash).';
comment on table public.app_profiles is 'RiderTag: profil urgență + slug public pentru QR.';
