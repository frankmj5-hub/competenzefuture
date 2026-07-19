import { Container } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/cta-link";
import { courseInfo } from "@/data/course-info";

const rows: Array<[string, string]> = [
  ["Nome del corso", courseInfo.name],
  ["Sede", `${courseInfo.city} — ${courseInfo.address}`],
  ["Data prevista di partenza", courseInfo.startDate],
  ["Durata", courseInfo.duration],
  ["Ore complessive", courseInfo.hours],
  ["Frequenza", courseInfo.frequency],
  ["Giorni e orari", courseInfo.schedule],
  ["Modalità", courseInfo.mode],
  ["Numero massimo partecipanti", courseInfo.maxParticipants],
  ["Requisiti", courseInfo.requirements],
  ["Certificazione", courseInfo.certification],
  ["Stage", courseInfo.internship],
  ["Modalità di pagamento", courseInfo.payment],
  ["Scadenza candidature", courseInfo.deadline],
];

export function CourseInfoCard() {
  return (
    <section className="bg-cream-50 py-16 sm:py-24">
      <Container className="max-w-3xl">
        <h2 className="text-center font-serif text-3xl font-semibold text-navy-950 text-balance sm:text-4xl">
          Informazioni essenziali
        </h2>

        <dl className="mt-10 divide-y divide-navy-900/10 overflow-hidden rounded-2xl border border-navy-900/10 bg-white">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="grid gap-1 px-6 py-4 sm:grid-cols-[220px_1fr] sm:gap-4"
            >
              <dt className="text-sm font-semibold text-navy-950">{label}</dt>
              <dd className="text-sm text-ink-700">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-center text-xs text-ink-500">
          Il costo del corso non viene mostrato qui: la modalità economica
          più adatta viene approfondita durante il quiz e il colloquio.
        </p>

        <div className="mt-8 flex justify-center">
          <CtaLink href="/candidatura">Presenta la tua candidatura</CtaLink>
        </div>
      </Container>
    </section>
  );
}
