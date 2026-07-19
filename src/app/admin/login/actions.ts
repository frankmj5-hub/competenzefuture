"use server";

import { redirect } from "next/navigation";
import { verifyPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";

export type LoginState = {
  error?: string;
};

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPasswordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!expectedUsername || !expectedPasswordHash) {
    return {
      error:
        "Area admin non configurata: manca ADMIN_USERNAME o ADMIN_PASSWORD_HASH nelle variabili d'ambiente.",
    };
  }

  if (!username || !password) {
    return { error: "Inserisci username e password." };
  }

  const usernameMatches = username === expectedUsername;
  const passwordMatches = verifyPassword(password, expectedPasswordHash);

  if (!usernameMatches || !passwordMatches) {
    return { error: "Credenziali non valide." };
  }

  await createSession(username);
  redirect("/admin");
}
