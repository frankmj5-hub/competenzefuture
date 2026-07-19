import Link from "next/link";
import { getSupabaseClient } from "@/lib/supabase/client";

async function getStats() {
  const supabase = getSupabaseClient();

  const [{ count: total }, { count: last7d }, { count: questions }] =
    await Promise.all([
      supabase.from("candidature").select("*", { count: "exact", head: true }),
      supabase
        .from("candidature")
        .select("*", { count: "exact", head: true })
        .gte(
          "created_at",
          new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        ),
      supabase
        .from("quiz_questions")
        .select("*", { count: "exact", head: true })
        .eq("active", true),
    ]);

  return {
    total: total ?? 0,
    last7d: last7d ?? 0,
    questions: questions ?? 0,
  };
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  const cards = [
    { label: "Candidature totali", value: stats.total },
    { label: "Candidature ultimi 7 giorni", value: stats.last7d },
    { label: "Domande attive nel quiz", value: stats.questions },
  ];

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-navy-950">
        Dashboard
      </h1>
      <p className="mt-1 text-sm text-ink-500">
        Panoramica del funnel Consulente Estetica Certificata.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-navy-900/10 bg-white p-6"
          >
            <p className="text-sm text-ink-500">{card.label}</p>
            <p className="mt-2 font-serif text-3xl font-semibold text-navy-950">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link
          href="/admin/quiz"
          className="rounded-2xl border border-navy-900/10 bg-white p-6 transition hover:border-navy-900/30"
        >
          <h2 className="font-semibold text-navy-950">Gestisci il quiz</h2>
          <p className="mt-1 text-sm text-ink-500">
            Domande, opzioni e punteggi.
          </p>
        </Link>
        <Link
          href="/admin/risultati"
          className="rounded-2xl border border-navy-900/10 bg-white p-6 transition hover:border-navy-900/30"
        >
          <h2 className="font-semibold text-navy-950">Pagine risultato</h2>
          <p className="mt-1 text-sm text-ink-500">
            Copy e soglie di punteggio A / B / C.
          </p>
        </Link>
        <Link
          href="/admin/candidature"
          className="rounded-2xl border border-navy-900/10 bg-white p-6 transition hover:border-navy-900/30"
        >
          <h2 className="font-semibold text-navy-950">Candidature</h2>
          <p className="mt-1 text-sm text-ink-500">
            Elenco lead raccolti dal quiz.
          </p>
        </Link>
      </div>
    </div>
  );
}
