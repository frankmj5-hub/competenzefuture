import { getQuizResults } from "@/lib/quiz-repository";
import { updateResultAction } from "./actions";

const tierLabels: Record<string, string> = {
  A: "A — Candidatura può procedere",
  B: "B — Da approfondire",
  C: "C — Incompatibilità logistica o formale",
};

export default async function AdminResultsPage() {
  const results = await getQuizResults();
  const sorted = [...results].sort((a, b) => b.min_score - a.min_score);

  return (
    <div className="max-w-3xl">
      <h1 className="font-serif text-2xl font-semibold text-navy-950">
        Pagine risultato
      </h1>
      <p className="mt-1 text-sm text-ink-500">
        Il punteggio (0-100) non viene mai mostrato alla candidata: qui decidi
        solo quale copy e quale soglia minima attivano ciascun esito.
      </p>

      <div className="mt-6 space-y-6">
        {sorted.map((result) => {
          const boundAction = updateResultAction.bind(null, result.tier);
          return (
            <form
              key={result.tier}
              action={boundAction}
              className="space-y-4 rounded-2xl border border-navy-900/10 bg-white p-6"
            >
              <h2 className="font-semibold text-navy-950">
                {tierLabels[result.tier] ?? result.tier}
              </h2>

              <div>
                <label className="text-sm font-medium text-navy-950">
                  Punteggio minimo (0-100)
                </label>
                <input
                  type="number"
                  name="min_score"
                  min={0}
                  max={100}
                  defaultValue={result.min_score}
                  className="mt-1 w-28 rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-navy-950">Titolo</label>
                <input
                  name="title"
                  defaultValue={result.title}
                  required
                  className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-navy-950">Testo</label>
                <textarea
                  name="body"
                  defaultValue={result.body}
                  required
                  rows={4}
                  className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-navy-950">
                    Testo CTA
                  </label>
                  <input
                    name="cta_label"
                    defaultValue={result.cta_label}
                    required
                    className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-navy-950">
                    Link CTA
                  </label>
                  <input
                    name="cta_href"
                    defaultValue={result.cta_href}
                    className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Salva
              </button>
            </form>
          );
        })}
      </div>
    </div>
  );
}
