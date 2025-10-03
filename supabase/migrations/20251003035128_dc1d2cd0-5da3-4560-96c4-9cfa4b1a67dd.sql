-- Fix search path security warning for update_mission_updated_at function
create or replace function public.update_mission_updated_at()
returns trigger 
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;