import { Container } from "@/components/ui/container";

export function WhoIs() {
  return (
    <section className="bg-cream-50 py-16 sm:py-24">
      <Container className="max-w-3xl">
        <h2 className="font-serif text-3xl font-semibold text-navy-950 text-balance sm:text-4xl">
          Chi è la Consulente Estetica?
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-ink-700">
          La Consulente Estetica è una professionista preparata ad analizzare
          le esigenze del cliente, orientarlo nella scelta di prodotti,
          percorsi e soluzioni beauty compatibili con i suoi obiettivi,
          accompagnarlo nell&rsquo;esperienza di acquisto e contribuire alla
          qualità della relazione commerciale all&rsquo;interno di attività
          del settore estetico e benessere.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink-500">
          Il percorso comprende inoltre eventuali qualifiche abilitanti
          richieste dalla legge per svolgere trattamenti estetici riservati a
          figure professionali regolamentate.
        </p>
      </Container>
    </section>
  );
}
