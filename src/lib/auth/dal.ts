import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { decryptSession, getSessionCookie } from "@/lib/auth/session";

export const verifySession = cache(async () => {
  const cookie = await getSessionCookie();
  const session = await decryptSession(cookie);

  if (!session?.admin) {
    redirect("/admin/login");
  }

  return session;
});
