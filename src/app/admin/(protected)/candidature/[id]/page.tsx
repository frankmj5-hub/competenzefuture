import { notFound } from "next/navigation";
import { getLeadById } from "@/lib/lead-repository";
import { CRM_STATUSES, type QuizAnswers } from "@/lib/types";
import { updateLeadStatusAction } from "../actions";

export default async function AdminLeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let lead;
  try {
    lead = await getLeadById(id);
  } catch {
    notFound();
  }
  if (!lead) notFound();

  const answers = (lead.answers ?? {}) as QuizAnswers;
  const boundUpdateStatus = updateLeadStatusAction.bind(null, lead.id);

  return (
    <div className="max-w-3xl">
      <h1 className="font-serif text-2xl font-semibold text-navy-950">
        {lead.nome} {lead.cognome}
      </h1>
      <p className="mt-1 text-sm text-ink-500">
        Candidatura del {new Date(lead.created_at).toLocaleString("it-IT")}
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-navy-900/10 bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-500">
            Contatti
          </h2>
          <dl className="mt-3 space-y-1 text-sm text-ink-700">
            <div>Telefono: {lead.telefono}</div>
            <div>Email: {lead.email}</div>
            <div>Comune: {lead.comune ?? "—"}</div>
            <div>Fascia oraria: {lead.fascia_oraria ?? "—"}</div>
          </dl>
        </div>

        <div className="rounded-2xl border border-navy-900/10 bg-white p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-500">
            Valutazione
          </h2>
          <dl className="mt-3 space-y-1 text-sm text-ink-700">
            <div>Punteggio: {lead.score} / 100</div>
            <div>Classificazione interna: {lead.classification}</div>
            <div>Esito mostrato: {lead.result_tier}</div>
          </dl>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-navy-900/10 bg-white p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-500">
          Risposte al quiz
        </h2>
        <dl className="mt-3 divide-y divide-navy-900/5">
          {Object.entries(answers).map(([slug, answer]) => (
            <div key={slug} className="flex items-center justify-between py-2 text-sm">
              <dt className="text-ink-500">{slug}</dt>
              <dd className="text-right text-navy-950">{answer.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <form
        action={boundUpdateStatus}
        className="mt-6 space-y-4 rounded-2xl border border-navy-900/10 bg-white p-5"
      >
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-500">
          Stato CRM
        </h2>

        <select
          name="status"
          defaultValue={lead.status}
          className="w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
        >
          {CRM_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <textarea
          name="notes"
          defaultValue={lead.notes ?? ""}
          rows={3}
          placeholder="Note del setter"
          className="w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
        />

        <button
          type="submit"
          className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Aggiorna stato
        </button>
      </form>
    </div>
  );
}
