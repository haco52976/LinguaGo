-- 006_learner_ui_prefs.sql
-- Persists per-learner UI preferences (avatarId, interests, theme, sidebarCompact, audioSpeed, etc.)
-- in PostgreSQL NGUOI_HOC so multi-tenant sessions never share in-memory RAM state.

ALTER TABLE public.NGUOI_HOC
ADD COLUMN IF NOT EXISTS TuyChonUI JSONB NOT NULL DEFAULT '{}'::jsonb;
