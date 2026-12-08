create table if not exists public.contact_enquiries (
  id uuid primary key,
  full_name text not null,
  phone text not null,
  email text not null,
  service text not null,
  description text not null,
  ip_address text,
  user_agent text,
  created_at timestamptz not null default now()
);

alter table public.contact_enquiries enable row level security;
