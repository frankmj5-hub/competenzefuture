import Link from "next/link";
import { verifySession } from "@/lib/auth/dal";
import { logoutAction } from "@/app/admin/logout-action";

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/quiz", label: "Quiz" },
  { href: "/admin/risultati", label: "Risultati" },
  { href: "/admin/candidature", label: "Candidature" },
];

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await verifySession();

  return (
    <div className="min-h-screen bg-cream-100">
      <header className="border-b border-navy-900/10 bg-navy-950 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-6">
            <span className="font-serif text-lg font-semibold">
              Competenze Future &mdash; Admin
            </span>
            <nav className="hidden gap-4 sm:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-navy-100/80 transition hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-navy-100/60">{session.admin}</span>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10"
              >
                Esci
              </button>
            </form>
          </div>
        </div>
        <nav className="flex gap-4 overflow-x-auto border-t border-white/10 px-4 py-2 sm:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm text-navy-100/80"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
