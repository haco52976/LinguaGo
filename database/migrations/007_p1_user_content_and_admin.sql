-- Migration 007: P0/P1 Production Readiness & SRS Compliance
-- 1. Seed 5 real TOEIC questions into BAI_KIEM_TRA #2 (UC-22 Mobile Quick 5-Question Quiz)
-- 2. Add BR-06 soft-delete columns (DaXoaTam, ThoiDiemXoaTam) to BAI_HOC & CAU_HOI
-- 3. Create auth.DAT_LAI_MAT_KHAU for Forgot/Reset Password flow
-- 4. Create lotrinh.NOI_DUNG_CA_NHAN for multi-tenant custom Reading articles & Writing prompts
-- Keeps public schema strictly at the 22 SRS tables defined in design_pattern.html.

BEGIN;

-- 1. BR-06 Soft-Delete columns for BAI_HOC & CAU_HOI
ALTER TABLE public.BAI_HOC
  ADD COLUMN IF NOT EXISTS DaXoaTam BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS ThoiDiemXoaTam TIMESTAMP NULL;

ALTER TABLE public.CAU_HOI
  ADD COLUMN IF NOT EXISTS DaXoaTam BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS ThoiDiemXoaTam TIMESTAMP NULL;

CREATE INDEX IF NOT EXISTS idx_bai_hoc_daxoatam ON public.BAI_HOC (DaXoaTam) WHERE DaXoaTam = TRUE;
CREATE INDEX IF NOT EXISTS idx_cau_hoi_daxoatam ON public.CAU_HOI (DaXoaTam) WHERE DaXoaTam = TRUE;

-- 2. UC-22: Ensure BAI_KIEM_TRA #2 ("Quiz phản xạ nhanh 5 câu TOEIC") has 5 valid questions
INSERT INTO public.BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu)
SELECT 2, q.MaCH, q.rn
FROM (
  SELECT ch.MaCH, ROW_NUMBER() OVER (ORDER BY ch.CapDo, ch.MaCH) AS rn
  FROM public.CAU_HOI ch
  WHERE ch.DaXoaTam = FALSE
    AND EXISTS (
      SELECT 1 FROM public.PHUONG_AN pa WHERE pa.MaCH = ch.MaCH AND pa.LaDapAnDung = TRUE
    )
    AND (SELECT COUNT(*) FROM public.PHUONG_AN pa WHERE pa.MaCH = ch.MaCH) = 4
  LIMIT 5
) q
WHERE EXISTS (SELECT 1 FROM public.BAI_KIEM_TRA WHERE MaBKT = 2)
  AND (SELECT COUNT(*) FROM public.BAI_KIEM_TRA_CAU_HOI WHERE MaBKT = 2) = 0
ON CONFLICT DO NOTHING;

-- 3. Auth Password Reset Tokens (15-min hashed token)
CREATE TABLE IF NOT EXISTS auth.DAT_LAI_MAT_KHAU (
  MaToken    INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  MaND       INTEGER      NOT NULL REFERENCES public.NGUOI_DUNG(MaND) ON DELETE CASCADE,
  TokenHash  VARCHAR(128) NOT NULL UNIQUE,
  HetHanLuc  TIMESTAMP    NOT NULL,
  DaSuDung   BOOLEAN      NOT NULL DEFAULT FALSE,
  TaoLuc     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_dat_lai_mat_khau_mand
  ON auth.DAT_LAI_MAT_KHAU (MaND)
  WHERE DaSuDung = FALSE;

-- 4. Multi-tenant User Custom Reading Articles & Writing Prompts (eliminates RAM split-brain)
CREATE TABLE IF NOT EXISTS lotrinh.NOI_DUNG_CA_NHAN (
  MaItem     INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  MaND       INTEGER      NOT NULL REFERENCES public.NGUOI_DUNG(MaND) ON DELETE CASCADE,
  Loai       VARCHAR(20)  NOT NULL CHECK (Loai IN ('DocHieu', 'DeViet')),
  TieuDe     VARCHAR(200) NOT NULL,
  CapDo      VARCHAR(5)   NOT NULL DEFAULT 'A2' CHECK (CapDo IN ('A1', 'A2', 'B1', 'B2')),
  DuLieuJSON JSONB        NOT NULL,
  TaoLuc     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CapNhatLuc TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_noi_dung_ca_nhan_mand_loai
  ON lotrinh.NOI_DUNG_CA_NHAN (MaND, Loai, MaItem DESC);

COMMIT;
