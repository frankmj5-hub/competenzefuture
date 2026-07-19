# Tracciamento ed eventi

## Eventi già implementati

Il quiz (`src/components/quiz/quiz-wizard.tsx`) invia questi eventi tramite
`src/lib/analytics.ts` (che inoltra a `gtag` e `fbq` **solo se l'utente ha
accettato i cookie di misurazione/marketing** — vedi
`src/components/layout/cookie-banner.tsx` e
`src/components/layout/analytics-scripts.tsx`):

| Evento | Quando |
| --- | --- |
| `QuizStart` | La candidata clicca "Inizia il test" |
| `Quiz25` / `Quiz50` / `Quiz75` | Superamento del 25% / 50% / 75% delle schermate del quiz |
| `Lead` | Candidatura inviata con successo (qualsiasi esito A/B/C) |
| `QualifiedLead` | Candidatura inviata con esito A (punteggio ≥ soglia configurata in `/admin/risultati`) |

`PageView` è coperto automaticamente da GA4/Meta Pixel una volta caricati.

## Eventi da collegare lato CRM / back-office (non nel codice frontend)

Questi corrispondono a fasi successive alla candidatura, quindi vanno
inviati dal CRM o da un webhook su cambio di `status` in `candidature`
(vedi `crm-pipeline.md`), non dal browser:

- `Booking` (prenotazione colloquio)
- `PhoneCallCompleted`
- `InPersonAppointment`
- `ShowUp`
- `ApplicationApproved`
- `DepositPaid`
- `Enrollment`
- `PurchaseValue`

Per campagne ottimizzate su questi eventi, inviarli a Meta tramite
Conversions API (server-side, con `event_id` coerente per evitare doppio
conteggio con il Pixel) e a Google Ads come conversioni offline importate,
associate al `gclid`/`utm` salvato in `candidature.page_url` e
`utm_*`.

## KPI principali da monitorare

- Costo per candidatura (spesa Ads ÷ numero righe in `candidature`)
- % completamento quiz (`QuizStart` → `Lead`)
- Candidatura → contatto
- Contatto → appuntamento
- Appuntamento → presenza
- Presenza → iscrizione
- Costo per iscrizione
- Incasso iniziale / ROAS immediato
- Valore totale contrattuale
- Tasso di pagamento (caparra → saldo)
- Tasso di abbandono per step del quiz (utile per capire quali domande
  fanno uscire le candidate: incrociare `Quiz25/50/75` con `Lead`)

## Setup richiesto

1. Crea una proprietà GA4 e un Meta Pixel, imposta `NEXT_PUBLIC_GA_ID` e
   `NEXT_PUBLIC_META_PIXEL_ID` in `.env.local` (vedi `.env.example`).
2. Configura le conversioni personalizzate in GA4/Meta sugli eventi
   `Lead` e `QualifiedLead`.
3. Per la Conversions API lato server (consigliata per ridurre la perdita
   di dati da iOS/blocco cookie) va aggiunta un'integrazione dedicata nel
   server action di submit (`src/app/(site)/candidatura/actions.ts`), non
   ancora presente in questa prima versione.
