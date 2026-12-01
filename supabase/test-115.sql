-- MotoRoute – test-115 (30/11/2026) : tenir les promesses de suppression de la politique de confidentialité.
--
-- PARTIE A — DÉJÀ APPLIQUÉE sur le serveur le 30/11 par Claude (rien à refaire, gardée pour l'historique)
-- 1) Signalements : effacés aussi quand l'AUTEUR signalé supprime son compte (avant : ON DELETE SET NULL,
--    l'extrait de son message restait pour toujours).
--    alter table public.message_reports drop constraint if exists message_reports_reported_user_id_fkey;
--    alter table public.message_reports add constraint message_reports_reported_user_id_fkey
--      foreign key (reported_user_id) references auth.users(id) on delete cascade;
-- 2) Moindre privilège (règles RLS inchangées) :
--    revoke all on public.message_reports, public.user_blocks from anon, authenticated;
--    grant select, insert on public.message_reports to authenticated;
--    grant select, insert, delete on public.user_blocks to authenticated;
--    revoke all on public.trajets from anon;
--    revoke truncate, references, trigger on public.trajets from authenticated;
-- 3) Talkie : public.mr_talkie_expired_files(p_limit) (fichiers > 24 h, orphelins compris ; service_role seulement),
--    create or replace function public.mr_talkie_expired_files(p_limit int default 500)
--    returns table (name text) language sql stable security definer set search_path = '' as $$
--      select o.name from storage.objects o
--       where o.bucket_id = 'talkie-audio' and o.created_at < now() - interval '24 hours'
--       order by o.created_at
--       limit least(greatest(coalesce(p_limit, 500), 1), 1000);
--    $$;
--    revoke all on function public.mr_talkie_expired_files(int) from public, anon, authenticated;
--    grant execute on function public.mr_talkie_expired_files(int) to service_role;
--    règle talkie_audio_select : l'auteur ne relit plus son fichier après 24 h (alter policy),
--    extension pg_net, tâche cron « talkie-purge » toutes les 15 min → fonction talkie v10 (action purge,
--    déployée sans vérification JWT : la purge n'efface que ce qui a plus de 24 h ; les autres actions vérifient le compte).
--    Essai du 30/11 : réponse 200 {"ok":true,"removed":0}, session talkie_live de 22 jours effacée.
--
-- PARTIE B
-- B1 APPLIQUÉE par Claude le 01/12/2026 à la demande d'Elaid (« colle le toi ») : tâche cron n° 4,
--    premier passage 01/12 05:30 UTC « succeeded, DELETE 0 ». Ne pas la recoller.

-- B1) Filet serveur : trajets décochés par un téléphone en ANCIENNE version (qui ne faisait que shared=false).
--     test-115 efface déjà tout au décochage ; ceci rattrape les anciennes versions. Aujourd'hui : 0 ligne.
select cron.schedule('mr-purge-trajets-non-partages', '*/30 * * * *',
  $$delete from public.trajets where not shared$$);

-- B2) APPLIQUÉE par Claude le 01/12/2026, décision d'Elaid « 90 jours » : tâche cron n° 5, tous les jours 03:37 UTC
--     (04:37 en Algérie) ; politique FR/AR/EN mise à jour. Ne pas la recoller.
-- select cron.schedule('mr-purge-signalements', '37 3 * * *',
--   $$delete from public.message_reports where created_at < now() - interval '90 days'$$);

-- Vérification : select jobname, schedule from cron.job order by jobname;
