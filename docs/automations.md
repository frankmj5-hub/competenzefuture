# Automazioni email, SMS e WhatsApp

Queste sequenze **non sono implementate nel codice** (l'app invia solo
l'email di conferma immediata e la notifica interna via Resend, vedi
`src/lib/resend.ts` e `src/app/(site)/candidatura/actions.ts`). Il resto va
configurato nello strumento scelto per marketing automation (es. Brevo,
ActiveCampaign, un provider WhatsApp Business API) collegato al database
Supabase o a un webhook su nuova riga in `candidature`.

## WhatsApp immediato (alla candidatura)

> Ciao [Nome], abbiamo ricevuto la tua candidatura per il corso Consulente
> Estetica Certificata di Competenze Future Bari.
>
> Dalle tue risposte il tuo profilo risulta [potenzialmente
> compatibile/da approfondire].
>
> Il prossimo passaggio è un breve colloquio con un nostro responsabile.
> Puoi prenotarlo qui: [link].
>
> Per qualsiasi dubbio puoi rispondere direttamente a questo messaggio.

## SMS di backup

> Competenze Future Bari: abbiamo ricevuto la tua candidatura al corso
> Consulente Estetica Certificata. Prenota il colloquio: [link]

## Email immediata

Già inviata dal codice (`sendCandidateConfirmationEmail`). Contenuto da
espandere, quando disponibili, con:

- Riepilogo del percorso
- Spiegazione del prossimo passaggio
- Link al calendario di prenotazione
- Indirizzo della sede
- Contatti diretti
- Le FAQ principali

## Promemoria (da configurare nel tool di automation)

- Immediato (già coperto dall'email/WhatsApp di conferma)
- Dopo 30 minuti, se non ha prenotato il colloquio
- Dopo 24 ore
- Dopo 72 ore
- Reminder 24 ore prima dell'appuntamento
- Reminder 3 ore prima
- Reminder 30 minuti prima

## Integrazione consigliata

1. Collegare il tool di automation al database Supabase in sola lettura
   (o via webhook Supabase su `INSERT` nella tabella `candidature`).
2. Segmentare gli invii per `result_tier` (A/B/C) e `classification`, così
   il tono del messaggio riflette l'esito già mostrato in pagina.
3. Non mescolare mai il consenso operativo (`consent_contact`, raccolto per
   gestire la candidatura) con eventuali liste di marketing/newsletter
   generiche: sono basi giuridiche diverse (vedi `privacy-checklist.md`).
