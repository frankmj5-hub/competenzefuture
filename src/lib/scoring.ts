import type {
  Classification,
  QuizAnswers,
  QuizQuestionWithOptions,
  QuizResultRecord,
  ResultTier,
} from "@/lib/types";

export function computeMaxScore(questions: QuizQuestionWithOptions[]): number {
  return questions.reduce((sum, question) => {
    if (question.options.length === 0) return sum;
    const max = Math.max(...question.options.map((o) => o.score));
    return sum + max;
  }, 0);
}

/**
 * Ricostruisce le risposte a partire dai value scelti dal candidato,
 * validandole contro le domande/opzioni realmente attive lato server
 * (il client non può falsificare punteggi inviando valori arbitrari).
 */
export function buildAnswers(
  questions: QuizQuestionWithOptions[],
  rawAnswers: Record<string, string>
): QuizAnswers {
  const answers: QuizAnswers = {};

  for (const question of questions) {
    const selectedValue = rawAnswers[question.slug];
    if (!selectedValue) continue;

    const option = question.options.find((o) => o.value === selectedValue);
    if (!option) continue;

    answers[question.slug] = {
      value: option.value,
      label: option.label,
      score: option.score,
    };
  }

  return answers;
}

export function computeScore(
  questions: QuizQuestionWithOptions[],
  answers: QuizAnswers
): number {
  const maxScore = computeMaxScore(questions);
  if (maxScore === 0) return 0;

  const rawScore = Object.values(answers).reduce(
    (sum, answer) => sum + answer.score,
    0
  );

  return Math.round((rawScore / maxScore) * 100);
}

/**
 * Classificazione interna a 4 livelli (usata per SLA di contatto e CRM),
 * indipendente dalle 3 pagine di risultato mostrate alla candidata.
 */
export function classify(score: number): Classification {
  if (score >= 75) return "priority";
  if (score >= 50) return "compatible";
  if (score >= 30) return "to_review";
  return "low_priority";
}

export function resolveResultTier(
  score: number,
  results: QuizResultRecord[]
): { tier: ResultTier; config: QuizResultRecord } {
  const sorted = [...results].sort((a, b) => b.min_score - a.min_score);
  const match =
    sorted.find((result) => score >= result.min_score) ??
    sorted[sorted.length - 1];

  return { tier: match.tier, config: match };
}
