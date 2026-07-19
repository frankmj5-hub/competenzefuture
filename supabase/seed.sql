-- Seed iniziale del quiz "Consulente Estetica Certificata" — Competenze Future Bari
-- Esegui questo script UNA VOLTA dopo aver applicato schema.sql su un database
-- vuoto. Da quel momento in poi il contenuto del quiz va modificato dal
-- pannello /admin, non da questo file.

-- 1) Interesse
with q as (
  insert into quiz_questions (slug, title, motivational, order_index)
  values ('interesse', 'Quanto ti interessa lavorare nel settore estetico e beauty?', 'Ottimo, continuiamo.', 1)
  returning id
)
insert into quiz_options (question_id, value, label, score, order_index)
select id, v.value, v.label, v.score, v.order_index from q, (values
  ('settore_scelto', 'È il settore in cui voglio lavorare.', 5, 1),
  ('molto_interesse', 'Mi interessa molto e voglio approfondire.', 4, 2),
  ('gia_nel_settore', 'Lavoro già nel settore.', 5, 3),
  ('possibilita', 'È una possibilità che sto valutando.', 2, 4),
  ('curiosa', 'Sono soltanto curiosa.', 0, 5)
) as v(value, label, score, order_index);

-- 2) Obiettivo
with q as (
  insert into quiz_questions (slug, title, motivational, order_index)
  values ('obiettivo', 'Qual è il risultato principale che vorresti ottenere?', 'Questa informazione ci aiuta a valutare il percorso più adatto.', 2)
  returning id
)
insert into quiz_options (question_id, value, label, score, order_index)
select id, v.value, v.label, v.score, v.order_index from q, (values
  ('nuova_professione', 'Iniziare una nuova professione.', 5, 1),
  ('trovare_lavoro', 'Trovare lavoro nel settore beauty.', 5, 2),
  ('certificazione', 'Ottenere una certificazione.', 4, 3),
  ('competenze', 'Migliorare le mie competenze.', 3, 4),
  ('autonomia', 'Lavorare in autonomia in futuro.', 3, 5),
  ('capire', 'Capire se questo settore fa per me.', 1, 6)
) as v(value, label, score, order_index);

-- 3) Situazione lavorativa
with q as (
  insert into quiz_questions (slug, title, motivational, order_index)
  values ('situazione_lavorativa', 'Qual è la tua situazione attuale?', 'Mancano poche domande.', 3)
  returning id
)
insert into quiz_options (question_id, value, label, score, order_index)
select id, v.value, v.label, v.score, v.order_index from q, (values
  ('disoccupata', 'Disoccupata.', 3, 1),
  ('part_time', 'Lavoro part-time.', 3, 2),
  ('full_time', 'Lavoro full-time.', 2, 3),
  ('studentessa', 'Studentessa.', 3, 4),
  ('gia_beauty', 'Lavoro già nel beauty.', 4, 5),
  ('attivita_propria', 'Ho una mia attività.', 2, 6),
  ('altro', 'Altro.', 2, 7)
) as v(value, label, score, order_index);

-- 4) Esperienza
with q as (
  insert into quiz_questions (slug, title, helper, order_index)
  values ('esperienza', 'Hai già esperienza nel settore estetico o beauty?', 'Non escludiamo chi parte da zero, salvo requisiti ufficiali differenti.', 4)
  returning id
)
insert into quiz_options (question_id, value, label, score, order_index)
select id, v.value, v.label, v.score, v.order_index from q, (values
  ('lavoro_settore', 'Sì, lavoro nel settore.', 4, 1),
  ('corsi_occasionali', 'Ho svolto corsi o esperienze occasionali.', 3, 2),
  ('passione_forte', 'Ho una forte passione personale.', 3, 3),
  ('da_zero', 'Non ancora, partirei da zero.', 2, 4)
) as v(value, label, score, order_index);

-- 5) Tempistica
with q as (
  insert into quiz_questions (slug, title, motivational, order_index)
  values ('tempistica', 'Quando vorresti iniziare?', 'La tua candidatura è quasi completa.', 5)
  returning id
)
insert into quiz_options (question_id, value, label, score, order_index)
select id, v.value, v.label, v.score, v.order_index from q, (values
  ('prossima_partenza', 'Alla prossima partenza.', 5, 1),
  ('entro_3_mesi', 'Entro 3 mesi.', 3, 2),
  ('non_deciso', 'Non ho ancora deciso.', 1, 3)
) as v(value, label, score, order_index);

