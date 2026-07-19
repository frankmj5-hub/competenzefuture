import Link from "next/link";

const navLinks = [
  { href: "#percorso", label: "Il percorso" },
  { href: "#ente", label: "Chi siamo" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy-900/10 bg-cream-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-900 font-serif text-sm font-semibold text-gold-400">
            CF
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-serif text-sm font-semibold text-navy-950 sm:text-base">
              Competenze Future
            </span>
            <span className="hidden truncate text-[11px] uppercase tracking-wide text-ink-500 sm:block">
              Bari &middot; Accademia Puglia
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-700 transition hover:text-navy-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Link
          href="/candidatura"
          className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 sm:px-5"
        >
          <span className="sm:hidden">Candidati ora</span>
          <span className="hidden sm:inline">Verifica se puoi candidarti</span>
        </Link>
      </div>
    </header>
  );
}
