import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { Eyebrow } from "@/components/ui/eyebrow";

const pillars = [
  {
    step: "01",
    title: "Formazione professionale",
    description:
      "Apprendi metodologie, competenze e strumenti necessari per orientare il cliente all'interno del settore estetico e beauty.",
  },
  {
    step: "02",
    title: "Certificazione",
    description:
      "Al termine del percorso, rispettando i requisiti di frequenza e superando le verifiche previste, ricevi la certificazione rilasciata nell'ambito del programma.",
  },
  {
    step: "03",
    title: "Stage e aziende",
    description:
      "Competenze Future Bari facilita l'incontro con aziende di Bari e provincia disponibili a valutare partecipanti per attività pratiche, stage e possibili opportunità professionali.",
  },
];

export function Solution() {
  return (
    <section id="percorso" className="bg-navy-50 py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Metodo Formazione &ndash; Certificazione &ndash; Inserimento</Eyebrow>
          <h2 className="mt-5 font-serif text-3xl font-semibold text-navy-950 text-balance sm:text-4xl">
            Un percorso completo: formazione, certificazione ed esperienza sul
            campo
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.step}
              className="rounded-2xl border border-navy-900/10 bg-white p-7 shadow-sm shadow-navy-900/5"
            >
              <span className="font-serif text-3xl font-semibold text-gold-500">
                {pillar.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-navy-950">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-gold-500/30 bg-gold-100/50 p-6 text-center">
          <p className="text-sm font-medium text-navy-900">
            La certificazione non viene rilasciata semplicemente per aver
            acquistato il corso: è necessario partecipare al percorso e
            completare le verifiche previste.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <CtaLink href="/candidatura">Presenta la tua candidatura</CtaLink>
        </div>
      </Container>
    </section>
  );
}
