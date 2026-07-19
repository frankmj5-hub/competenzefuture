# Colloquio in sede

## Frame generale

> Verifichiamo reciprocamente se il percorso è adatto alla candidata e se
> la candidata possiede motivazione e condizioni per completarlo.

Il colloquio **non deve sembrare una vendita aggressiva**: è una
valutazione reciproca di compatibilità, coerente con il tono richiesto in
tutto il funnel (autorevolezza, concretezza, selezione, opportunità).

## Sequenza consigliata

1. Accoglienza
2. Visita della struttura
3. Comprensione della situazione attuale della candidata
4. Obiettivi personali
5. Spiegazione della professione (Consulente Estetica)
6. Presentazione del percorso
7. Programma (vedi `src/data/modules.ts` per i moduli attuali sul sito)
8. Certificazione: cosa si ottiene e a quali condizioni
9. Attività pratica
10. Stage: condizioni reali, non promesse assolute
11. Presentazione alle aziende: come funziona concretamente
12. Aspettative realistiche (nessuna promessa di assunzione automatica)
13. Calendario del corso
14. Investimento economico
15. Modalità di pagamento (unica soluzione / rateale / finanziamento se disponibile)
16. Gestione delle obiezioni residue
17. Decisione
18. Iscrizione o caparra

## Dopo il colloquio

Aggiornare sempre lo stato della candidatura in `/admin/candidature/[id]`:
`colloquio_in_sede` → `iscritta` / `caparra_pagata` / `follow_up` /
`persa`, con nota sul motivo in caso di esito negativo (utile per
migliorare landing, quiz e script nel tempo).
