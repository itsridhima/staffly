-- Staffly schema (already applied to the staffly-app Supabase project).
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  staffly_id text not null unique,
  email text,
  address jsonb,
  created_at timestamptz not null default now()
);
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  booking_code text not null unique,
  role text not null,
  answers jsonb not null default '{}'::jsonb,
  start_date date not null,
  time_slot text not null,
  gender_pref text not null default 'No preference',
  address jsonb not null,
  total integer not null check (total >= 0),
  payment_method text not null,
  status text not null default 'confirmed',
  created_at timestamptz not null default now()
);
create index bookings_user_created on public.bookings (user_id, created_at desc);
alter table public.profiles enable row level security;
alter table public.bookings enable row level security;
create policy profiles_select_own on public.profiles for select to authenticated using (auth.uid() = id);
create policy profiles_update_own on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy bookings_select_own on public.bookings for select to authenticated using (auth.uid() = user_id);
create policy bookings_insert_own on public.bookings for insert to authenticated with check (auth.uid() = user_id);
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare sid text;
begin
  loop
    sid := 'STF-' || lpad((floor(random() * 90000) + 10000)::int::text, 5, '0');
    exit when not exists (select 1 from public.profiles where staffly_id = sid);
  end loop;
  insert into public.profiles (id, staffly_id, email) values (new.id, sid, new.email);
  return new;
end $$;
revoke all on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
