# CRM e pipeline

Ogni candidatura inviata dal quiz crea un record nella tabella
`candidature` (vedi `supabase/schema.sql`) e compare in `/admin/candidature`.
Lo stato si aggiorna dalla pagina di dettaglio (`/admin/candidature/[id]`).

## Stati pipeline

Definiti in `src/lib/types.ts` (`CRM_STATUSES`), nell'ordine tipico del
percorso:

1. `nuovo_lead`
2. `candidatura_completata`
3. `da_contattare`
4. `primo_tentativo`
5. `secondo_tentativo`
6. `contattata`
7. `non_qualificata`
8. `qualificata`
9. `appuntamento_telefonico`
10. `colloquio_in_sede`
11. `presentata` (ad aziende partner)
12. `no_show`
13. `follow_up`
14. `iscritta`
15. `caparra_pagata`
16. `pagamento_completato`
17. `persa`
18. `futura_edizione`

Per aggiungere o rinominare stati, modifica `CRM_STATUSES` in
`src/lib/types.ts`: la select nella pagina di dettaglio candidatura si
aggiorna automaticamente.

## Campi disponibili per ogni candidatura

Già raccolti dal quiz e salvati automaticamente:

- Fonte campagna: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `page_url`
- Anagrafica: `nome`, `cognome`, `telefono`, `email`, `comune`, `fascia_oraria`
- Valutazione: `answers` (jsonb con tutte le risposte), `score`, `classification`, `result_tier`
- Consensi: `consent_privacy`, `consent_contact`, `consent_timestamp`, `consent_version`
- Gestione: `status`, `notes`

## SLA di contatto consigliati (in base a `classification`)

| Classificazione interna | Punteggio | SLA di contatto |
| --- | --- | --- |
| `priority` | 75-100 | Entro 5 minuti |
| `compatible` | 50-74 | Entro la giornata |
| `to_review` | 30-49 | Invio informazioni + contatto da parte del team |
| `low_priority` | 0-29 | Nurturing, salvo incompatibilità assoluta |

Il punteggio numerico **non viene mai mostrato alla candidata** (solo le 3
pagine di risultato A/B/C): resta visibile solo in `/admin/candidature/[id]`
per uso interno del team.
