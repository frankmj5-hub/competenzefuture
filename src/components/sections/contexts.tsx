import { Container } from "@/components/ui/container";

const contexts = [
  "Beauty center",
  "Centri estetici",
  "Farmacie e parafarmacie",
  "Cliniche specializzate",
  "Profumerie",
  "Corner cosmetici",
  "Spa",
  "Centri benessere",
  "Aziende cosmetiche",
  "Retail beauty",
  "Customer care beauty",
  "Consulenza commerciale e vendita specializzata",
];

export function Contexts() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-semibold text-navy-950 text-balance sm:text-4xl">
            Dove può lavorare una Consulente Estetica?
          </h2>
          <p className="mt-4 text-sm text-ink-500">
            Contesti compatibili, da confermare in base al programma ufficiale
            e alle competenze effettivamente insegnate.
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
          {contexts.map((context) => (
            <li
              key={context}
              className="rounded-full border border-navy-900/10 bg-navy-50 px-4 py-2.5 text-center text-sm font-medium text-navy-900"
            >
              {context}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
