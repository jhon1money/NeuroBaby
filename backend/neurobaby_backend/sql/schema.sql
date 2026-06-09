-- Neurobaby Supabase/PostgreSQL schema
-- Run this in Supabase SQL Editor before starting the FastAPI backend.

create extension if not exists "pgcrypto";
create extension if not exists "citext";

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  email citext not null unique,
  password_hash text not null,
  full_name text not null,
  role text not null check (role in ('admin', 'receptionist', 'specialist')),
  is_active boolean not null default true,
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint admins_email_format check (email::text ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$')
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text not null,
  price numeric(10, 2) not null default 0 check (price >= 0),
  duration_minutes integer not null check (duration_minutes between 15 and 480),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.specialists (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  specialty text not null,
  bio text not null,
  photo_url text,
  email citext not null unique,
  phone text,
  years_experience integer not null default 0 check (years_experience between 0 and 80),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint specialists_email_format check (email::text ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
  constraint specialists_phone_format check (phone is null or phone ~ '^[0-9+() -]{7,32}$')
);

create table if not exists public.specialist_services (
  id uuid primary key default gen_random_uuid(),
  specialist_id uuid not null references public.specialists(id) on delete cascade,
  service_id uuid not null references public.services(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (specialist_id, service_id)
);

create table if not exists public.specialist_availability (
  id uuid primary key default gen_random_uuid(),
  specialist_id uuid not null references public.specialists(id) on delete cascade,
  day_of_week integer not null check (day_of_week between 0 and 6),
  start_time time not null,
  end_time time not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint availability_valid_range check (start_time < end_time),
  unique (specialist_id, day_of_week, start_time, end_time)
);

create table if not exists public.blocked_dates (
  id uuid primary key default gen_random_uuid(),
  specialist_id uuid not null references public.specialists(id) on delete cascade,
  block_date date not null,
  reason text not null,
  is_full_day boolean not null default true,
  start_time time,
  end_time time,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint blocked_date_valid_partial check (
    (is_full_day = true and start_time is null and end_time is null)
    or
    (is_full_day = false and start_time is not null and end_time is not null and start_time < end_time)
  )
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  public_code text not null unique,
  guardian_name text not null,
  patient_name text not null,
  patient_age integer not null check (patient_age between 0 and 21),
  email citext not null,
  phone text not null,
  service_id uuid not null references public.services(id),
  specialist_id uuid not null references public.specialists(id),
  appointment_date date not null,
  start_time time not null,
  end_time time not null,
  reason text not null,
  notes text,
  status text not null default 'pending' check (
    status in ('pending', 'confirmed', 'cancelled', 'completed', 'no_show', 'rescheduled')
  ),
  ip_address inet,
  user_agent text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint appointments_email_format check (email::text ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
  constraint appointments_phone_format check (phone ~ '^[0-9+() -]{7,32}$'),
  constraint appointments_valid_range check (start_time < end_time)
);

create table if not exists public.appointment_logs (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid not null references public.appointments(id) on delete cascade,
  action text not null,
  actor_type text not null check (actor_type in ('patient', 'admin', 'system')),
  actor_id uuid references public.admins(id) on delete set null,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.email_logs (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid references public.appointments(id) on delete set null,
  to_email citext not null,
  subject text not null,
  body text not null,
  status text not null default 'queued' check (status in ('queued', 'sent', 'failed')),
  error_message text,
  sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_services_active on public.services(is_active);
create index if not exists idx_specialists_active on public.specialists(is_active);
create index if not exists idx_specialist_services_service on public.specialist_services(service_id);
create index if not exists idx_availability_specialist_day on public.specialist_availability(specialist_id, day_of_week);
create index if not exists idx_blocked_dates_specialist_date on public.blocked_dates(specialist_id, block_date);
create index if not exists idx_appointments_public_code on public.appointments(public_code);
create index if not exists idx_appointments_date on public.appointments(appointment_date);
create index if not exists idx_appointments_specialist_date on public.appointments(specialist_id, appointment_date);
create index if not exists idx_appointments_status on public.appointments(status);

-- Prevent two active appointments from starting at the same time with the same specialist.
-- The API also checks duration overlap before insert, so longer sessions cannot collide.
create unique index if not exists uq_appointments_busy_slot
on public.appointments(specialist_id, appointment_date, start_time)
where status in ('pending', 'confirmed', 'rescheduled');

drop trigger if exists set_admins_updated_at on public.admins;
create trigger set_admins_updated_at before update on public.admins
for each row execute function public.set_updated_at();

drop trigger if exists set_services_updated_at on public.services;
create trigger set_services_updated_at before update on public.services
for each row execute function public.set_updated_at();

drop trigger if exists set_specialists_updated_at on public.specialists;
create trigger set_specialists_updated_at before update on public.specialists
for each row execute function public.set_updated_at();

drop trigger if exists set_specialist_services_updated_at on public.specialist_services;
create trigger set_specialist_services_updated_at before update on public.specialist_services
for each row execute function public.set_updated_at();

drop trigger if exists set_specialist_availability_updated_at on public.specialist_availability;
create trigger set_specialist_availability_updated_at before update on public.specialist_availability
for each row execute function public.set_updated_at();

drop trigger if exists set_blocked_dates_updated_at on public.blocked_dates;
create trigger set_blocked_dates_updated_at before update on public.blocked_dates
for each row execute function public.set_updated_at();

drop trigger if exists set_appointments_updated_at on public.appointments;
create trigger set_appointments_updated_at before update on public.appointments
for each row execute function public.set_updated_at();

drop trigger if exists set_appointment_logs_updated_at on public.appointment_logs;
create trigger set_appointment_logs_updated_at before update on public.appointment_logs
for each row execute function public.set_updated_at();

drop trigger if exists set_email_logs_updated_at on public.email_logs;
create trigger set_email_logs_updated_at before update on public.email_logs
for each row execute function public.set_updated_at();

-- RLS recommendations:
-- The FastAPI backend must use SUPABASE_SERVICE_ROLE_KEY only on the server.
-- Never expose the service role key in the frontend.
-- With RLS enabled and no anon policies, browser clients cannot read/write tables directly.
alter table public.admins enable row level security;
alter table public.services enable row level security;
alter table public.specialists enable row level security;
alter table public.specialist_services enable row level security;
alter table public.specialist_availability enable row level security;
alter table public.blocked_dates enable row level security;
alter table public.appointments enable row level security;
alter table public.appointment_logs enable row level security;
alter table public.email_logs enable row level security;

