import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { QuizWizard } from "@/components/quiz/quiz-wizard";
import { getActiveQuizQuestions } from "@/lib/quiz-repository";
import type { QuizQuestionWithOptions } from "@/lib/types";

export const metadata: Metadata = {
  title: "Candidatura corso Consulente Estetica Certificata",
  description:
    "Completa il test di candidatura per il corso Consulente Estetica Certificata di Competenze Future Bari. Richiede circa 2 minuti, nessun obbligo di iscrizione.",
  robots: { index: false, follow: true },
};

export const dynamic = "force-dynamic";

export default async function CandidaturaPage() {
  let questions: QuizQuestionWithOptions[];
  let loadError: string | null = null;

  try {
    questions = await getActiveQuizQuestions();
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : "Errore nel caricamento del quiz.";
    questions = [];
  }

  return (
    <section className="bg-cream-50 py-16 sm:py-24">
      <Container>
        {loadError && (
          <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
            <p className="font-semibold">Quiz non disponibile.</p>
            <p className="mt-1">{loadError}</p>
            <p className="mt-3 text-red-600/80">
              Verifica di aver configurato Supabase (SUPABASE_URL,
              SUPABASE_SERVICE_ROLE_KEY) e di aver eseguito
              supabase/schema.sql e supabase/seed.sql.
            </p>
          </div>
        )}

        {!loadError && questions.length === 0 && (
          <div className="mx-auto max-w-xl rounded-2xl border border-navy-900/10 bg-white p-6 text-center text-sm text-ink-700">
            Il quiz non è ancora configurato. Aggiungi domande dal pannello{" "}
            <code>/admin/quiz</code>.
          </div>
        )}

        {!loadError && questions.length > 0 && (
          <QuizWizard questions={questions} />
        )}
      </Container>
    </section>
  );
}