-- 6) Motivazione
with q as (
  insert into quiz_questions (slug, title, order_index)
  values ('motivazione', 'Perché questo percorso è importante per te?', 6)
  returning id
)
insert into quiz_options (question_id, value, label, score, order_index)
select id, v.value, v.label, v.score, v.order_index from q, (values
  ('cambiare_vita', 'Voglio davvero cambiare la mia direzione professionale.', 5, 1),
  ('consolidare_passione', 'Voglio consolidare la mia passione con una certificazione reale.', 4, 2),
  ('stabilita', 'Cerco più stabilità e prospettive economiche.', 3, 3),
  ('informazioni', 'Per ora sto solo raccogliendo informazioni.', 1, 4)
) as v(value, label, score, order_index);

-- 7) Percorso completo
with q as (
  insert into quiz_questions (slug, title, order_index)
  values ('percorso_completo', 'Il programma comprende formazione, certificazione e preparazione all''esperienza pratica. Saresti disponibile a impegnarti seriamente in tutte le fasi?', 7)
  returning id
)
insert into quiz_options (question_id, value, label, score, order_index)
select id, v.value, v.label, v.score, v.order_index from q, (values
  ('si', 'Sì.', 5, 1),
  ('probabilmente', 'Probabilmente sì.', 3, 2),
  ('dipende_orari', 'Dipende dagli orari.', 2, 3),
  ('solo_info', 'Sto solo raccogliendo informazioni.', 0, 4)
) as v(value, label, score, order_index);

-- 8) Disponibilità economica (non concorre al punteggio)
with q as (
  insert into quiz_questions (slug, title, helper, order_index)
  values ('disponibilita_economica', 'Il corso è un percorso professionale a pagamento. Quale modalità prenderesti maggiormente in considerazione?', 'Questa risposta non influisce sulla valutazione: ci serve solo per proporti la modalità più adatta.', 8)
  returning id
)
insert into quiz_options (question_id, value, label, score, order_index)
select id, v.value, v.label, v.score, v.order_index from q, (values
  ('unica_soluzione', 'Pagamento in un''unica soluzione.', 0, 1),
  ('rateale', 'Pagamento rateale.', 0, 2),
  ('finanziamento', 'Finanziamento, se disponibile.', 0, 3)
) as v(value, label, score, order_index);

-- 9) Decisore
with q as (
  insert into quiz_questions (slug, title, order_index)
  values ('decisore', 'Sei tu a decidere sulla partecipazione?', 9)
  returning id
)
insert into quiz_options (question_id, value, label, score, order_index)
select id, v.value, v.label, v.score, v.order_index from q, (values
  ('si', 'Sì.', 4, 1),
  ('partner', 'Vorrei confrontarmi con il partner.', 2, 2),
  ('famiglia', 'Vorrei confrontarmi con la famiglia.', 2, 3),
  ('altra_persona', 'Un''altra persona contribuirebbe al pagamento.', 2, 4)
) as v(value, label, score, order_index);

-- 10) Colloquio
with q as (
  insert into quiz_questions (slug, title, motivational, order_index)
  values ('colloquio', 'Se il tuo profilo risultasse compatibile, saresti disponibile a sostenere un breve colloquio?', 'Ultimo passaggio: lasciaci i tuoi contatti.', 10)
  returning id
)
insert into quiz_options (question_id, value, label, score, order_index)
select id, v.value, v.label, v.score, v.order_index from q, (values
  ('telefonico', 'Sì, telefonicamente.', 4, 1),
  ('in_sede', 'Sì, presso la sede.', 5, 2),
  ('entrambe', 'Sì, entrambe le modalità.', 5, 3),
  ('prima_info', 'Preferisco ricevere prima altre informazioni.', 1, 4)
) as v(value, label, score, order_index);

-- ---------------------------------------------------------------------------
-- Pagine risultato
-- ---------------------------------------------------------------------------
insert into quiz_results (tier, min_score, title, body, cta_label, cta_href) values
(
  'A',
  50,
  'La tua candidatura può procedere',
  'In base alle risposte fornite, il tuo profilo presenta diversi elementi compatibili con il corso Consulente Estetica Certificata. Il prossimo passaggio è un breve colloquio con un responsabile di Competenze Future Bari per verificare requisiti, obiettivi, disponibilità e posti residui.',
  'Prenota il colloquio',
  '/candidatura'
),
(
  'B',
  30,
  'Abbiamo bisogno di alcune informazioni aggiuntive',
  'Alcuni elementi della tua candidatura richiedono un breve approfondimento. Un responsabile potrà aiutarti a capire se il percorso è compatibile con la tua situazione.',
  'Prenota una chiamata di verifica',
  '/candidatura'
),
(
  'C',
  0,
  'Al momento il percorso potrebbe non essere compatibile',
  'In base alle informazioni inserite, potrebbe esserci un''incompatibilità con la frequenza o con alcuni requisiti. Puoi comunque richiedere un confronto per verificare eventuali alternative.',
  'Richiedi informazioni sulle prossime edizioni',
  '/candidatura'
);
