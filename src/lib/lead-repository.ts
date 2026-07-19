import "server-only";
import { getSupabaseClient } from "@/lib/supabase/client";
import type { Classification, QuizAnswers, ResultTier } from "@/lib/types";

export type LeadInput = {
  nome: string;
  cognome: string;
  telefono: string;
  email: string;
  comune?: string;
  fascia_oraria?: string;
  answers: QuizAnswers;
  score: number;
  classification: Classification;
  result_tier: ResultTier;
  consent_privacy: boolean;
  consent_contact: boolean;
  consent_timestamp: string;
  consent_version: string;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_content?: string | null;
  utm_term?: string | null;
  page_url?: string | null;
};

export async function createLead(input: LeadInput) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("candidature")
    .insert(input)
    .select("id")
    .single();

  if (error) throw error;
  return data.id as string;
}

export async function markLeadEmailsSent(
  leadId: string,
  fields: { confirmation?: boolean; internal?: boolean }
) {
  const supabase = getSupabaseClient();
  const patch: Record<string, string> = {};
  const now = new Date().toISOString();
  if (fields.confirmation) patch.confirmation_email_sent_at = now;
  if (fields.internal) patch.internal_notification_sent_at = now;

  if (Object.keys(patch).length === 0) return;

  const { error } = await supabase
    .from("candidature")
    .update(patch)
    .eq("id", leadId);

  if (error) throw error;
}

export async function listLeads(limit = 100) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("candidature")
    .select(
      "id, created_at, nome, cognome, telefono, email, comune, score, classification, result_tier, status"
    )
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data ?? [];
}

export async function getLeadById(id: string) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("candidature")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

export async function updateLeadStatus(
  id: string,
  status: string,
  notes?: string
) {
  const supabase = getSupabaseClient();
  const { error } = await supabase
    .from("candidature")
    .update({ status, ...(notes !== undefined ? { notes } : {}) })
    .eq("id", id);

  if (error) throw error;
}
