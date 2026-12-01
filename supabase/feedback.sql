create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  name text not null default '' check (char_length(name) <= 40),
  message text not null check (char_length(message) between 1 and 1000),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.feedback enable row level security;

create policy "Visitors can read approved feedback"
  on public.feedback for select to anon
  using (approved = true);

create policy "Visitors can submit feedback for review"
  on public.feedback for insert to anon
  with check (approved = false);
