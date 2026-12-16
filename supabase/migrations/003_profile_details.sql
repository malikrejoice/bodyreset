alter table public.profiles add column if not exists age smallint check (age is null or age between 13 and 120);
alter table public.profiles add column if not exists height_cm numeric(5,1) check (height_cm is null or height_cm between 80 and 250);
alter table public.profiles add column if not exists activity_level text not null default 'Moderate' check (activity_level in ('Low', 'Moderate', 'High'));
