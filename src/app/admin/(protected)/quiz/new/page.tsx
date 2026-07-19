import { createQuestionAction } from "../actions";

export default function NewQuizQuestionPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="font-serif text-2xl font-semibold text-navy-950">
        Nuova domanda
      </h1>

      <form action={createQuestionAction} className="mt-6 space-y-4 rounded-2xl border border-navy-900/10 bg-white p-6">
        <div>
          <label className="text-sm font-medium text-navy-950">Titolo domanda</label>
          <textarea
            name="title"
            required
            rows={2}
            className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-navy-950">
            Slug (identificativo interno, opzionale)
          </label>
          <input
            name="slug"
            placeholder="generato automaticamente dal titolo se vuoto"
            className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-navy-950">
            Testo di aiuto (helper, opzionale)
          </label>
          <input
            name="helper"
            className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-navy-950">
            Microcopy motivazionale (opzionale)
          </label>
          <input
            name="motivational"
            className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex items-center gap-4">
          <div>
            <label className="text-sm font-medium text-navy-950">Ordine</label>
            <input
              type="number"
              name="order_index"
              defaultValue={0}
              className="mt-1 w-24 rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
            />
          </div>
          <label className="mt-6 flex items-center gap-2 text-sm text-navy-950">
            <input type="checkbox" name="active" defaultChecked />
            Attiva
          </label>
        </div>

        <button
          type="submit"
          className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Crea domanda
        </button>
      </form>
    </div>
  );
}
