-- Optional enquiry database for the Infinix website.
-- Run once in Supabase: SQL Editor, New query, paste, Run.
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('tech', 'game')),
  status text not null default 'new' check (status in ('new', 'replied', 'closed')),
  name text not null check (char_length(name) between 1 and 160),
  company text not null default '' check (char_length(company) <= 160),
  email text not null check (char_length(email) between 5 and 160),
  phone text not null default '' check (char_length(phone) <= 40),
  topic text not null default '' check (char_length(topic) <= 200),
  budget text not null default '' check (char_length(budget) <= 80),
  message text not null check (char_length(message) between 1 and 4000)
);
-- Who may read enquiries. Being signed in is not enough: the address must be on this list.
create table if not exists public.enquiry_admins (email text primary key);

alter table public.enquiries enable row level security;
alter table public.enquiry_admins enable row level security;

create or replace function public.is_enquiry_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.enquiry_admins a where lower(a.email) = lower(auth.jwt() ->> 'email'));
$$;
revoke all on function public.is_enquiry_admin() from public, anon;
grant execute on function public.is_enquiry_admin() to authenticated;

revoke all on public.enquiries, public.enquiry_admins from anon, authenticated;
grant insert (kind, name, company, email, phone, topic, budget, message) on public.enquiries to anon, authenticated;
grant select, delete on public.enquiries to authenticated;
grant update (status) on public.enquiries to authenticated;

drop policy if exists "visitors can send" on public.enquiries;
drop policy if exists "admins can read" on public.enquiries;
drop policy if exists "admins can update" on public.enquiries;
drop policy if exists "admins can delete" on public.enquiries;
create policy "visitors can send" on public.enquiries for insert to anon, authenticated with check (status = 'new');
create policy "admins can read" on public.enquiries for select to authenticated using (public.is_enquiry_admin());
create policy "admins can update" on public.enquiries for update to authenticated using (public.is_enquiry_admin()) with check (public.is_enquiry_admin());
create policy "admins can delete" on public.enquiries for delete to authenticated using (public.is_enquiry_admin());

-- Replace with the address you create under Authentication, Users, then run this line too.
-- insert into public.enquiry_admins (email) values ('you@example.com');
