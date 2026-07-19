import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";

export function FinalCta() {
  return (
    <section className="bg-navy-950 py-16 text-white sm:py-24">
      <Container className="max-w-2xl text-center">
        <h2 className="font-serif text-3xl font-semibold text-balance sm:text-4xl">
          La prossima professionista del settore beauty potresti essere tu
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-navy-100/80">
          Presenta la tua candidatura per la prossima classe del corso
          Consulente Estetica Certificata presso Competenze Future Bari.
          Completa il test preliminare e verifica se il tuo profilo è
          compatibile con il percorso.
        </p>
        <div className="mt-8 flex justify-center">
          <CtaLink href="/candidatura">Inizia la candidatura</CtaLink>
        </div>
        <p className="mt-4 text-sm text-navy-100/60">
          Richiede circa 2 minuti. Nessun obbligo di iscrizione.
        </p>
      </Container>
    </section>
  );
}
