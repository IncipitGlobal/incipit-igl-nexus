-- Create user roles system for secure authentication
-- This prevents privilege escalation attacks by separating roles from user profiles

-- Create the app_role enum
create type public.app_role as enum ('admin', 'moderator', 'user');

-- Create user_roles table
create table public.user_roles (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users(id) on delete cascade not null,
    role app_role not null,
    created_at timestamp with time zone default now(),
    unique (user_id, role)
);

-- Enable RLS
alter table public.user_roles enable row level security;

-- Create security definer function to check app roles (different name to avoid conflict)
create or replace function public.has_app_role(_user_id uuid, _role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id
      and role = _role
  )
$$;

-- RLS policies
create policy "Users can view their own roles"
on public.user_roles
for select
to authenticated
using (user_id = auth.uid());

create policy "Admins can view all roles"
on public.user_roles
for select
to authenticated
using (public.has_app_role(auth.uid(), 'admin'));

create policy "Admins can manage all roles"
on public.user_roles
for all
to authenticated
using (public.has_app_role(auth.uid(), 'admin'))
with check (public.has_app_role(auth.uid(), 'admin'));

-- Insert admin role for moooh.net@gmail.com
insert into public.user_roles (user_id, role)
select id, 'admin'::app_role
from auth.users
where email = 'moooh.net@gmail.com'
on conflict (user_id, role) do nothing;

-- Create missions table for admin to manage
create table public.missions (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    description text not null,
    brand text not null,
    reward numeric not null,
    category text not null,
    difficulty text not null check (difficulty in ('Easy', 'Medium', 'Hard')),
    duration_days integer not null,
    is_active boolean default true,
    requirements jsonb default '[]'::jsonb,
    created_at timestamp with time zone default now(),
    updated_at timestamp with time zone default now()
);

alter table public.missions enable row level security;

create policy "Everyone can view active missions"
on public.missions
for select
using (is_active = true);

create policy "Admins can manage missions"
on public.missions
for all
using (public.has_app_role(auth.uid(), 'admin'))
with check (public.has_app_role(auth.uid(), 'admin'));

-- Create user_missions tracking table
create table public.user_missions (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users(id) on delete cascade not null,
    mission_id uuid references public.missions(id) on delete cascade not null,
    status text not null check (status in ('available', 'in_progress', 'completed', 'locked')),
    progress numeric default 0,
    started_at timestamp with time zone,
    completed_at timestamp with time zone,
    reward_claimed boolean default false,
    created_at timestamp with time zone default now(),
    unique (user_id, mission_id)
);

alter table public.user_missions enable row level security;

create policy "Users can view their own missions"
on public.user_missions
for select
using (user_id = auth.uid());

create policy "Users can update their own missions"
on public.user_missions
for update
using (user_id = auth.uid());

create policy "Users can insert their own missions"
on public.user_missions
for insert
with check (user_id = auth.uid());

-- Create farming transactions table
create table public.farming_transactions (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users(id) on delete cascade not null,
    pool_name text not null,
    transaction_type text not null check (transaction_type in ('stake', 'unstake', 'claim')),
    amount numeric not null,
    token text not null,
    apy_rate numeric,
    created_at timestamp with time zone default now()
);

alter table public.farming_transactions enable row level security;

create policy "Users can view their own farming transactions"
on public.farming_transactions
for select
using (user_id = auth.uid());

create policy "Users can create farming transactions"
on public.farming_transactions
for insert
with check (user_id = auth.uid());

-- Create savings transactions table  
create table public.savings_transactions (
    id uuid primary key default gen_random_uuid(),
    user_id uuid references auth.users(id) on delete cascade not null,
    account_type text not null check (account_type in ('flexible', 'fixed_30', 'fixed_90', 'fixed_180')),
    transaction_type text not null check (transaction_type in ('deposit', 'withdraw', 'interest')),
    amount numeric not null,
    token text not null,
    apy_rate numeric,
    created_at timestamp with time zone default now()
);

alter table public.savings_transactions enable row level security;

create policy "Users can view their own savings transactions"
on public.savings_transactions
for select
using (user_id = auth.uid());

create policy "Users can create savings transactions"
on public.savings_transactions
for insert
with check (user_id = auth.uid());

-- Create trigger to update mission updated_at
create or replace function public.update_mission_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_missions_updated_at
before update on public.missions
for each row
execute function public.update_mission_updated_at();