import { Container } from "@/components/ui/container";

const boxes = [
  {
    title: "Preparazione professionale",
    items: [
      "Curriculum",
      "Presentazione personale",
      "Simulazione del colloquio",
      "Atteggiamento professionale",
      "Capacità consulenziali",
      "Gestione del cliente",
    ],
  },
  {
    title: "Esperienza pratica",
    items: [
      "Stage",
      "Affiancamento",
      "Osservazione sul campo",
      "Esercitazioni",
      "Applicazione delle competenze",
    ],
  },
  {
    title: "Collegamento con aziende",
    items: [
      "Presentazione dei profili",
      "Aziende partner",
      "Opportunità nel territorio",
      "Possibili colloqui",
      "Supporto nel processo iniziale",
    ],
  },
];

export function StageCompanies() {
  return (
    <section className="bg-cream-50 py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold text-navy-950 text-balance sm:text-4xl">
            Non ti lasciamo sola dopo la formazione
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-700">
            Uno dei problemi più frequenti dei corsi tradizionali è la
            distanza tra ciò che viene insegnato in aula e ciò che le aziende
            richiedono realmente. Per questo Competenze Future Bari non limita
            il percorso alla formazione teorica: le partecipanti vengono
            preparate ad affrontare il contesto lavorativo e, quando
            compatibili con i requisiti richiesti, vengono presentate ad
            aziende di Bari e provincia disponibili a valutare nuovi profili.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {boxes.map((box) => (
            <div
              key={box.title}
              className="rounded-2xl border border-navy-900/10 bg-white p-6"
            >
              <h3 className="text-base font-semibold text-navy-950">
                {box.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {box.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-ink-700"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-navy-900/15 bg-navy-50 p-6 text-sm leading-relaxed text-ink-700">
          <strong className="text-navy-950">Da sapere: </strong>
          la partecipazione al corso non equivale a un&rsquo;assunzione
          automatica. Stage, presentazioni e possibili inserimenti dipendono
          dalla disponibilità delle aziende, dalla compatibilità del profilo,
          dal comportamento della partecipante e dal superamento delle fasi
          previste.
        </div>
      </Container>
    </section>
  );
}
