import { Container } from "@/components/ui/container";

const steps = [
  {
    title: "Presenta la candidatura",
    description:
      "Completa il test e raccontaci i tuoi obiettivi, la tua situazione e la tua disponibilità.",
  },
  {
    title: "Sostieni il colloquio",
    description:
      "Un responsabile verifica la compatibilità del tuo profilo con il corso e risponde alle tue domande.",
  },
  {
    title: "Entra nella classe",
    description:
      "Se il profilo è compatibile e ci sono posti disponibili, puoi completare l'iscrizione.",
  },
  {
    title: "Completa la formazione",
    description:
      "Segui le lezioni, partecipa alle esercitazioni e sviluppa le competenze previste.",
  },
  {
    title: "Ottieni la certificazione",
    description: "Completa le verifiche previste dal regolamento del corso.",
  },
  {
    title: "Preparati all'esperienza pratica",
    description:
      "Ricevi orientamento professionale e preparazione per presentarti alle aziende.",
  },
  {
    title: "Incontra le aziende",
    description:
      "Il tuo profilo può essere presentato ad attività del settore interessate a stage, collaborazioni o inserimenti.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-navy-50 py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold text-navy-950 text-balance sm:text-4xl">
            Dalla candidatura alla certificazione
          </h2>
        </div>

        <ol className="mx-auto mt-12 max-w-2xl space-y-6 border-l border-navy-900/15 pl-6">
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              <span className="absolute -left-[calc(1.5rem+5px)] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-xs font-semibold text-gold-400">
                {index + 1}
              </span>
              <h3 className="text-base font-semibold text-navy-950">
                {step.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-700">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
