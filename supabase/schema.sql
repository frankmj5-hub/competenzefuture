-- Competenze Future Bari — schema del funnel "Consulente Estetica Certificata"
--
-- Tutte le tabelle hanno Row Level Security abilitata e NESSUNA policy per i
-- ruoli `anon` / `authenticated`: l'applicazione non chiama mai Supabase dal
-- browser, solo dal server con la Service Role Key (che bypassa sempre RLS).
-- Questo tiene il database completamente chiuso a chiunque non passi dal
-- backend Next.js.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Funzione di utilità per aggiornare updated_at
-- ---------------------------------------------------------------------------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- ---------------------------------------------------------------------------
-- quiz_questions / quiz_options — contenuto del quiz, modificabile da /admin
-- ---------------------------------------------------------------------------
create table if not exists quiz_questions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  helper text,
  motivational text,
  order_index integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger quiz_questions_set_updated_at
  before update on quiz_questions
  for each row execute function set_updated_at();

create table if not exists quiz_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references quiz_questions(id) on delete cascade,
  value text not null,
  label text not null,
  score integer not null default 0,
  order_index integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (question_id, value)
);

create trigger quiz_options_set_updated_at
  before update on quiz_options
  for each row execute function set_updated_at();

create index if not exists quiz_options_question_id_idx on quiz_options (question_id);

-- ---------------------------------------------------------------------------
-- quiz_results — copy e soglie di punteggio per i 3 esiti (A/B/C)
-- ---------------------------------------------------------------------------
create table if not exists quiz_results (
  id uuid primary key default gen_random_uuid(),
  tier text not null unique check (tier in ('A', 'B', 'C')),
  min_score integer not null default 0,
  title text not null,
  body text not null,
  cta_label text not null,
  cta_href text not null default '/candidatura',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger quiz_results_set_updated_at
  before update on quiz_results
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- candidature — lead raccolti dal quiz (CRM minimale)
-- ---------------------------------------------------------------------------
create table if not exists candidature (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  nome text not null,
  cognome text not null,
  telefono text not null,
  email text not null,
  comune text,
  fascia_oraria text,

  answers jsonb not null default '{}'::jsonb,
  score integer not null,
  classification text not null check (
    classification in ('priority', 'compatible', 'to_review', 'low_priority')
  ),
  result_tier text not null check (result_tier in ('A', 'B', 'C')),

  status text not null default 'nuovo_lead',
  notes text,

  consent_privacy boolean not null default false,
  consent_contact boolean not null default false,
  consent_timestamp timestamptz,
  consent_version text,

  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  page_url text,

  confirmation_email_sent_at timestamptz,
  internal_notification_sent_at timestamptz
);

create trigger candidature_set_updated_at
  before update on candidature
  for each row execute function set_updated_at();

create index if not exists candidature_status_idx on candidature (status);
create index if not exists candidature_created_at_idx on candidature (created_at desc);

-- ---------------------------------------------------------------------------
-- Row Level Security — chiuso di default, accesso solo via service role
-- ---------------------------------------------------------------------------
alter table quiz_questions enable row level security;
alter table quiz_options enable row level security;
alter table quiz_results enable row level security;
alter table candidature enable row level security;
