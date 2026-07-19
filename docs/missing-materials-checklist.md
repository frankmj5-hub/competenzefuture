# Checklist materiali mancanti

Contenuti reali richiesti prima del lancio pubblico del funnel. Il sito è
completo e funzionante con contenuti segnaposto realistici, ma queste voci
vanno sostituite prima di attivare le campagne a pagamento.

## Identità e accreditamento dell'ente

- [ ] Denominazione legale completa e forma giuridica
- [ ] Codice/estremi dell'accreditamento regionale o ministeriale
- [ ] Documentazione dell'accreditamento (da linkare o allegare)
- [ ] Logo ufficiale in alta risoluzione (SVG/PNG trasparente)
- [ ] Eventuale logo istituzionale utilizzabile (regione, ministero, ecc.)
- [ ] Indirizzo esatto della sede di Bari
- [ ] Anni di esperienza dell'ente
- [ ] Numero di corsisti formati — **solo se verificato/verificabile**
- [ ] Eventuali riconoscimenti o partnership

## Foto e video

- [ ] Fotografie professionali della sede (esterno, aula, spazi pratici)
- [ ] Foto o video del responsabile/docente del corso
- [ ] Video del responsabile davanti alla sede
- [ ] Video tour della struttura
- [ ] Facsimile della certificazione, con dati sensibili oscurati
- [ ] Materiale per i 15 concept creativi in `creative-brief.md`

## Corso

- [ ] Programma ufficiale del corso (per sostituire i moduli di esempio in
      `src/data/modules.ts`)
- [ ] Denominazione esatta della certificazione/attestazione rilasciata
- [ ] Ente emittente della certificazione
- [ ] Requisiti di frequenza e modalità delle verifiche finali
- [ ] Durata, numero di ore, frequenza settimanale, giorni e orari reali
- [ ] Data di partenza della prossima classe
- [ ] Numero massimo reale di posti disponibili
- [ ] Condizioni reali di pagamento (unica soluzione, rateale,
      finanziamento — tassi e requisiti se previsto)
- [ ] Eventuali qualifiche abilitanti comprese o escluse dal percorso

## Persone

- [ ] Testimonianze reali con consenso scritto (per sostituire
      `src/data/testimonials.ts`)
- [ ] Liberatorie per foto/video di persone reali (modelle, staff, sede)
- [ ] Referente/i per il colloquio in sede (nome, ruolo)

## Contatti e canali

- [ ] Numero WhatsApp Business attivo
- [ ] Indirizzo email definitivo (attualmente placeholder
      `info@competenzefuturebari.it` in `src/components/layout/site-footer.tsx`)
- [ ] Numero di telefono per il tasto "chiama" nella pagina risultato
      (`src/components/quiz/quiz-wizard.tsx`, attualmente `tel:+390000000`)
- [ ] Dominio definitivo per `NEXT_PUBLIC_SITE_URL` (SEO/Open Graph)

## Account esterni da creare

- [ ] Progetto Supabase (database)
- [ ] Account Resend + dominio email verificato
- [ ] Meta Business Manager + Pixel
- [ ] Google Ads + Google Analytics 4
- [ ] Strumento di calendario per la prenotazione colloqui (es. Cal.com,
      Calendly) — non ancora integrato nel codice
