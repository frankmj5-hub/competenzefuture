import { Container } from "@/components/ui/container";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="bg-navy-50 py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold text-navy-950 text-balance sm:text-4xl">
            Da chi ha già iniziato il percorso
          </h2>
          <p className="mt-3 text-xs uppercase tracking-wide text-ink-500">
            Contenuto di esempio — da sostituire con testimonianze reali e
            autorizzate prima della pubblicazione
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-navy-900/10 bg-white p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-sm font-semibold text-gold-400">
                  {t.name
                    .split(" ")
                    .slice(0, 2)
                    .map((s) => s[0])
                    .join("")}
                </div>
                <div>
                  <figcaption className="text-sm font-semibold text-navy-950">
                    {t.name}
                  </figcaption>
                  {t.context && (
                    <p className="text-xs text-ink-500">{t.context}</p>
                  )}
                </div>
              </div>

              <dl className="mt-5 space-y-3 text-sm leading-relaxed text-ink-700">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                    Prima del corso
                  </dt>
                  <dd className="mt-1">{t.before}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                    Durante il percorso
                  </dt>
                  <dd className="mt-1">{t.during}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                    Dopo il corso
                  </dt>
                  <dd className="mt-1">{t.after}</dd>
                </div>
              </dl>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
