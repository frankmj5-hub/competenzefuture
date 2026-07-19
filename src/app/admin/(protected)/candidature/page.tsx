import Link from "next/link";
import { listLeads } from "@/lib/lead-repository";

const tierColors: Record<string, string> = {
  A: "bg-green-100 text-green-700",
  B: "bg-amber-100 text-amber-700",
  C: "bg-ink-300/20 text-ink-600",
};

export default async function AdminCandidaturePage() {
  const leads = await listLeads();

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-navy-950">
        Candidature
      </h1>
      <p className="mt-1 text-sm text-ink-500">
        Ultimi {leads.length} lead raccolti dal quiz, dal più recente.
      </p>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-navy-900/10 bg-white">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-navy-900/10 text-left text-xs uppercase tracking-wide text-ink-500">
              <th className="px-4 py-3">Data</th>
              <th className="px-4 py-3">Nome</th>
              <th className="px-4 py-3">Contatti</th>
              <th className="px-4 py-3">Comune</th>
              <th className="px-4 py-3">Esito</th>
              <th className="px-4 py-3">Stato</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr
                key={lead.id}
                className="border-b border-navy-900/5 last:border-0 hover:bg-navy-50/50"
              >
                <td className="px-4 py-3 text-ink-500">
                  {new Date(lead.created_at).toLocaleString("it-IT")}
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/candidature/${lead.id}`}
                    className="font-medium text-navy-900 hover:underline"
                  >
                    {lead.nome} {lead.cognome}
                  </Link>
                </td>
                <td className="px-4 py-3 text-ink-700">
                  <div>{lead.telefono}</div>
                  <div className="text-xs text-ink-500">{lead.email}</div>
                </td>
                <td className="px-4 py-3 text-ink-700">{lead.comune ?? "—"}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-semibold ${
                      tierColors[lead.result_tier] ?? ""
                    }`}
                  >
                    {lead.result_tier}
                  </span>
                </td>
                <td className="px-4 py-3 text-ink-700">{lead.status}</td>
              </tr>
            ))}

            {leads.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-ink-500">
                  Nessuna candidatura ricevuta finora.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
