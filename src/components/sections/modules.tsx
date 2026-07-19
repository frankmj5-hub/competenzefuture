import { Container } from "@/components/ui/container";
import { courseModules } from "@/data/modules";

export function Modules() {
  return (
    <section className="bg-cream-50 py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold text-navy-950 text-balance sm:text-4xl">
            Le competenze che svilupperai
          </h2>
          <p className="mt-4 text-sm text-ink-500">
            Programma di esempio, da sostituire con il programma ufficiale del
            corso.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courseModules.map((mod, index) => (
            <li
              key={mod.title}
              className="rounded-xl border border-navy-900/10 bg-white p-5"
            >
              <span className="text-xs font-semibold text-gold-600">
                Modulo {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1.5 text-sm font-semibold text-navy-950">
                {mod.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">
                {mod.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
