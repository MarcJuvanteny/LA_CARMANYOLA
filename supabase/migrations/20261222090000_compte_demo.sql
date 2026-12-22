-- Compte de demo (portfolio): entra amb un usuari fictici, però el que té efecte fora del panell queda bloquejat
-- (correus i avisos reals, fotos pujades) i la IA va amb un límit més baix. Veure src/lib/demo.ts.

create table if not exists public.demo_users (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- Només la service role hi escriu (npm run demo:usuari). Sense polítiques: cap sessió no la pot llegir directament.
alter table public.demo_users enable row level security;

create or replace function public.is_demo()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.demo_users d where d.user_id = (select auth.uid()));
$$;

revoke execute on function public.is_demo() from public, anon;
grant execute on function public.is_demo() to authenticated, service_role;
