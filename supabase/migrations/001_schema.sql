-- ============================================================
-- ROCHTAXHUMAN — Schema inicial
-- Ejecuta esto en Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- Perfiles de usuario (candidatos y empresas)
create table if not exists profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  role        text not null default 'candidate', -- 'candidate' | 'business'
  name        text,
  lastname    text,
  phone       text,
  company_name text,
  country     text,
  state       text,
  created_at  timestamptz default now()
);

-- Trigger: crea un perfil vacío cada vez que alguien se registra
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into profiles (id) values (new.id);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- Ofertas de empleo
create table if not exists jobs (
  id              uuid primary key default gen_random_uuid(),
  company_id      uuid references profiles(id) on delete cascade,
  title           text not null,
  description     text,
  location        text,
  location_type   text,  -- 'remote' | 'onsite' | 'hybrid'
  contract_type   text,
  salary          text,
  show_salary     boolean default true,
  years_exp       text,
  min_age         text,
  max_age         text,
  min_studies     text,
  vacancies       int default 1,
  status          text default 'pending', -- 'pending' | 'open' | 'closed'
  created_at      timestamptz default now()
);

-- Candidaturas
create table if not exists applications (
  id            uuid primary key default gen_random_uuid(),
  job_id        uuid references jobs(id) on delete cascade,
  candidate_id  uuid references profiles(id) on delete cascade,
  resume_url    text,
  salary_exp    text,
  disability    text,
  status        text default 'sent', -- 'sent' | 'reviewed' | 'rejected' | 'accepted'
  created_at    timestamptz default now(),
  unique(job_id, candidate_id)
);

-- Favoritos
create table if not exists favorites (
  id            uuid primary key default gen_random_uuid(),
  candidate_id  uuid references profiles(id) on delete cascade,
  job_id        uuid references jobs(id) on delete cascade,
  created_at    timestamptz default now(),
  unique(candidate_id, job_id)
);

-- ── Row Level Security ─────────────────────────────────────
alter table profiles     enable row level security;
alter table jobs         enable row level security;
alter table applications enable row level security;
alter table favorites    enable row level security;

-- profiles: cada uno ve y edita solo el suyo
create policy "Ver propio perfil"   on profiles for select using (auth.uid() = id);
create policy "Editar propio perfil" on profiles for update using (auth.uid() = id);

-- jobs: cualquiera puede ver trabajos abiertos; solo el dueño edita
create policy "Ver trabajos abiertos" on jobs for select using (status = 'open' or company_id = auth.uid());
create policy "Empresa crea trabajos" on jobs for insert with check (company_id = auth.uid());
create policy "Empresa edita sus trabajos" on jobs for update using (company_id = auth.uid());

-- applications: candidato ve las suyas; empresa ve las de sus ofertas
create policy "Ver propias candidaturas" on applications for select
  using (candidate_id = auth.uid() or job_id in (select id from jobs where company_id = auth.uid()));
create policy "Candidato aplica" on applications for insert with check (candidate_id = auth.uid());

-- favorites
create policy "Ver favoritos propios" on favorites for select using (candidate_id = auth.uid());
create policy "Añadir favorito"       on favorites for insert with check (candidate_id = auth.uid());
create policy "Eliminar favorito"     on favorites for delete using (candidate_id = auth.uid());
