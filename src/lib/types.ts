export type QuizOptionRecord = {
  id: string;
  question_id: string;
  value: string;
  label: string;
  score: number;
  order_index: number;
};

export type QuizQuestionRecord = {
  id: string;
  slug: string;
  title: string;
  helper: string | null;
  motivational: string | null;
  order_index: number;
  active: boolean;
};

export type QuizQuestionWithOptions = QuizQuestionRecord & {
  options: QuizOptionRecord[];
};

export type ResultTier = "A" | "B" | "C";

export type Classification =
  | "priority"
  | "compatible"
  | "to_review"
  | "low_priority";

export type QuizResultRecord = {
  id: string;
  tier: ResultTier;
  min_score: number;
  title: string;
  body: string;
  cta_label: string;
  cta_href: string;
};

export type QuizAnswerValue = {
  value: string;
  label: string;
  score: number;
};

export type QuizAnswers = Record<string, QuizAnswerValue>;

export const CRM_STATUSES = [
  "nuovo_lead",
  "candidatura_completata",
  "da_contattare",
  "primo_tentativo",
  "secondo_tentativo",
  "contattata",
  "non_qualificata",
  "qualificata",
  "appuntamento_telefonico",
  "colloquio_in_sede",
  "presentata",
  "no_show",
  "follow_up",
  "iscritta",
  "caparra_pagata",
  "pagamento_completato",
  "persa",
  "futura_edizione",
] as const;

export type CrmStatus = (typeof CRM_STATUSES)[number];
