create table if not exists public.responses (
  id uuid primary key default gen_random_uuid(),
  submitted_at timestamptz not null default now(),
  answers jsonb not null
);

alter table public.responses enable row level security;
