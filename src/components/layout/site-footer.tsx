import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-navy-900/10 bg-navy-950 text-navy-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="font-serif text-lg font-semibold text-white">
              Competenze Future Bari
            </span>
            <p className="mt-3 text-sm text-navy-100/70">
              Competenze Future &ndash; Accademia Puglia, ente formativo
              accreditato con sede operativa a Bari.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-400">
              Il corso
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-navy-100/70">
              <li>Consulente Estetica Certificata</li>
              <li>Formazione in presenza a Bari</li>
              <li>Certificazione finale</li>
              <li>Stage e collegamento con aziende</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-400">
              Contatti
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-navy-100/70">
              <li>Sede di Bari &mdash; indirizzo da confermare</li>
              <li>
                <a href="mailto:info@competenzefuturebari.it" className="hover:text-white">
                  info@competenzefuturebari.it
                </a>
              </li>
              <li>WhatsApp: numero da attivare</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-400">
              Informazioni legali
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-navy-100/70">
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Informativa privacy
                </Link>
              </li>
              <li>
                <Link href="/privacy#cookie" className="hover:text-white">
                  Cookie policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed text-navy-100/60">
          <p>
            La partecipazione al corso non equivale a un&rsquo;assunzione
            automatica. Stage, presentazioni ad aziende ed eventuali
            inserimenti dipendono dalla disponibilità delle aziende partner,
            dalla compatibilità del profilo, dal comportamento della
            partecipante e dal superamento delle fasi previste dal
            regolamento del corso.
          </p>
          <p className="mt-3">
            &copy; {new Date().getFullYear()} Competenze Future &ndash;
            Accademia Puglia. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
}
