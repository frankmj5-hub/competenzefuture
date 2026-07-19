"use server";

import { revalidatePath } from "next/cache";
import { verifySession } from "@/lib/auth/dal";
import { updateLeadStatus } from "@/lib/lead-repository";

export async function updateLeadStatusAction(
  leadId: string,
  formData: FormData
) {
  await verifySession();

  const status = String(formData.get("status") ?? "").trim();
  const notes = String(formData.get("notes") ?? "");

  if (!status) throw new Error("Stato obbligatorio.");

  await updateLeadStatus(leadId, status, notes);

  revalidatePath(`/admin/candidature/${leadId}`);
  revalidatePath("/admin/candidature");
}
