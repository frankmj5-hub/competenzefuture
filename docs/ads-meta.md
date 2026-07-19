# Strategia Meta Ads

## Obiettivo

Generare **candidature qualificate** (completamento del quiz su `/candidatura`),
non semplici lead generici. Ottimizzare le campagne per l'evento `Lead`/
`QualifiedLead` (vedi [`tracking-kpi.md`](./tracking-kpi.md)), non per click o
`ViewContent`.

## Geolocalizzazione

Tre segmenti da testare separatamente, valutando i comuni sulla base dei
tempi reali di percorrenza verso la sede di Bari:

1. **Bari città**
2. **Bari e prima cintura** (Modugno, Bitonto, Bitritto, Valenzano, Capurso, ecc.)
3. **Provincia raggiungibile** (raggio ~40 minuti dalla sede)

## Pubblico

Punto di partenza: pubblico relativamente ampio filtrato da sesso, età
compatibile (indicativamente 20-45), geolocalizzazione, creatività specifica
e messaggio esplicito sulla disponibilità a frequentare a Bari.

Interessi da testare **separatamente** (non tutti insieme, per capire quali
performano):

- Estetica / Cosmetici / Skincare / Make-up / Beauty
- Centri estetici / Profumeria / Benessere / Cura della persona
- Ricerca lavoro / Formazione professionale

Non sovraccaricare il targeting con troppi interessi contemporaneamente:
degrada la qualità della distribuzione.

## Struttura campagne e budget

| Campagna | % budget | Obiettivo | Pubblico |
| --- | --- | --- | --- |
| 1 — Acquisizione | 70% | Ottimizzazione per candidatura completata / lead qualificato | Freddo, per interesse e geo |
| 2 — Retargeting | 15% | Recupero utenti che non hanno completato | Visitatori, quiz iniziato/non completato, video view, interazioni social, lead non prenotati |
| 3 — Recupero e testimonianze | 15% | Superare obiezioni residue | Stesso retargeting, creatività diverse (sede, certificazione, docenti, testimonianze, aziende, stage, obiezioni) |

## Angoli pubblicitari

1. **Trasforma la passione in lavoro** — "Ami il mondo beauty? Trasforma la tua passione in competenze professionali certificate."
2. **Nuova professione** — "Cerchi una nuova direzione lavorativa a Bari? Sono aperte le candidature per il corso Consulente Estetica Certificata."
3. **Certificazione** — "Non limitarti a seguire la tua passione. Certifica le tue competenze attraverso un percorso professionale."
4. **Esperienza pratica** — "Un corso che non termina con l'ultima lezione: formazione, certificazione e contatto con aziende del territorio."
5. **Aziende** — "Preparati per lavorare nel settore beauty e presenta il tuo profilo ad aziende di Bari e provincia."
6. **Cambio professionale** — "Il lavoro che fai oggi non ti rappresenta? Costruisci una nuova competenza nel settore estetico."
7. **Autorevolezza** — "Scegli un ente formativo accreditato, non un corso beauty improvvisato."
8. **Selezione** — "Sono aperte le candidature per la prossima classe di Consulente Estetica Certificata a Bari."

## 20 varianti di annuncio

Formato: **Headline** — *Primary text* (riassunto) — CTA. Tutte rimandano a
`/candidatura`.

1. **Diventa Consulente Estetica Certificata a Bari** — passione beauty → professione concreta, formazione+certificazione+stage, posti limitati — *Candidati ora*
2. **Certifica la tua passione per il beauty** — da "consigliare prodotti alle amiche" a competenze certificate — *Verifica i requisiti*
3. **Vuoi lavorare nel settore beauty?** — nuovo percorso a Bari, preparazione pratica + presentazione aziende — *Scopri se puoi partecipare*
4. **Le candidature per Bari sono aperte** — urgenza posti limitati, angolo selezione — *Candidati ora*
5. **Da appassionata a professionista del beauty** — angolo trasformazione personale — *Fai il test*
6. **Un lavoro che oggi non ti rappresenta?** — angolo cambio professionale, rivolto a chi è insoddisfatta del lavoro attuale — *Scopri il percorso*
7. **Cerchi stabilità in un settore in crescita?** — angolo prospettive economiche/mercato — *Verifica se puoi candidarti*
8. **Non un corso online qualunque** — differenziazione vs infoprodotti, ente accreditato con sede fisica — *Scopri perché è diverso*
9. **Stage e contatto diretto con le aziende di Bari** — angolo esperienza pratica/aziende — *Candidati ora*
10. **La tua certificazione da Consulente Estetica inizia qui** — angolo certificazione, target chi cerca credenziali — *Fai il test*
11. **Sei una mamma che cerca una nuova direzione?** — segmento specifico avatar "madre che cerca nuova direzione" — *Scopri il percorso*
12. **Lavori già in profumeria o centro estetico?** — segmento chi è già nel settore e vuole certificarsi — *Verifica la compatibilità*
13. **Non hai esperienza? Si parte da zero.** — rimuove obiezione "non sono abbastanza preparata" — *Candidati ora*
14. **Quanto conta chi certifica la tua formazione** — angolo autorevolezza ente — *Scopri Competenze Future Bari*
15. **Formazione in presenza, non videolezioni** — differenziazione formato — *Fai il test (2 minuti)*
16. **Il test di compatibilità dura 90 secondi** — angolo bassa frizione/curiosità sul test — *Inizia ora*
17. **Da Bari, per Bari: aziende del territorio** — angolo localismo/radicamento territoriale — *Candidati ora*
18. **Trasforma il tuo tempo libero in una professione** — rivolto a chi lavora part-time o è studentessa — *Verifica se puoi candidarti*
19. **Le selezioni si chiudono al raggiungimento dei posti** — urgenza + selezione — *Candidati subito*
20. **Storie vere di chi ha già iniziato** — angolo prova sociale/testimonianze (da usare con testimonianze reali autorizzate) — *Scopri le testimonianze*

## Retargeting — messaggi consigliati

- Chi ha visitato la landing senza iniziare il quiz → ribadire USP e rimuovere obiezione principale (autorevolezza / concretezza).
- Chi ha iniziato il quiz senza completarlo → "Hai lasciato la tua candidatura a metà, mancano solo 2 minuti."
- Lead non prenotati → urgenza posti + reminder colloquio gratuito e senza impegno.

## Note operative

- Testare interessi e angoli **separatamente**, non tutti in un unico ad set.
- Ottimizzare la Campagna 1 per l'evento `Lead` inviato via Meta Conversions
  API (vedi `tracking-kpi.md`), non per click sul link.
- Aggiornare i pubblici di retargeting man mano che arrivano dati reali da
  Meta Pixel + Conversions API.
