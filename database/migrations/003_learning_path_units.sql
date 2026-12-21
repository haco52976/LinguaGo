-- Migration 003: Chặng lộ trình A1–B2 (idempotent).
-- Đặt trong schema riêng "lotrinh" để schema public vẫn đúng 22 bảng (Postman/verify_db đang assert 22).
-- LƯU Ý: initdb của Docker chạy migration TRƯỚC khi có seed, nên phải chạy lại file này sau khi nạp seed.
BEGIN;

-- "Hôm nay" và streak tính theo giờ Việt Nam (áp dụng cho kết nối mới, cần restart backend)
DO $$ BEGIN
  EXECUTE format('ALTER DATABASE %I SET timezone TO %L', current_database(), 'Asia/Ho_Chi_Minh');
END $$;

CREATE SCHEMA IF NOT EXISTS lotrinh;

CREATE TABLE IF NOT EXISTS lotrinh.CHANG_LO_TRINH (
    MaChang  INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaKH     INTEGER      NOT NULL REFERENCES public.KHOA_HOC(MaKH) ON DELETE CASCADE,
    ThuTu    INTEGER      NOT NULL CHECK (ThuTu >= 1),
    TenChang VARCHAR(150) NOT NULL,
    UNIQUE (MaKH, ThuTu)
);
-- Khóa chính là mã học liệu: mỗi mục chỉ thuộc một chặng, chạy lại không bị nhân đôi
CREATE TABLE IF NOT EXISTS lotrinh.CHANG_BO_TU (
    MaBo    INTEGER PRIMARY KEY REFERENCES public.BO_TU_VUNG(MaBo) ON DELETE CASCADE,
    MaChang INTEGER NOT NULL REFERENCES lotrinh.CHANG_LO_TRINH(MaChang) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS lotrinh.CHANG_BAI_HOC (
    MaBH    INTEGER PRIMARY KEY REFERENCES public.BAI_HOC(MaBH) ON DELETE CASCADE,
    MaChang INTEGER NOT NULL REFERENCES lotrinh.CHANG_LO_TRINH(MaChang) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS lotrinh.CHANG_KIEM_TRA (
    MaBKT   INTEGER PRIMARY KEY REFERENCES public.BAI_KIEM_TRA(MaBKT) ON DELETE CASCADE,
    MaChang INTEGER NOT NULL REFERENCES lotrinh.CHANG_LO_TRINH(MaChang) ON DELETE CASCADE
);

INSERT INTO lotrinh.CHANG_LO_TRINH (MaKH, ThuTu, TenChang)
SELECT k.MaKH, s.n, k.CapDo || ' · Chặng ' || s.n || CASE s.n WHEN 1 THEN ' · Nền tảng' ELSE ' · Củng cố' END
FROM public.KHOA_HOC k CROSS JOIN (VALUES (1), (2)) s(n)
ON CONFLICT (MaKH, ThuTu) DO NOTHING;

-- Chia đôi bộ từ theo cấp độ
INSERT INTO lotrinh.CHANG_BO_TU (MaBo, MaChang)
SELECT x.MaBo, c.MaChang
FROM (SELECT MaBo, CapDo, NTILE(2) OVER (PARTITION BY CapDo ORDER BY MaBo) AS n
      FROM public.BO_TU_VUNG WHERE TrangThai = 'DaXuatBan' AND MaNN = 'en') x
JOIN public.KHOA_HOC k ON k.CapDo = x.CapDo AND k.MaNN = 'en'
JOIN lotrinh.CHANG_LO_TRINH c ON c.MaKH = k.MaKH AND c.ThuTu = x.n
ON CONFLICT (MaBo) DO NOTHING;

-- Chia đôi bài Ngữ pháp và Đọc hiểu (riêng từng kỹ năng)
INSERT INTO lotrinh.CHANG_BAI_HOC (MaBH, MaChang)
SELECT x.MaBH, c.MaChang
FROM (SELECT MaBH, MaKH, NTILE(2) OVER (PARTITION BY MaKH, LoaiKyNang ORDER BY ThuTu) AS n
      FROM public.BAI_HOC WHERE TrangThai = 'DaXuatBan' AND LoaiKyNang IN ('NguPhap', 'DocHieu')) x
JOIN lotrinh.CHANG_LO_TRINH c ON c.MaKH = x.MaKH AND c.ThuTu = x.n
ON CONFLICT (MaBH) DO NOTHING;

-- Checkpoint: cấp chỉ có 1 đề thì gắn vào chặng 2 (cuối cấp); có nhiều đề thì chặng 1, 2 mỗi chặng 1 đề
INSERT INTO lotrinh.CHANG_KIEM_TRA (MaBKT, MaChang)
SELECT x.MaBKT, c.MaChang
FROM (SELECT MaBKT, CapDo, ROW_NUMBER() OVER w AS rn, COUNT(*) OVER (PARTITION BY CapDo) AS total
      FROM public.BAI_KIEM_TRA WHERE TrangThai = 'DaXuatBan' AND LoaiKiemTra = 'DayDu'
      WINDOW w AS (PARTITION BY CapDo ORDER BY MaBKT)) x
JOIN public.KHOA_HOC k ON k.CapDo = x.CapDo AND k.MaNN = 'en'
JOIN lotrinh.CHANG_LO_TRINH c ON c.MaKH = k.MaKH
     AND c.ThuTu = CASE WHEN x.total = 1 THEN 2 ELSE x.rn END
WHERE x.rn <= 2
ON CONFLICT (MaBKT) DO NOTHING;

COMMIT;
