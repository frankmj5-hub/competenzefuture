"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { QuizQuestionWithOptions } from "@/lib/types";
import {
  initialSubmitQuizState,
  submitQuizAction,
  type SubmitQuizState,
} from "@/app/(site)/candidatura/actions";
import { isValidEmail, isValidItalianPhone } from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";

const UTM_FIELDS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export function QuizWizard({
  questions,
}: {
  questions: QuizQuestionWithOptions[];
}) {
  const [state, formAction, pending] = useActionState(
    submitQuizAction,
    initialSubmitQuizState
  );

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [contact, setContact] = useState({
    nome: "",
    cognome: "",
    telefono: "",
    email: "",
    comune: "",
    fascia_oraria: "",
  });
  const [consents, setConsents] = useState({ privacy: false, contact: false });
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [pageUrl, setPageUrl] = useState("");
  const [contactError, setContactError] = useState<string | null>(null);

  useEffect(() => {
    // Letti solo dopo il mount: URL e location non sono noti al server e
    // servono solo a valorizzare campi hidden del form, non a renderizzare.
    const params = new URLSearchParams(window.location.search);
    const next: Record<string, string> = {};
    for (const field of UTM_FIELDS) {
      const value = params.get(field);
      if (value) next[field] = value;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUtm(next);
    setPageUrl(window.location.href);
  }, []);

  const totalSteps = questions.length + 2; // intro + domande + contatti
  const progressPercent = Math.round((stepIndex / (totalSteps - 1)) * 100);

  const currentQuestion: QuizQuestionWithOptions | null = useMemo(() => {
    if (stepIndex >= 1 && stepIndex <= questions.length) {
      return questions[stepIndex - 1];
    }
    return null;
  }, [stepIndex, questions]);

  const isContactStep = stepIndex === questions.length + 1;

  const firedMilestones = useRef(new Set<number>());

  useEffect(() => {
    if (stepIndex === 1 && !firedMilestones.current.has(0)) {
      firedMilestones.current.add(0);
      trackEvent("QuizStart");
    }
    for (const milestone of [25, 50, 75]) {
      if (
        progressPercent >= milestone &&
        !firedMilestones.current.has(milestone)
      ) {
        firedMilestones.current.add(milestone);
        trackEvent(`Quiz${milestone}`);
      }
    }
  }, [stepIndex, progressPercent]);

  function selectAnswer(slug: string, value: string) {
    setAnswers((prev) => ({ ...prev, [slug]: value }));
    window.setTimeout(() => {
      setStepIndex((i) => Math.min(i + 1, totalSteps - 1));
    }, 180);
  }

  function goBack() {
    setStepIndex((i) => Math.max(i - 1, 0));
  }

  function validateContactAndSubmit(formData: FormData) {
    const email = String(formData.get("email") ?? "");
    const telefono = String(formData.get("telefono") ?? "");
    const nome = String(formData.get("nome") ?? "").trim();
    const cognome = String(formData.get("cognome") ?? "").trim();
    const privacy = formData.get("consent_privacy") === "on";
    const contactConsent = formData.get("consent_contact") === "on";

    if (!nome || !cognome) {
      setContactError("Inserisci nome e cognome.");
      return false;
    }
    if (!isValidEmail(email)) {
      setContactError("Inserisci un indirizzo email valido.");
      return false;
    }
    if (!isValidItalianPhone(telefono)) {
      setContactError("Inserisci un numero di telefono valido.");
      return false;
    }
    if (!privacy || !contactConsent) {
      setContactError(
        "Devi accettare l'informativa privacy e il consenso a essere ricontattata."
      );
      return false;
    }

    setContactError(null);
    return true;
  }

  useEffect(() => {
    if (state.status === "success" && state.result) {
      trackEvent("Lead", { result_tier: state.result.tier });
      if (state.result.tier === "A") {
        trackEvent("QualifiedLead", { result_tier: state.result.tier });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.status]);

  if (state.status === "success" && state.result) {
    return <QuizResult result={state.result} />;
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-navy-900/10">
        <div
          className="h-full rounded-full bg-gold-500 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <form
        action={formAction}
        onSubmit={(event) => {
          if (!validateContactAndSubmit(new FormData(event.currentTarget))) {
            event.preventDefault();
          }
        }}
        className="mt-8"
      >
        {/* Input nascosti sempre montati: mantengono lo stato di tutte le
            risposte indipendentemente dallo step visibile. */}
        {questions.map((question) => (
          <input
            key={question.id}
            type="hidden"
            name={`answer_${question.slug}`}
            value={answers[question.slug] ?? ""}
          />
        ))}
        {UTM_FIELDS.map((field) => (
          <input key={field} type="hidden" name={field} value={utm[field] ?? ""} />
        ))}
        <input type="hidden" name="page_url" value={pageUrl} />

        {stepIndex === 0 && (
          <div className="text-center">
            <h1 className="font-serif text-3xl font-semibold text-navy-950 text-balance">
              Verifica la tua compatibilità con il corso
            </h1>
            <p className="mt-4 text-ink-700">
              Rispondi ad alcune brevi domande. Scopri se il tuo profilo può
              accedere al colloquio preliminare per la prossima classe di
              Bari.
            </p>
            <button
              type="button"
              onClick={() => setStepIndex(1)}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-navy-900 px-8 py-3.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Inizia il test (90 secondi)
            </button>
          </div>
        )}

        {currentQuestion && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gold-600">
              Domanda {stepIndex} di {questions.length}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-navy-950 text-balance">
              {currentQuestion.title}
            </h2>
            {currentQuestion.helper && (
              <p className="mt-2 text-sm text-ink-500">
                {currentQuestion.helper}
              </p>
            )}

            <div className="mt-6 space-y-3">
              {currentQuestion.options.map((option) => {
                const isSelected =
                  answers[currentQuestion.slug] === option.value;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => selectAnswer(currentQuestion.slug, option.value)}
                    className={`w-full rounded-xl border px-5 py-4 text-left text-sm font-medium transition ${
                      isSelected
                        ? "border-navy-900 bg-navy-900 text-white"
                        : "border-navy-900/15 bg-white text-navy-950 hover:border-navy-900/40"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {currentQuestion.motivational && (
              <p className="mt-4 text-center text-xs text-ink-500">
                {currentQuestion.motivational}
              </p>
            )}

            <button
              type="button"
              onClick={goBack}
              className="mt-6 text-sm font-medium text-ink-500 hover:text-navy-900"
            >
              &larr; Indietro
            </button>
          </div>
        )}

        {isContactStep && (
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy-950 text-balance">
              Dove possiamo comunicarti l&rsquo;esito preliminare?
            </h2>
            <p className="mt-2 text-sm text-ink-700">
              Inserisci dati corretti. Un responsabile potrebbe contattarti
              per completare la valutazione.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-navy-950">Nome</label>
                <input
                  name="nome"
                  required
                  value={contact.nome}
                  onChange={(e) =>
                    setContact((c) => ({ ...c, nome: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-navy-950">Cognome</label>
                <input
                  name="cognome"
                  required
                  value={contact.cognome}
                  onChange={(e) =>
                    setContact((c) => ({ ...c, cognome: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-navy-950">Telefono</label>
                <input
                  name="telefono"
                  type="tel"
                  required
                  value={contact.telefono}
                  onChange={(e) =>
                    setContact((c) => ({ ...c, telefono: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-navy-950">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  value={contact.email}
                  onChange={(e) =>
                    setContact((c) => ({ ...c, email: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-navy-950">Comune</label>
                <input
                  name="comune"
                  value={contact.comune}
                  onChange={(e) =>
                    setContact((c) => ({ ...c, comune: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-navy-950">
                  Fascia oraria preferita
                </label>
                <select
                  name="fascia_oraria"
                  value={contact.fascia_oraria}
                  onChange={(e) =>
                    setContact((c) => ({ ...c, fascia_oraria: e.target.value }))
                  }
                  className="mt-1 w-full rounded-lg border border-navy-900/15 px-3 py-2.5 text-sm"
                >
                  <option value="">Seleziona</option>
                  <option value="mattina">Mattina</option>
                  <option value="pomeriggio">Pomeriggio</option>
                  <option value="sera">Sera</option>
                </select>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <label className="flex items-start gap-2 text-sm text-ink-700">
                <input
                  type="checkbox"
                  name="consent_privacy"
                  checked={consents.privacy}
                  onChange={(e) =>
                    setConsents((c) => ({ ...c, privacy: e.target.checked }))
                  }
                  className="mt-0.5"
                />
                <span>
                  Ho letto e accetto l&rsquo;{" "}
                  <Link href="/privacy" className="underline" target="_blank">
                    informativa privacy
                  </Link>
                  .
                </span>
              </label>
              <label className="flex items-start gap-2 text-sm text-ink-700">
                <input
                  type="checkbox"
                  name="consent_contact"
                  checked={consents.contact}
                  onChange={(e) =>
                    setConsents((c) => ({ ...c, contact: e.target.checked }))
                  }
                  className="mt-0.5"
                />
                <span>
                  Acconsento a essere ricontattata telefonicamente, via
                  WhatsApp ed email in relazione a questa candidatura.
                </span>
              </label>
            </div>

            {(contactError || state.error) && (
              <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {contactError ?? state.error}
              </p>
            )}

            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={goBack}
                className="text-sm font-medium text-ink-500 hover:text-navy-900"
              >
                &larr; Indietro
              </button>
              <button
                type="submit"
                disabled={pending}
                className="ml-auto inline-flex items-center justify-center rounded-full bg-navy-900 px-8 py-3.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
              >
                {pending ? "Invio in corso…" : "Invia candidatura"}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

function QuizResult({
  result,
}: {
  result: NonNullable<SubmitQuizState["result"]>;
}) {
  return (
    <div className="mx-auto max-w-xl text-center">
      <h1 className="font-serif text-3xl font-semibold text-navy-950 text-balance">
        {result.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-700">
        {result.body}
      </p>
      <a
        href="tel:+390000000"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-navy-900 px-8 py-3.5 text-sm font-semibold text-white hover:bg-navy-800"
      >
        {result.ctaLabel}
      </a>
      <p className="mt-4 text-sm text-ink-500">
        Ti contatteremo anche via WhatsApp ed email con i prossimi passaggi.
      </p>
    </div>
  );
}
