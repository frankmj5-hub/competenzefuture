"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "cf_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Letto solo dopo il mount per evitare mismatch di idratazione: il
    // server non conosce localStorage, quindi il banner parte nascosto.
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (!stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
    }
  }, []);

  function handleChoice(choice: "accepted" | "rejected") {
    window.localStorage.setItem(CONSENT_KEY, choice);
    window.dispatchEvent(
      new CustomEvent("cf-cookie-consent", { detail: choice })
    );
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-navy-900/10 bg-white/95 px-4 py-4 shadow-[0_-8px_24px_rgba(15,38,71,0.12)] backdrop-blur sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-700">
          Utilizziamo cookie tecnici e, previo consenso, cookie di misurazione
          e marketing (Meta Pixel, Google Analytics) per migliorare il sito e
          le nostre campagne. Consulta la{" "}
          <Link href="/privacy#cookie" className="underline underline-offset-2">
            cookie policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => handleChoice("rejected")}
            className="rounded-full border border-navy-900/20 px-4 py-2 text-sm font-medium text-ink-700 transition hover:bg-navy-50"
          >
            Solo tecnici
          </button>
          <button
            onClick={() => handleChoice("accepted")}
            className="rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-800"
          >
            Accetta tutti
          </button>
        </div>
      </div>
    </div>
  );
}
