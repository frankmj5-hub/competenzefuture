import type { Metadata } from "next";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Informativa privacy e cookie",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <div className="mb-8 rounded-2xl border border-gold-500/30 bg-gold-100/50 p-5 text-sm text-navy-900">
          <strong>Bozza da far validare da un consulente legale / DPO</strong>{" "}
          prima della pubblicazione. Contenuto segnaposto generato per
          struttura e completezza, non un parere legale.
        </div>

        <h1 className="font-serif text-3xl font-semibold text-navy-950">
          Informativa privacy
        </h1>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-700">
          <p>
            Titolare del trattamento: Competenze Future &ndash; Accademia
            Puglia, sede operativa a Bari (dati completi del titolare da
            inserire: ragione sociale, P.IVA, indirizzo, contatti DPO se
            nominato).
          </p>

          <div>
            <h2 className="text-base font-semibold text-navy-950">
              Dati raccolti
            </h2>
            <p className="mt-2">
              Attraverso il quiz di candidatura raccogliamo: nome, cognome,
              telefono, email, comune, fascia oraria preferita, le risposte
              fornite al quiz e i dati tecnici di navigazione (fonte,
              campagna, pagina, timestamp).
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-navy-950">
              Finalità e base giuridica
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                Gestione della candidatura e contatto per il colloquio
                preliminare (esecuzione di misure precontrattuali richieste
                dall&rsquo;interessata).
              </li>
              <li>
                Contatto telefonico, via WhatsApp ed email in relazione alla
                candidatura, previo consenso specifico raccolto nel quiz.
              </li>
              <li>
                Adempimenti amministrativi e contabili in caso di iscrizione
                al corso.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-semibold text-navy-950">
              Conservazione
            </h2>
            <p className="mt-2">
              I dati delle candidature non seguite da iscrizione vengono
              conservati per il tempo necessario a gestire il processo di
              selezione e, successivamente, cancellati o anonimizzati secondo
              i termini indicati dal titolare (da definire).
            </p>
          </div>

          <div>
            <h2 className="text-base font-semibold text-navy-950">
              Diritti dell&rsquo;interessata
            </h2>
            <p className="mt-2">
              È possibile richiedere accesso, rettifica, cancellazione,
              limitazione del trattamento, portabilità dei dati e revocare il
              consenso in qualsiasi momento scrivendo a [email privacy da
              definire].
            </p>
          </div>

          <div id="cookie">
            <h2 className="text-base font-semibold text-navy-950">
              Cookie policy
            </h2>
            <p className="mt-2">
              Il sito utilizza cookie tecnici necessari al funzionamento e,
              previo consenso espresso tramite il banner, cookie di
              misurazione (Google Analytics) e marketing (Meta Pixel) per
              valutare l&rsquo;efficacia delle campagne pubblicitarie.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
