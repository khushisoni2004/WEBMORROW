create extension if not exists pgcrypto;
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(), customer_name text, name text, business_name text not null,
  email text not null, phone text not null, industry text, website_type text not null,
  selected_features text[] default '{}', features text[] default '{}', design_style text,
  estimated_budget text, budget text, requirements text not null, source text default 'website',
  created_at timestamptz default now(), status text default 'new'
);
alter table public.enquiries enable row level security;
create policy "public can create enquiries" on public.enquiries for insert to anon with check (status = 'new');
create policy "authenticated admins can read" on public.enquiries for select to authenticated using (true);
create policy "authenticated admins can update" on public.enquiries for update to authenticated using (true) with check (true);
