import "server-only";
import { Resend } from "resend";

let cachedClient: Resend | null = null;

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!cachedClient) cachedClient = new Resend(apiKey);
  return cachedClient;
}

const FROM_ADDRESS =
  process.env.RESEND_FROM_EMAIL ??
  "Competenze Future Bari <candidature@competenzefuturebari.it>";

const INTERNAL_NOTIFICATION_EMAIL = process.env.LEAD_NOTIFICATION_EMAIL;

export async function sendCandidateConfirmationEmail(params: {
  to: string;
  nome: string;
  resultTitle: string;
}) {
  const client = getResendClient();
  if (!client) {
    console.warn(
      "RESEND_API_KEY non configurata: email di conferma non inviata."
    );
    return { sent: false };
  }

  await client.emails.send({
    from: FROM_ADDRESS,
    to: params.to,
    subject: "Abbiamo ricevuto la tua candidatura",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color:#12213a;">
        <h1 style="font-size:20px;">Ciao ${escapeHtml(params.nome)},</h1>
        <p>Abbiamo ricevuto la tua candidatura per il corso <strong>Consulente Estetica Certificata</strong> di Competenze Future Bari.</p>
        <p><strong>${escapeHtml(params.resultTitle)}</strong></p>
        <p>Un nostro responsabile ti contatterà a breve per il prossimo passaggio. Per qualsiasi dubbio puoi rispondere direttamente a questa email.</p>
        <p style="margin-top:24px; font-size:12px; color:#5b6c86;">
          Competenze Future &ndash; Accademia Puglia, sede di Bari.
        </p>
      </div>
    `,
  });

  return { sent: true };
}

export async function sendInternalLeadNotification(params: {
  nome: string;
  cognome: string;
  telefono: string;
  email: string;
  comune?: string;
  score: number;
  classification: string;
  resultTier: string;
}) {
  const client = getResendClient();
  if (!client || !INTERNAL_NOTIFICATION_EMAIL) {
    console.warn(
      "RESEND_API_KEY o LEAD_NOTIFICATION_EMAIL non configurati: notifica interna non inviata."
    );
    return { sent: false };
  }

  await client.emails.send({
    from: FROM_ADDRESS,
    to: INTERNAL_NOTIFICATION_EMAIL,
    subject: `Nuova candidatura (${params.classification}) — ${params.nome} ${params.cognome}`,
    html: `
      <div style="font-family: Arial, sans-serif;">
        <p><strong>${escapeHtml(params.nome)} ${escapeHtml(params.cognome)}</strong></p>
        <p>Telefono: ${escapeHtml(params.telefono)}<br />Email: ${escapeHtml(params.email)}<br />Comune: ${escapeHtml(params.comune ?? "-")}</p>
        <p>Punteggio: ${params.score}/100 &mdash; Classificazione: ${escapeHtml(params.classification)} &mdash; Esito mostrato: ${escapeHtml(params.resultTier)}</p>
      </div>
    `,
  });

  return { sent: true };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
