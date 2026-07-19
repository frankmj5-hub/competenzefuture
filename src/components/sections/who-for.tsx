import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";

const traits = [
  "Ami il settore estetico e beauty",
  "Vorresti trasformare questa passione in una professione certificata",
  "Desideri acquisire competenze richieste in un mercato in crescita",
  "Vuoi ottenere una certificazione",
  "Vuoi lavorare a contatto con clienti",
  "Vuoi entrare nel settore senza improvvisarti",
  "Stai cercando una nuova direzione professionale",
  "Lavori già nel beauty e vuoi migliorare la tua preparazione",
  "Sei disponibile a partecipare seriamente al percorso",
  "Puoi frequentare nella sede di Bari secondo il calendario previsto",
];

export function WhoFor() {
  return (
    <section className="bg-navy-50 py-16 sm:py-24">
      <Container className="max-w-3xl">
        <h2 className="text-center font-serif text-3xl font-semibold text-navy-950 text-balance sm:text-4xl">
          Questo percorso può essere adatto a te se&hellip;
        </h2>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {traits.map((trait) => (
            <li
              key={trait}
              className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm text-ink-700 shadow-sm shadow-navy-900/5"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-900/10 text-navy-900">
                ✓
              </span>
              {trait}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <CtaLink href="/candidatura">Verifica la tua compatibilità</CtaLink>
        </div>
      </Container>
    </section>
  );
}
