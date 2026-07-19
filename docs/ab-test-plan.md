# Piano di test A/B

Priorità consigliata: testare prima gli elementi con maggiore impatto sul
volume (hero, CTA), poi rifinire il resto una volta raggiunto un volume di
traffico stabile.

## Landing page

| Elemento | Varianti da testare | Metrica |
| --- | --- | --- |
| Titolo hero (`src/components/sections/hero.tsx`) | Angolo "passione → professione" vs angolo "nuova professione/cambio carriera" | % click su CTA primaria |
| CTA primaria | "Verifica se puoi candidarti" vs "Candidati ora" vs "Fai il test (2 minuti)" | CTR verso `/candidatura` |
| Posizione testimonianze | Prima vs dopo la sezione "Come funziona" | Scroll depth + conversioni |
| Trust bar hero | Con vs senza dicitura accreditamento MIUR/regionale (solo se verificata) | % completamento quiz |

## Quiz

| Elemento | Varianti da testare | Metrica |
| --- | --- | --- |
| Numero domande | Set completo (10 domande) vs versione ridotta (6 domande essenziali) | % completamento (`QuizStart` → `Lead`) |
| Domanda economica | Prima vs dopo la domanda su decisore/colloquio | Tasso di abbandono su quella schermata |
| Microcopy motivazionale | Presente vs assente | % completamento |
| CTA schermata iniziale | "Inizia il test (90 secondi)" vs "Scopri se sei compatibile" | Click iniziali |

Tutte le domande, opzioni e punteggi sono modificabili da `/admin/quiz`
senza deploy: usare quel pannello per creare le varianti (es. duplicare le
domande in due versioni e attivarne una sola alla volta, oppure gestire il
test a livello di traffico con due varianti di URL landing che puntano a
configurazioni diverse).

## Annunci (Meta/Google)

- Testare gli 8 angoli pubblicitari (`ads-meta.md`) uno alla volta contro
  un "campione" (l'annuncio con performance migliore finora).
- Testare formato: video vs immagine statica vs carosello, a parità di
  angolo e copy.
- Testare hook dei primi 3 secondi nei video (domanda diretta vs
  affermazione vs testimonianza).

## Metodologia

- Un solo elemento per test alla volta, a parità di targeting e budget.
- Soglia minima consigliata prima di dichiarare un vincitore: almeno
  100 conversioni (`Lead`) per variante, o significatività statistica
  calcolata con un tool dedicato (es. calcolatore A/B test).
- Documentare ogni test (data inizio/fine, ipotesi, risultato) in un file
  condiviso col team, per costruire nel tempo una libreria di learning.
