"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth/dal";
import {
  createOption,
  createQuestion,
  deleteOption,
  deleteQuestion,
  updateOption,
  updateQuestion,
} from "@/lib/quiz-repository";

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

export async function createQuestionAction(formData: FormData) {
  await verifySession();

  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Il titolo della domanda è obbligatorio.");

  const slugInput = String(formData.get("slug") ?? "").trim();
  const slug = slugify(slugInput || title);

  const id = await createQuestion({
    slug,
    title,
    helper: String(formData.get("helper") ?? "").trim() || null,
    motivational: String(formData.get("motivational") ?? "").trim() || null,
    order_index: Number(formData.get("order_index") ?? 0),
    active: formData.get("active") === "on",
  });

  revalidatePath("/admin/quiz");
  redirect(`/admin/quiz/${id}`);
}

export async function updateQuestionAction(
  questionId: string,
  formData: FormData
) {
  await verifySession();

  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Il titolo della domanda è obbligatorio.");

  await updateQuestion(questionId, {
    title,
    helper: String(formData.get("helper") ?? "").trim() || null,
    motivational: String(formData.get("motivational") ?? "").trim() || null,
    order_index: Number(formData.get("order_index") ?? 0),
    active: formData.get("active") === "on",
  });

  revalidatePath("/admin/quiz");
  revalidatePath(`/admin/quiz/${questionId}`);
}

export async function deleteQuestionAction(formData: FormData) {
  await verifySession();
  const questionId = String(formData.get("question_id"));
  await deleteQuestion(questionId);
  revalidatePath("/admin/quiz");
  redirect("/admin/quiz");
}

export async function createOptionAction(
  questionId: string,
  formData: FormData
) {
  await verifySession();

  const label = String(formData.get("label") ?? "").trim();
  if (!label) throw new Error("Il testo dell'opzione è obbligatorio.");

  const valueInput = String(formData.get("value") ?? "").trim();

  await createOption({
    question_id: questionId,
    value: slugify(valueInput || label),
    label,
    score: Number(formData.get("score") ?? 0),
    order_index: Number(formData.get("order_index") ?? 0),
  });

  revalidatePath(`/admin/quiz/${questionId}`);
}

export async function updateOptionAction(
  questionId: string,
  optionId: string,
  formData: FormData
) {
  await verifySession();

  const label = String(formData.get("label") ?? "").trim();
  if (!label) throw new Error("Il testo dell'opzione è obbligatorio.");

  await updateOption(optionId, {
    label,
    score: Number(formData.get("score") ?? 0),
    order_index: Number(formData.get("order_index") ?? 0),
  });

  revalidatePath(`/admin/quiz/${questionId}`);
}

export async function deleteOptionAction(formData: FormData) {
  await verifySession();
  const optionId = String(formData.get("option_id"));
  const questionId = String(formData.get("question_id"));
  await deleteOption(optionId);
  revalidatePath(`/admin/quiz/${questionId}`);
}
