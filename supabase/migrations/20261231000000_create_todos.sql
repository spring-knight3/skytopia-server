-- Create a small public demo todo list with row-level security enabled.
-- Run this through the Supabase SQL editor or the Supabase CLI.
create table if not exists public.todos (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 200),
  notes text,
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high')),
  completed boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists todos_created_at_idx
  on public.todos (created_at asc);

alter table public.todos enable row level security;

-- Demo policy: anyone with the anon key can read the shared todo list.
-- Tighten this to `auth.uid() = user_id` (with a user_id column) for private data.
create policy "Anyone can read todos"
  on public.todos
  for select
  to anon, authenticated
  using (true);

create policy "Authenticated users can create todos"
  on public.todos
  for insert
  to authenticated
  with check (true);

create policy "Authenticated users can update todos"
  on public.todos
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can delete todos"
  on public.todos
  for delete
  to authenticated
  using (true);

grant select on public.todos to anon, authenticated;
grant insert, update, delete on public.todos to authenticated;

-- Sample rows with fixed IDs so re-running the migration does not duplicate them.
insert into public.todos (id, title, notes, priority, completed)
values
  (
    '11111111-1111-4111-8111-111111111111',
    'Try the MiniSearch demo',
    'Search the catalog, then open any result to see the detail route.',
    'high',
    false
  ),
  (
    '22222222-2222-4222-8222-222222222222',
    'Check the API health endpoint',
    'The API reports Supabase status at /api/health.',
    'normal',
    false
  ),
  (
    '33333333-3333-4333-8333-333333333333',
    'Read the migration and policies',
    'Review RLS before switching to private per-user data.',
    'low',
    true
  )
on conflict (id) do nothing;
