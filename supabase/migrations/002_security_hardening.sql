-- BodyReset security hardening.
-- Run this after 001_bodyreset.sql in the Supabase SQL editor.

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute procedure public.set_updated_at();

-- This function is only intended to run through the auth trigger, never as a
-- client-callable RPC endpoint.
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- Keep the trigger function callable by the database auth trigger owner.
grant execute on function public.handle_new_user() to service_role;
