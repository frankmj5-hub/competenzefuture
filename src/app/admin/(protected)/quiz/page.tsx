import Link from "next/link";
import { getAllQuizQuestions } from "@/lib/quiz-repository";
import { deleteQuestionAction } from "./actions";

export default async function AdminQuizPage() {
  const questions = await getAllQuizQuestions();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-navy-950">
            Domande del quiz
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Trascina l&rsquo;ordine con il campo &laquo;ordine&raquo;,
            attiva/disattiva o modifica ogni domanda.
          </p>
        </div>
        <Link
          href="/admin/quiz/new"
          className="rounded-full bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          + Nuova domanda
        </Link>
      </div>

      <div className="mt-6 divide-y divide-navy-900/10 rounded-2xl border border-navy-900/10 bg-white">
        {questions.length === 0 && (
          <p className="p-6 text-sm text-ink-500">
            Nessuna domanda ancora configurata. Esegui{" "}
            <code className="rounded bg-navy-50 px-1.5 py-0.5">
              supabase/seed.sql
            </code>{" "}
            oppure creane una nuova.
          </p>
        )}

        {questions.map((question) => (
          <div
            key={question.id}
            className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-navy-50 px-2 py-0.5 text-xs font-medium text-navy-700">
                  #{question.order_index}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    question.active
                      ? "bg-green-100 text-green-700"
                      : "bg-ink-300/20 text-ink-500"
                  }`}
                >
                  {question.active ? "Attiva" : "Disattivata"}
                </span>
                <span className="text-xs text-ink-500">
                  {question.slug}
                </span>
              </div>
              <p className="mt-1 font-medium text-navy-950">
                {question.title}
              </p>
              <p className="text-xs text-ink-500">
                {question.options.length} opzioni
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                href={`/admin/quiz/${question.id}`}
                className="rounded-full border border-navy-900/15 px-4 py-2 text-sm font-medium text-navy-900 hover:bg-navy-50"
              >
                Modifica
              </Link>
              <form action={deleteQuestionAction}>
                <input type="hidden" name="question_id" value={question.id} />
                <button
                  type="submit"
                  className="rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Elimina
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
