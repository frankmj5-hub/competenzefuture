"use server";

import { revalidatePath } from "next/cache";
import { verifySession } from "@/lib/auth/dal";
import { updateQuizResult } from "@/lib/quiz-repository";
import type { ResultTier } from "@/lib/types";

export async function updateResultAction(
  tier: ResultTier,
  formData: FormData
) {
  await verifySession();

  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const ctaLabel = String(formData.get("cta_label") ?? "").trim();
  const ctaHref = String(formData.get("cta_href") ?? "").trim() || "/candidatura";
  const minScore = Number(formData.get("min_score") ?? 0);

  if (!title || !body || !ctaLabel) {
    throw new Error("Titolo, testo e CTA sono obbligatori.");
  }

  await updateQuizResult(tier, {
    title,
    body,
    cta_label: ctaLabel,
    cta_href: ctaHref,
    min_score: minScore,
  });

  revalidatePath("/admin/risultati");
  revalidatePath("/candidatura");
}
