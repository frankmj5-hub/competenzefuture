import { Container } from "@/components/ui/container";

const proofPoints = [
  "Denominazione completa: Competenze Future – Accademia Puglia",
  "Ente formativo accreditato, sede operativa a Bari",
  "Codice ed estremi dell'accreditamento — da inserire",
  "Documentazione dell'accreditamento consultabile su richiesta",
];

export function Authority() {
  return (
    <section id="ente" className="bg-navy-950 py-16 text-white sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-balance sm:text-4xl">
              La formazione conta. Ma conta ancora di più chi la certifica.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-navy-100/80">
              Competenze Future &ndash; Accademia Puglia è un ente formativo
              professionale con sede a Bari. Il percorso non viene proposto da
              un singolo formatore improvvisato, ma da una struttura
              organizzata che opera nella formazione e nella certificazione
              delle competenze.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur">
            <ul className="space-y-4">
              {proofPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-navy-100/90">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-gold-400">
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-navy-100/50">
              Foto della sede, anni di esperienza, numero di corsisti formati
              (solo se verificato) e riconoscimenti da aggiungere — vedi
              checklist materiali mancanti.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
