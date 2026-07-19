import "server-only";
import { getSupabaseClient } from "@/lib/supabase/client";
import type {
  QuizQuestionWithOptions,
  QuizResultRecord,
  ResultTier,
} from "@/lib/types";

export async function getActiveQuizQuestions(): Promise<
  QuizQuestionWithOptions[]
> {
  const supabase = getSupabaseClient();

  const { data: questions, error: questionsError } = await supabase
    .from("quiz_questions")
    .select("id, slug, title, helper, motivational, order_index, active")
    .eq("active", true)
    .order("order_index", { ascending: true });

  if (questionsError) throw questionsError;
  if (!questions || questions.length === 0) return [];

  const { data: options, error: optionsError } = await supabase
    .from("quiz_options")
    .select("id, question_id, value, label, score, order_index")
    .in(
      "question_id",
      questions.map((q) => q.id)
    )
    .order("order_index", { ascending: true });

  if (optionsError) throw optionsError;

  return questions.map((question) => ({
    ...question,
    options: (options ?? []).filter((o) => o.question_id === question.id),
  }));
}

export async function getAllQuizQuestions(): Promise<
  QuizQuestionWithOptions[]
> {
  const supabase = getSupabaseClient();

  const { data: questions, error: questionsError } = await supabase
    .from("quiz_questions")
    .select("id, slug, title, helper, motivational, order_index, active")
    .order("order_index", { ascending: true });

  if (questionsError) throw questionsError;
  if (!questions || questions.length === 0) return [];

  const { data: options, error: optionsError } = await supabase
    .from("quiz_options")
    .select("id, question_id, value, label, score, order_index")
    .in(
      "question_id",
      questions.map((q) => q.id)
    )
    .order("order_index", { ascending: true });

  if (optionsError) throw optionsError;

  return questions.map((question) => ({
    ...question,
    options: (options ?? []).filter((o) => o.question_id === question.id),
  }));
}

export async function getQuizResults(): Promise<QuizResultRecord[]> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("quiz_results")
    .select("id, tier, min_score, title, body, cta_label, cta_href")
    .order("min_score", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function updateQuizResult(
  tier: ResultTier,
  patch: Partial<
    Pick<QuizResultRecord, "min_score" | "title" | "body" | "cta_label" | "cta_href">
  >
) {
  const supabase = getSupabaseClient();
  const { error } = await supabase
    .from("quiz_results")
    .update(patch)
    .eq("tier", tier);

  if (error) throw error;
}

export async function createQuestion(input: {
  slug: string;
  title: string;
  helper?: string | null;
  motivational?: string | null;
  order_index: number;
  active?: boolean;
}) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("quiz_questions")
    .insert(input)
    .select("id")
    .single();

  if (error) throw error;
  return data.id as string;
}

export async function updateQuestion(
  id: string,
  patch: Partial<{
    slug: string;
    title: string;
    helper: string | null;
    motivational: string | null;
    order_index: number;
    active: boolean;
  }>
) {
  const supabase = getSupabaseClient();
  const { error } = await supabase
    .from("quiz_questions")
    .update(patch)
    .eq("id", id);

  if (error) throw error;
}

export async function deleteQuestion(id: string) {
  const supabase = getSupabaseClient();
  const { error } = await supabase.from("quiz_questions").delete().eq("id", id);
  if (error) throw error;
}

export async function createOption(input: {
  question_id: string;
  value: string;
  label: string;
  score: number;
  order_index: number;
}) {
  const supabase = getSupabaseClient();
  const { error } = await supabase.from("quiz_options").insert(input);
  if (error) throw error;
}

export async function updateOption(
  id: string,
  patch: Partial<{
    value: string;
    label: string;
    score: number;
    order_index: number;
  }>
) {
  const supabase = getSupabaseClient();
  const { error } = await supabase
    .from("quiz_options")
    .update(patch)
    .eq("id", id);

  if (error) throw error;
}

export async function deleteOption(id: string) {
  const supabase = getSupabaseClient();
  const { error } = await supabase.from("quiz_options").delete().eq("id", id);
  if (error) throw error;
}
