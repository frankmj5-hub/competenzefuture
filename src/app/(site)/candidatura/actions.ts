"use server";

import { getActiveQuizQuestions, getQuizResults } from "@/lib/quiz-repository";
import { buildAnswers, classify, computeScore, resolveResultTier } from "@/lib/scoring";
import { createLead, markLeadEmailsSent } from "@/lib/lead-repository";
import {
  sendCandidateConfirmationEmail,
  sendInternalLeadNotification,
} from "@/lib/resend";
import { isValidEmail, isValidItalianPhone } from "@/lib/validation";

const CONSENT_VERSION = "2026-07-v1";

export type SubmitQuizState = {
  status: "idle" | "error" | "success";
  error?: string;
  result?: {
    tier: "A" | "B" | "C";
    title: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

export const initialSubmitQuizState: SubmitQuizState = { status: "idle" };

export async function submitQuizAction(
  _prevState: SubmitQuizState,
  formData: FormData
): Promise<SubmitQuizState> {
  const questions = await getActiveQuizQuestions();

  const rawAnswers: Record<string, string> = {};
  for (const question of questions) {
    const value = formData.get(`answer_${question.slug}`);
    if (typeof value === "string" && value) {
      rawAnswers[question.slug] = value;
    }
  }

  const answers = buildAnswers(questions, rawAnswers);

  const nome = String(formData.get("nome") ?? "").trim();
  const cognome = String(formData.get("cognome") ?? "").trim();
  const telefono = String(formData.get("telefono") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const comune = String(formData.get("comune") ?? "").trim();
  const fasciaOraria = String(formData.get("fascia_oraria") ?? "").trim();
  const consentPrivacy = formData.get("consent_privacy") === "on";
  const consentContact = formData.get("consent_contact") === "on";

  if (!nome || !cognome) {
    return { status: "error", error: "Inserisci nome e cognome." };
  }
  if (!isValidEmail(email)) {
    return { status: "error", error: "Inserisci un indirizzo email valido." };
  }
  if (!isValidItalianPhone(telefono)) {
    return { status: "error", error: "Inserisci un numero di telefono valido." };
  }
  if (!consentPrivacy || !consentContact) {
    return {
      status: "error",
      error:
        "Per procedere devi accettare l'informativa privacy e il consenso a essere ricontattata.",
    };
  }

  const score = computeScore(questions, answers);
  const classification = classify(score);

  const results = await getQuizResults();
  const { tier, config } = resolveResultTier(score, results);

  const utmSource = String(formData.get("utm_source") ?? "") || null;
  const utmMedium = String(formData.get("utm_medium") ?? "") || null;
  const utmCampaign = String(formData.get("utm_campaign") ?? "") || null;
  const utmContent = String(formData.get("utm_content") ?? "") || null;
  const utmTerm = String(formData.get("utm_term") ?? "") || null;
  const pageUrl = String(formData.get("page_url") ?? "") || null;

  const leadId = await createLead({
    nome,
    cognome,
    telefono,
    email,
    comune: comune || undefined,
    fascia_oraria: fasciaOraria || undefined,
    answers,
    score,
    classification,
    result_tier: tier,
    consent_privacy: consentPrivacy,
    consent_contact: consentContact,
    consent_timestamp: new Date().toISOString(),
    consent_version: CONSENT_VERSION,
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: utmCampaign,
    utm_content: utmContent,
    utm_term: utmTerm,
    page_url: pageUrl,
  });

  try {
    const [confirmation, internal] = await Promise.all([
      sendCandidateConfirmationEmail({
        to: email,
        nome,
        resultTitle: config.title,
      }),
      sendInternalLeadNotification({
        nome,
        cognome,
        telefono,
        email,
        comune: comune || undefined,
        score,
        classification,
        resultTier: tier,
      }),
    ]);

    await markLeadEmailsSent(leadId, {
      confirmation: confirmation.sent,
      internal: internal.sent,
    });
  } catch (emailError) {
    console.error("Invio email candidatura fallito:", emailError);
  }

  return {
    status: "success",
    result: {
      tier,
      title: config.title,
      body: config.body,
      ctaLabel: config.cta_label,
      ctaHref: config.cta_href,
    },
  };
}
