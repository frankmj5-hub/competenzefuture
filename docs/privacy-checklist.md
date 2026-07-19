# Privacy checklist prima del lancio

Non è un parere legale. Prima di andare live, far validare da un
consulente privacy/DPO almeno questi punti.

## Informativa e titolare

- [ ] Completare `src/app/(site)/privacy/page.tsx` con dati reali del
      titolare (ragione sociale, P.IVA, indirizzo, contatti, eventuale DPO).
- [ ] Definire i tempi di conservazione reali dei dati delle candidature
      non seguite da iscrizione.
- [ ] Indicare un indirizzo email reale per l'esercizio dei diritti
      dell'interessata.

## Consensi raccolti dal quiz

Il form in `src/components/quiz/quiz-wizard.tsx` raccoglie due consensi
distinti, salvati come colonne separate in `candidature`
(`consent_privacy`, `consent_contact`) insieme a `consent_timestamp` e
`consent_version`:

- [ ] Consenso all'informativa privacy (necessario per gestire la
      candidatura).
- [ ] Consenso specifico a essere ricontattata telefonicamente, via
      WhatsApp ed email in relazione alla candidatura.
- [ ] **Non** riusare questi consensi per newsletter/marketing generico
      senza un consenso separato e distinto.

## Cookie

- [ ] Verificare che gli script GA4/Meta Pixel
      (`src/components/layout/analytics-scripts.tsx`) si carichino
      **solo** dopo click su "Accetta tutti" nel banner
      (`src/components/layout/cookie-banner.tsx`) — già implementato,
      da ri-testare dopo ogni modifica al banner.
- [ ] Completare la sezione cookie in `/privacy#cookie` con l'elenco
      puntuale dei cookie effettivamente rilasciati (nome, finalità,
      durata, terze parti).

## Sicurezza dei dati

- [ ] `SUPABASE_SERVICE_ROLE_KEY` presente solo in variabili d'ambiente
      server-side, mai in codice o in variabili `NEXT_PUBLIC_*` (verificato
      nell'architettura attuale: vedi `src/lib/supabase/client.ts`).
- [ ] Row Level Security abilitata su tutte le tabelle Supabase senza
      policy pubbliche (vedi `supabase/schema.sql`) — l'unico accesso è
      dal server con la service role key.
- [ ] `ADMIN_SESSION_SECRET` generato con un valore casuale forte
      (`openssl rand -base64 32`) e diverso per ogni ambiente
      (sviluppo/produzione).

## Diciture da verificare (menzionate nel brief originale)

- [ ] "Corso riconosciuto dal MIUR" — usare **solo** se effettivamente
      vero e verificabile con codice di accreditamento pubblico.
- [ ] "Qualifica professionale riconosciuta dallo Stato" / "abilitazione
      professionale" — usare solo se corrisponde esattamente a quanto
      previsto dal corso reale.
- [ ] "Certificazione valida in tutta Europa" — da verificare con l'ente
      prima di qualunque pubblicazione: è un'affermazione che espone a
      responsabilità per pubblicità ingannevole se non veritiera.

## Testimonianze

- [ ] Sostituire i contenuti segnaposto in `src/data/testimonials.ts`
      (nomi anonimizzati, nessuna foto) con testimonianze reali raccolte
      con consenso scritto, prima della pubblicazione.
