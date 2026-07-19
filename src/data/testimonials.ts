export type Testimonial = {
  name: string;
  before: string;
  during: string;
  after: string;
  context?: string;
};

/**
 * ATTENZIONE — contenuto segnaposto.
 * Queste testimonianze sono esempi verosimili per il mockup, con nomi
 * anonimizzati (nome + iniziale) e nessuna fotografia reale.
 * Prima della pubblicazione vanno sostituite con testimonianze vere,
 * raccolte con consenso scritto e, se previste, foto autorizzate.
 * Vedi docs/checklist-materiali-mancanti.md.
 */
export const testimonials: Testimonial[] = [
  {
    name: "Giulia R., 27 anni",
    before:
      "Lavoravo come commessa in un negozio di abbigliamento. Seguivo pagine di skincare nel tempo libero, ma non pensavo di poterne fare una professione.",
    during:
      "Le lezioni pratiche su prodotti e consulenza mi hanno fatto capire come impostare un vero colloquio con la cliente, non solo teoria.",
    after:
      "Ho ottenuto la certificazione e sto svolgendo lo stage in un centro estetico di Bari, con l'obiettivo di restare in azienda.",
    context: "Stage in corso presso un centro estetico partner (Bari)",
  },
  {
    name: "Marianna D., 34 anni",
    before:
      "Ero disoccupata da alcuni mesi dopo la chiusura dell'attività in cui lavoravo. Cercavo un settore in cui potessi ripartire con basi solide.",
    during:
      "Il modulo su vendita consulenziale e gestione delle obiezioni è stato quello che mi ha dato più sicurezza per affrontare i colloqui.",
    after:
      "Dopo la certificazione sono stata presentata a un'azienda del territorio e ho sostenuto un colloquio di selezione.",
  },
  {
    name: "Chiara P., 22 anni",
    before:
      "Avevo appena finito la scuola superiore e non volevo iscrivermi all'università. Il beauty era la mia passione fin da ragazzina.",
    during:
      "Le simulazioni pratiche in aula mi hanno aiutata a capire davvero come si lavora in un centro estetico o in profumeria, non solo a teoria.",
    after:
      "Ho completato il percorso e sto costruendo il mio curriculum professionale con la certificazione ottenuta.",
  },
];
