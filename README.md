# Competenze Future Bari — Funnel "Consulente Estetica Certificata"

Landing page, quiz di candidatura con scoring e pannello admin per il
funnel di acquisizione del corso **Consulente Estetica Certificata**
(Competenze Future – Accademia Puglia, sede di Bari).

Stack: Next.js (App Router, Server Actions), TypeScript, Tailwind CSS,
Supabase (database), Resend (email transazionali).

## Cosa contiene il repository

- `src/app/(site)` — landing page pubblica, quiz (`/candidatura`), privacy.
- `src/app/admin` — pannello admin protetto da login (`/admin`): gestione
  domande/opzioni/punteggi del quiz, copy e soglie delle pagine risultato
  (A/B/C), elenco candidature con stato CRM.
- `src/lib` — logica di scoring, repository Supabase, autenticazione admin,
  invio email, validazioni.
- `supabase/schema.sql` e `supabase/seed.sql` — schema del database e
  contenuto iniziale del quiz.
- `docs/` — tutta la parte non-codice del brief: strategia Meta/Google Ads,
  script di vendita, CRM, automazioni, KPI, checklist privacy e materiali
  mancanti. Vedi [`docs/README.md`](./docs/README.md).

## Come funziona il quiz

Le domande, le opzioni e i relativi punteggi **non sono hardcoded**: vivono
nel database Supabase e si modificano dal pannello `/admin/quiz` senza
bisogno di un nuovo deploy. Ad ogni invio del quiz, il server:

1. Rilegge le domande attive dal database (il client non può falsificare i
   punteggi inviando valori arbitrari).
2. Calcola un punteggio 0-100 e una classificazione interna a 4 livelli
   (`priority` / `compatible` / `to_review` / `low_priority`).
3. Confronta il punteggio con le soglie configurate in `/admin/risultati`
   per decidere quale delle 3 pagine di risultato mostrare (A/B/C) — il
   punteggio numerico non viene mai mostrato alla candidata.
4. Salva la candidatura su Supabase e invia un'email di conferma alla
   candidata + una notifica interna, via Resend.

## Setup locale

### 1. Requisiti

- Node.js 20+
- Un progetto [Supabase](https://supabase.com) (piano gratuito sufficiente)
- Un account [Resend](https://resend.com) con un dominio email verificato

### 2. Installazione

```bash
npm install
cp .env.example .env.local
```

### 3. Database

Nel progetto Supabase, apri **SQL Editor** ed esegui in ordine:

1. `supabase/schema.sql` — crea le tabelle (`quiz_questions`,
   `quiz_options`, `quiz_results`, `candidature`) con Row Level Security
   abilitata e nessuna policy pubblica: l'app vi accede solo dal server con
   la Service Role Key, mai dal browser.
2. `supabase/seed.sql` — inserisce le 10 domande del quiz e le 3 pagine
   risultato di partenza (eseguilo **una sola volta**, su un database
   vuoto: da lì in avanti modifica il quiz da `/admin/quiz`, non da SQL).

Recupera `SUPABASE_URL` e la **Service Role Key** (non la `anon` key) da
Project Settings → API, e valorizzale in `.env.local`.

### 4. Email (Resend)

Crea una API key su Resend, verifica il dominio del mittente e imposta
`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `LEAD_NOTIFICATION_EMAIL` in
`.env.local`. Senza queste variabili l'app funziona comunque: le email
vengono semplicemente saltate con un warning in console (utile in sviluppo).

### 5. Pannello admin

```bash
npm run admin:hash-password -- "una-password-robusta"
```

Copia l'output (`ADMIN_PASSWORD_HASH=...`) in `.env.local`, imposta anche
`ADMIN_USERNAME` e genera `ADMIN_SESSION_SECRET` con:

```bash
openssl rand -base64 32
```

### 6. Avvio

```bash
npm run dev
```

- Sito pubblico: http://localhost:3000
- Pannello admin: http://localhost:3000/admin/login

## Script disponibili

- `npm run dev` — sviluppo locale
- `npm run build` — build di produzione
- `npm run start` — avvio in produzione
- `npm run lint` — ESLint
- `npm run admin:hash-password -- "password"` — genera l'hash per
  `ADMIN_PASSWORD_HASH`

## Deploy

Qualsiasi hosting compatibile con Next.js App Router (es. Vercel). Imposta
tutte le variabili di `.env.example` nelle variabili d'ambiente
dell'hosting — **`SUPABASE_SERVICE_ROLE_KEY` e `ADMIN_SESSION_SECRET` non
vanno mai committati né esposti come variabili `NEXT_PUBLIC_*`**.

## Prima di andare online

Il sito è funzionante ma contiene contenuti segnaposto realistici (nome
sede, testimonianze, programma, numero di telefono). Prima di attivare le
campagne a pagamento, segui:

- [`docs/missing-materials-checklist.md`](./docs/missing-materials-checklist.md) — materiali reali da fornire
- [`docs/privacy-checklist.md`](./docs/privacy-checklist.md) — consensi, cookie, diciture da verificare legalmente

## Note tecniche per chi continua lo sviluppo

Questo progetto usa **Next.js 16**, che introduce alcune differenze
rispetto a versioni precedenti che potresti avere in memoria/training:

- Middleware è stato rinominato **Proxy** (`src/proxy.ts`, non
  `middleware.ts`).
- `params` e `searchParams` sono `Promise` da awaitare.
- Le Server Actions (`"use server"`) sono chiamate **Server Functions**.

Prima di modificare aree non familiari, consulta
`node_modules/next/dist/docs/` (installato in locale) invece di affidarti
solo alla memoria.
