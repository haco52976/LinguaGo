-- ============================================================================
-- Migration 002: Add nullable media URL columns (AudioURL / HinhAnhURL / AnhBiaURL)
-- Preserves all 22 core tables & stores only relative/CDN URLs (never BYTEA)
-- ============================================================================

-- 1. TU_VUNG: optional static MP3 pronunciation URL (fallback: Web Speech API) & illustration
ALTER TABLE TU_VUNG
    ADD COLUMN IF NOT EXISTS AudioURL   VARCHAR(255) NULL,
    ADD COLUMN IF NOT EXISTS HinhAnhURL VARCHAR(255) NULL;

-- 2. BO_TU_VUNG: optional cover illustration URL for topic decks
ALTER TABLE BO_TU_VUNG
    ADD COLUMN IF NOT EXISTS AnhBiaURL  VARCHAR(255) NULL;

-- 3. CAU_HOI: optional audio & picture URLs (ready for TOEIC Listening Part 1-4)
ALTER TABLE CAU_HOI
    ADD COLUMN IF NOT EXISTS AudioURL   VARCHAR(255) NULL,
    ADD COLUMN IF NOT EXISTS HinhAnhURL VARCHAR(255) NULL;

-- 4. BAI_HOC: optional cover/diagram image URL (AudioURL already exists from 001)
ALTER TABLE BAI_HOC
    ADD COLUMN IF NOT EXISTS HinhAnhURL VARCHAR(255) NULL;
