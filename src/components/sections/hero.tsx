import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CtaLink } from "@/components/ui/cta-link";

const trustItems = [
  "Ente formativo accreditato",
  "Formazione in presenza a Bari",
  "Certificazione finale",
  "Stage e contatto con aziende del territorio",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(60rem 30rem at 85% -10%, rgba(200,162,74,0.25), transparent), radial-gradient(40rem 30rem at -10% 110%, rgba(39,95,158,0.35), transparent)",
        }}
      />
      <Container className="relative py-16 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow>Sono aperte le candidature per la classe di Bari</Eyebrow>

            <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight text-balance sm:text-5xl lg:text-[3.25rem]">
              Diventa Consulente Estetica Certificata e trasforma la tua
              passione per il beauty in una professione concreta
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100/85">
              Formati con Competenze Future a Bari, ottieni la certificazione
              prevista dal percorso e preparati a entrare nel settore
              attraverso formazione professionale, attività pratiche e
              introduzione ad aziende di Bari e provincia.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink href="/candidatura" className="w-full sm:w-auto">
                Verifica se puoi candidarti
              </CtaLink>
              <CtaLink href="#percorso" variant="secondary" className="w-full bg-transparent text-white border-white/25 hover:bg-white/10 sm:w-auto">
                Scopri il percorso
              </CtaLink>
            </div>

            <p className="mt-4 text-sm text-navy-100/60">
              Il test richiede circa 2 minuti. La candidatura è gratuita e non
              comporta alcun obbligo di iscrizione.
            </p>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="aspect-[4/5] w-full rounded-2xl bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 ring-1 ring-white/10" />
              <div className="mt-4 flex items-center justify-between text-sm text-navy-100/70">
                <span>Sede di Bari</span>
                <span className="rounded-full bg-gold-500/20 px-3 py-1 text-xs font-semibold text-gold-400">
                  Prossima classe in formazione
                </span>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-navy-100/50">
              Foto sede, docenti e badge dell&rsquo;ente da inserire — vedi
              checklist materiali.
            </p>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
          {trustItems.map((item) => (
            <div key={item} className="text-sm text-navy-100/80">
              <dt className="sr-only">Elemento di fiducia</dt>
              <dd className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                {item}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
