import { Container } from "@/components/ui/container";

export function Problem() {
  return (
    <section className="bg-cream-50 py-16 sm:py-24">
      <Container className="max-w-3xl text-center">
        <h2 className="font-serif text-3xl font-semibold text-navy-950 text-balance sm:text-4xl">
          Avere una passione non basta. Serve trasformarla in competenze
          riconoscibili.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-ink-700">
          Molte persone amano il settore beauty, seguono contenuti, provano
          prodotti e consigliano spontaneamente amiche e conoscenti. Tuttavia,
          senza un percorso strutturato, una preparazione professionale e una
          certificazione, è difficile presentarsi con autorevolezza alle
          aziende del settore.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-ink-700">
          Il corso <strong className="text-navy-950">Consulente Estetica Certificata</strong>{" "}
          nasce per colmare questa distanza: partire dall&rsquo;interesse
          personale e costruire competenze concrete, capacità di consulenza e
          una presentazione professionale spendibile nel mondo del lavoro.
        </p>
      </Container>
    </section>
  );
}
