-- ============================================================================
-- Migration 009: Admin Analytics Indexes, Audit Constraint ('NguoiDung') &
--                Admin UI Preferences (Dark Mode persistence)
-- Strictly preserves 22 tables in `public` (zero new tables added).
-- Idempotent & safe to re-run via backend runMigrations.js / migrate.py.
-- ============================================================================

BEGIN;

-- 1. Allow 'NguoiDung' audit entries when locking/unlocking user accounts (fixes P0 23514 crash)
ALTER TABLE public.NHAT_KY_NOI_DUNG
  DROP CONSTRAINT IF EXISTS nhat_ky_noi_dung_loaidoituong_check;

ALTER TABLE public.NHAT_KY_NOI_DUNG
  ADD CONSTRAINT nhat_ky_noi_dung_loaidoituong_check
  CHECK (LoaiDoiTuong IN (
    'KhoaHoc', 'BaiHoc', 'BoTuVung', 'TuVung', 'BaiKiemTra', 'CauHoi', 'NguoiDung'
  ));

-- 2. Persist Admin UI preferences (Dark/Light mode, sidebar state) without adding any table
ALTER TABLE public.QUAN_TRI_NOI_DUNG
  ADD COLUMN IF NOT EXISTS TuyChonUI JSONB NOT NULL DEFAULT '{}'::jsonb;

-- 3. Time-series & analytics performance indexes (NFR-01)
CREATE INDEX IF NOT EXISTS idx_hoat_dong_ngay_date
  ON public.HOAT_DONG_NGAY (NgayHoc DESC, MaND);

CREATE INDEX IF NOT EXISTS idx_luot_lam_bai_nop
  ON public.LUOT_LAM_BAI (ThoiDiemNop DESC, MaBKT)
  WHERE ThoiDiemNop IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_tien_do_bai_hoc_upd
  ON public.TIEN_DO_BAI_HOC (CapNhatCuoi DESC, TrangThai);

CREATE INDEX IF NOT EXISTS idx_nguoi_dung_ngaytao
  ON public.NGUOI_DUNG (NgayTao DESC, VaiTro);

CREATE INDEX IF NOT EXISTS idx_thong_bao_nhac_gui
  ON public.THONG_BAO_NHAC_NHO (ThoiDiemGui DESC, DaBamHocNgay);

CREATE INDEX IF NOT EXISTS idx_bai_viet_upd
  ON public.BAI_VIET (ThoiDiemCapNhat DESC, TrangThai);

CREATE INDEX IF NOT EXISTS idx_luot_luyen_noi_td
  ON public.LUOT_LUYEN_NOI (ThoiDiem DESC, MaND);

CREATE INDEX IF NOT EXISTS idx_auth_phien_taoluc
  ON auth.PHIEN_DANG_NHAP (TaoLuc DESC, MaND);

COMMIT;
