import { notFound } from "next/navigation";
import { getAllQuizQuestions } from "@/lib/quiz-repository";
import {
  createOptionAction,
  deleteOptionAction,
  updateOptionAction,
  updateQuestionAction,
} from "../actions";

export default async function EditQuizQuestionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const questions = await getAllQuizQuestions();
  const question = questions.find((q) => q.id === id);

  if (!question) notFound();

  const boundUpdateQuestion = updateQuestionAction.bind(null, question.id);
  const boundCreateOption = createOptionAction.bind(null, question.id);

  return (
    <div className="max-w-3xl">
      <h1 className="font-serif text-2xl font-semibold text-navy-950">
        Modifica domanda
      </h1>
      <p className="mt-1 text-sm text-ink-500">Slug: {question.slug}</p>

      <form
        action={boundUpdateQuestion}
        className="mt-6 space-y-4 rounded-2xl border border-navy-900/10 bg-white p-6"
      >
        <div>
          <label className="text-sm font-medium text-navy-950">Titolo domanda</label>
          <textarea
            name="title"
            required
            rows={2}
            defaultValue={question.title}
            className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-navy-950">
            Testo di aiuto (helper)
          </label>
          <input
            name="helper"
            defaultValue={question.helper ?? ""}
            className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-navy-950">
            Microcopy motivazionale
          </label>
          <input
            name="motivational"
            defaultValue={question.motivational ?? ""}
            className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex items-center gap-4">
          <div>
            <label className="text-sm font-medium text-navy-950">Ordine</label>
            <input
              type="number"
              name="order_index"
              defaultValue={question.order_index}
              className="mt-1 w-24 rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
            />
          </div>
          <label className="mt-6 flex items-center gap-2 text-sm text-navy-950">
            <input
              type="checkbox"
              name="active"
              defaultChecked={question.active}
            />
            Attiva
          </label>
        </div>

        <button
          type="submit"
          className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Salva domanda
        </button>
      </form>

      <div className="mt-8">
        <h2 className="font-serif text-xl font-semibold text-navy-950">
          Opzioni di risposta
        </h2>

        <div className="mt-4 space-y-3">
          {question.options.map((option) => {
            const boundUpdateOption = updateOptionAction.bind(
              null,
              question.id,
              option.id
            );
            return (
              <form
                key={option.id}
                action={boundUpdateOption}
                className="grid gap-3 rounded-xl border border-navy-900/10 bg-white p-4 sm:grid-cols-[1fr_90px_80px_auto]"
              >
                <input
                  name="label"
                  defaultValue={option.label}
                  className="rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                  aria-label="Testo opzione"
                />
                <input
                  type="number"
                  name="score"
                  defaultValue={option.score}
                  className="rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                  aria-label="Punteggio"
                />
                <input
                  type="number"
                  name="order_index"
                  defaultValue={option.order_index}
                  className="rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                  aria-label="Ordine"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="rounded-full bg-navy-50 px-3 py-2 text-xs font-semibold text-navy-900 hover:bg-navy-100"
                  >
                    Salva
                  </button>
                  <button
                    type="submit"
                    formAction={deleteOptionAction}
                    name="option_id"
                    value={option.id}
                    className="rounded-full border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    Elimina
                  </button>
                  <input type="hidden" name="question_id" value={question.id} />
                </div>
              </form>
            );
          })}
        </div>

        <form
          action={boundCreateOption}
          className="mt-4 grid gap-3 rounded-xl border border-dashed border-navy-900/20 bg-navy-50/50 p-4 sm:grid-cols-[1fr_90px_80px_auto]"
        >
          <input
            name="label"
            placeholder="Testo nuova opzione"
            required
            className="rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
          />
          <input
            type="number"
            name="score"
            placeholder="Punti"
            defaultValue={0}
            className="rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
          />
          <input
            type="number"
            name="order_index"
            placeholder="Ordine"
            defaultValue={question.options.length + 1}
            className="rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-full bg-gold-500 px-3 py-2 text-xs font-semibold text-navy-950 hover:bg-gold-400"
          >
            + Aggiungi
          </button>
        </form>
      </div>
    </div>
  );
}
