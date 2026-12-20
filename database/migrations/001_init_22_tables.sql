-- ============================================================================
-- LinguaGo — Lược đồ Cơ sở dữ liệu PostgreSQL (22 bảng)
-- Bám sát 100% đặc tả trong nhóm/design_pattern.html (Nhóm 17 · ĐH KHTN TP.HCM)
-- ============================================================================

BEGIN;

-- ============================================================================
-- NHÓM A — TÀI KHOẢN & NGÔN NGỮ (4 bảng)
-- ============================================================================

-- 01. NGON_NGU
CREATE TABLE IF NOT EXISTS NGON_NGU (
    MaNN      VARCHAR(10)  PRIMARY KEY,
    TenNN     VARCHAR(100) NOT NULL UNIQUE,
    TrangThai VARCHAR(20)  NOT NULL DEFAULT 'HoatDong'
              CHECK (TrangThai IN ('HoatDong', 'TamNgung'))
);

-- 02. NGUOI_DUNG
CREATE TABLE IF NOT EXISTS NGUOI_DUNG (
    MaND        INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    HoTen       VARCHAR(120) NOT NULL,
    Email       VARCHAR(150) NOT NULL UNIQUE,
    MatKhauHash VARCHAR(255) NULL,
    VaiTro      VARCHAR(20)  NOT NULL
                CHECK (VaiTro IN ('NguoiHoc', 'QuanTriNoiDung')),
    TrangThai   VARCHAR(20)  NOT NULL DEFAULT 'HoatDong'
                CHECK (TrangThai IN ('HoatDong', 'DaKhoa')),
    NgayTao     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 03. NGUOI_HOC (ISA -> NGUOI_DUNG)
CREATE TABLE IF NOT EXISTS NGUOI_HOC (
    MaND        INTEGER     PRIMARY KEY REFERENCES NGUOI_DUNG(MaND) ON DELETE CASCADE,
    MaNN        VARCHAR(10) NOT NULL REFERENCES NGON_NGU(MaNN),
    TrinhDo     VARCHAR(5)  NOT NULL DEFAULT 'A1'
                CHECK (TrinhDo IN ('A1', 'A2', 'B1', 'B2')),
    MucTieuPhut INTEGER     NOT NULL DEFAULT 10
                CHECK (MucTieuPhut IN (5, 10, 15)),
    GioNhac     TIME        NOT NULL DEFAULT '20:00:00',
    BatNhacNho  BOOLEAN     NOT NULL DEFAULT TRUE,
    ChuoiNgay   INTEGER     NOT NULL DEFAULT 0
                CHECK (ChuoiNgay >= 0)
);

-- 04. QUAN_TRI_NOI_DUNG (ISA -> NGUOI_DUNG)
CREATE TABLE IF NOT EXISTS QUAN_TRI_NOI_DUNG (
    MaND      INTEGER      PRIMARY KEY REFERENCES NGUOI_DUNG(MaND) ON DELETE CASCADE,
    ChuyenMon VARCHAR(100) NULL,
    CapQuyen  VARCHAR(30)  NOT NULL DEFAULT 'BienTap'
              CHECK (CapQuyen IN ('BienTap', 'TongBienTap'))
);

-- ============================================================================
-- NHÓM B — HỌC LIỆU & ĐỀ THI (8 bảng)
-- ============================================================================

-- 05. KHOA_HOC
CREATE TABLE IF NOT EXISTS KHOA_HOC (
    MaKH        INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaNN        VARCHAR(10)  NOT NULL REFERENCES NGON_NGU(MaNN),
    MaQTV       INTEGER      NOT NULL REFERENCES QUAN_TRI_NOI_DUNG(MaND),
    TenKH       VARCHAR(150) NOT NULL,
    CapDo       VARCHAR(5)   NOT NULL CHECK (CapDo IN ('A1', 'A2', 'B1', 'B2')),
    ChuDe       VARCHAR(80)  NOT NULL,
    MoTa        TEXT         NULL,
    TrangThai   VARCHAR(20)  NOT NULL DEFAULT 'Nhap'
                CHECK (TrangThai IN ('Nhap', 'DaXuatBan')),
    NgayCapNhat TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 06. BAI_HOC
CREATE TABLE IF NOT EXISTS BAI_HOC (
    MaBH       INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaKH       INTEGER      NOT NULL REFERENCES KHOA_HOC(MaKH) ON DELETE CASCADE,
    TieuDe     VARCHAR(180) NOT NULL,
    LoaiKyNang VARCHAR(20)  NOT NULL
               CHECK (LoaiKyNang IN ('NguPhap', 'DocHieu', 'Viet', 'Nghe', 'Noi')),
    NoiDung    TEXT         NOT NULL,
    AudioURL   VARCHAR(255) NULL,
    LoiThoai   TEXT         NULL,
    ThuTu      INTEGER      NOT NULL CHECK (ThuTu >= 1),
    TrangThai  VARCHAR(20)  NOT NULL DEFAULT 'Nhap'
               CHECK (TrangThai IN ('Nhap', 'DaXuatBan')),
    UNIQUE (MaKH, ThuTu),
    CHECK (LoaiKyNang <> 'Nghe' OR AudioURL IS NOT NULL)
);

-- 07. BO_TU_VUNG
CREATE TABLE IF NOT EXISTS BO_TU_VUNG (
    MaBo      INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaNN      VARCHAR(10)  NOT NULL REFERENCES NGON_NGU(MaNN),
    MaQTV     INTEGER      NOT NULL REFERENCES QUAN_TRI_NOI_DUNG(MaND),
    TenBo     VARCHAR(150) NOT NULL,
    CapDo     VARCHAR(5)   NOT NULL CHECK (CapDo IN ('A1', 'A2', 'B1', 'B2')),
    ChuDe     VARCHAR(80)  NOT NULL,
    TrangThai VARCHAR(20)  NOT NULL DEFAULT 'DaXuatBan'
              CHECK (TrangThai IN ('Nhap', 'DaXuatBan')),
    UNIQUE (MaNN, CapDo, TenBo)
);

-- 08. TU_VUNG
CREATE TABLE IF NOT EXISTS TU_VUNG (
    MaTV           INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaBo           INTEGER      NOT NULL REFERENCES BO_TU_VUNG(MaBo) ON DELETE CASCADE,
    TuGoc          VARCHAR(120) NOT NULL,
    PhienAmIPA     VARCHAR(120) NULL,
    Nghia          VARCHAR(255) NOT NULL,
    ViDu           TEXT         NULL,
    DaXoaTam       BOOLEAN      NOT NULL DEFAULT FALSE,
    ThoiDiemXoaTam TIMESTAMP    NULL,
    UNIQUE (MaBo, TuGoc)
);

-- 09. BAI_KIEM_TRA
CREATE TABLE IF NOT EXISTS BAI_KIEM_TRA (
    MaBKT        INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaNN         VARCHAR(10)  NOT NULL REFERENCES NGON_NGU(MaNN),
    MaQTV        INTEGER      NOT NULL REFERENCES QUAN_TRI_NOI_DUNG(MaND),
    TieuDe       VARCHAR(180) NOT NULL,
    CapDo        VARCHAR(5)   NOT NULL CHECK (CapDo IN ('A1', 'A2', 'B1', 'B2')),
    LoaiKiemTra  VARCHAR(20)  NOT NULL CHECK (LoaiKiemTra IN ('DayDu', 'QuizNhanh')),
    ThoiGianPhut INTEGER      NOT NULL CHECK (ThoiGianPhut > 0),
    TrangThai    VARCHAR(20)  NOT NULL DEFAULT 'Nhap'
                 CHECK (TrangThai IN ('Nhap', 'DaXuatBan'))
);

-- 10. CAU_HOI
CREATE TABLE IF NOT EXISTS CAU_HOI (
    MaCH      INTEGER     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaNN      VARCHAR(10) NOT NULL REFERENCES NGON_NGU(MaNN),
    MaQTV     INTEGER     NOT NULL REFERENCES QUAN_TRI_NOI_DUNG(MaND),
    CapDo     VARCHAR(5)  NOT NULL CHECK (CapDo IN ('A1', 'A2', 'B1', 'B2')),
    NoiDungCH TEXT        NOT NULL,
    GiaiThich TEXT        NULL
);

-- 11. PHUONG_AN (BR-02: tối đa 1 đáp án đúng trên mỗi câu hỏi)
CREATE TABLE IF NOT EXISTS PHUONG_AN (
    MaPA        INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaCH        INTEGER      NOT NULL REFERENCES CAU_HOI(MaCH) ON DELETE CASCADE,
    NoiDungPA   VARCHAR(300) NOT NULL,
    LaDapAnDung BOOLEAN      NOT NULL DEFAULT FALSE,
    ThuTu       INTEGER      NOT NULL CHECK (ThuTu IN (1, 2, 3, 4)),
    UNIQUE (MaCH, ThuTu),
    UNIQUE (MaCH, MaPA)
);

CREATE UNIQUE INDEX IF NOT EXISTS ux_phuong_an_mot_dap_an_dung
    ON PHUONG_AN (MaCH)
    WHERE LaDapAnDung = TRUE;

-- 12. BAI_KIEM_TRA_CAU_HOI
CREATE TABLE IF NOT EXISTS BAI_KIEM_TRA_CAU_HOI (
    MaBKT INTEGER NOT NULL REFERENCES BAI_KIEM_TRA(MaBKT) ON DELETE CASCADE,
    MaCH  INTEGER NOT NULL REFERENCES CAU_HOI(MaCH) ON DELETE RESTRICT,
    ThuTu INTEGER NOT NULL CHECK (ThuTu >= 1),
    PRIMARY KEY (MaBKT, MaCH),
    UNIQUE (MaBKT, ThuTu)
);

-- ============================================================================
-- NHÓM C — TIẾN ĐỘ & ĐÁNH GIÁ (7 bảng)
-- ============================================================================

-- 13. TIEN_DO_BAI_HOC
CREATE TABLE IF NOT EXISTS TIEN_DO_BAI_HOC (
    MaND        INTEGER       NOT NULL REFERENCES NGUOI_HOC(MaND) ON DELETE CASCADE,
    MaBH        INTEGER       NOT NULL REFERENCES BAI_HOC(MaBH) ON DELETE CASCADE,
    TrangThai   VARCHAR(20)   NOT NULL DEFAULT 'ChuaHoc'
                CHECK (TrangThai IN ('ChuaHoc', 'DangHoc', 'HoanThanh')),
    DiemCaoNhat DECIMAL(5, 2) NULL CHECK (DiemCaoNhat BETWEEN 0 AND 100),
    CapNhatCuoi TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (MaND, MaBH)
);

-- 14. TIEN_DO_TU_VUNG_SM2 (BR-01)
CREATE TABLE IF NOT EXISTS TIEN_DO_TU_VUNG_SM2 (
    MaND           INTEGER       NOT NULL REFERENCES NGUOI_HOC(MaND) ON DELETE CASCADE,
    MaTV           INTEGER       NOT NULL REFERENCES TU_VUNG(MaTV) ON DELETE CASCADE,
    HeSoEF         DECIMAL(4, 2) NOT NULL DEFAULT 2.50 CHECK (HeSoEF >= 1.30),
    SoLanLap       INTEGER       NOT NULL DEFAULT 0 CHECK (SoLanLap >= 0),
    KhoangCachNgay INTEGER       NOT NULL DEFAULT 0 CHECK (KhoangCachNgay >= 0),
    ThoiDiemOnKe   TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    MucDanhGiaCuoi INTEGER       NULL CHECK (MucDanhGiaCuoi IN (1, 3, 4, 5)),
    DaLuu          BOOLEAN       NOT NULL DEFAULT FALSE,
    PRIMARY KEY (MaND, MaTV)
);

-- 15. BAI_VIET (BR-03: tối thiểu 50 từ khi nộp)
CREATE TABLE IF NOT EXISTS BAI_VIET (
    MaBV            INTEGER     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaND            INTEGER     NOT NULL REFERENCES NGUOI_HOC(MaND) ON DELETE CASCADE,
    MaBH            INTEGER     NOT NULL REFERENCES BAI_HOC(MaBH),
    NoiDung         TEXT        NOT NULL,
    SoTu            INTEGER     NOT NULL DEFAULT 0 CHECK (SoTu >= 0),
    TrangThai       VARCHAR(20) NOT NULL DEFAULT 'BanNhap'
                    CHECK (TrangThai IN ('BanNhap', 'DaNop')),
    ThoiDiemCapNhat TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CHECK (TrangThai = 'BanNhap' OR SoTu >= 50)
);

-- 16. GOI_Y_SUA_LOI
CREATE TABLE IF NOT EXISTS GOI_Y_SUA_LOI (
    MaGoiY      INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaBV        INTEGER      NOT NULL REFERENCES BAI_VIET(MaBV) ON DELETE CASCADE,
    ViTriBatDau INTEGER      NOT NULL CHECK (ViTriBatDau >= 0),
    DoanGoc     VARCHAR(200) NOT NULL,
    DeXuatSua   VARCHAR(200) NOT NULL,
    LoaiLoi     VARCHAR(30)  NOT NULL CHECK (LoaiLoi IN ('ChinhTa', 'NguPhap', 'TuVung')),
    DaApDung    BOOLEAN      NOT NULL DEFAULT FALSE
);

-- 17. LUOT_LUYEN_NOI (BR-04 & NFR-04: không lưu tệp ghi âm)
CREATE TABLE IF NOT EXISTS LUOT_LUYEN_NOI (
    MaLN           INTEGER   GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaND           INTEGER   NOT NULL REFERENCES NGUOI_HOC(MaND) ON DELETE CASCADE,
    MaBH           INTEGER   NOT NULL REFERENCES BAI_HOC(MaBH),
    VanBanNhanDang TEXT      NOT NULL,
    DiemPhatAm     INTEGER   NOT NULL CHECK (DiemPhatAm BETWEEN 0 AND 100),
    TuCanSua       TEXT      NULL,
    ThoiDiem       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 18. LUOT_LAM_BAI (BR-02)
CREATE TABLE IF NOT EXISTS LUOT_LAM_BAI (
    MaLuot         INTEGER       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaND           INTEGER       NOT NULL REFERENCES NGUOI_HOC(MaND) ON DELETE CASCADE,
    MaBKT          INTEGER       NOT NULL REFERENCES BAI_KIEM_TRA(MaBKT),
    ThoiDiemBatDau TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ThoiDiemNop    TIMESTAMP     NULL,
    SoCauDung      INTEGER       NOT NULL DEFAULT 0 CHECK (SoCauDung >= 0),
    DiemSo         DECIMAL(4, 2) NULL CHECK (DiemSo BETWEEN 0 AND 10),
    XepLoai        VARCHAR(20)   NULL CHECK (XepLoai IN ('Gioi', 'Kha', 'TrungBinh', 'CanOn'))
);

-- 19. CHI_TIET_TRA_LOI (FK ghép đảm bảo MaPAChon thuộc đúng MaCH)
CREATE TABLE IF NOT EXISTS CHI_TIET_TRA_LOI (
    MaLuot   INTEGER NOT NULL REFERENCES LUOT_LAM_BAI(MaLuot) ON DELETE CASCADE,
    MaCH     INTEGER NOT NULL REFERENCES CAU_HOI(MaCH),
    MaPAChon INTEGER NULL,
    DungSai  BOOLEAN NULL,
    PRIMARY KEY (MaLuot, MaCH),
    FOREIGN KEY (MaCH, MaPAChon) REFERENCES PHUONG_AN(MaCH, MaPA)
);

-- ============================================================================
-- NHÓM D — THÓI QUEN & NHẬT KÝ (3 bảng)
-- ============================================================================

-- 20. HOAT_DONG_NGAY (Thực thể yếu phụ thuộc NGUOI_HOC)
CREATE TABLE IF NOT EXISTS HOAT_DONG_NGAY (
    MaND       INTEGER NOT NULL REFERENCES NGUOI_HOC(MaND) ON DELETE CASCADE,
    NgayHoc    DATE    NOT NULL,
    SoPhutHoc  INTEGER NOT NULL DEFAULT 0 CHECK (SoPhutHoc >= 0),
    SoTheDaOn  INTEGER NOT NULL DEFAULT 0 CHECK (SoTheDaOn >= 0),
    DatMucTieu BOOLEAN NOT NULL DEFAULT FALSE,
    PRIMARY KEY (MaND, NgayHoc)
);

-- 21. THONG_BAO_NHAC_NHO (UC-25)
CREATE TABLE IF NOT EXISTS THONG_BAO_NHAC_NHO (
    MaTB         INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaND         INTEGER      NOT NULL REFERENCES NGUOI_HOC(MaND) ON DELETE CASCADE,
    NoiDung      VARCHAR(255) NOT NULL,
    PhutConThieu INTEGER      NOT NULL CHECK (PhutConThieu > 0),
    ThoiDiemGui  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    DaBamHocNgay BOOLEAN      NOT NULL DEFAULT FALSE
);

-- 22. NHAT_KY_NOI_DUNG (NFR-07 & BR-06)
CREATE TABLE IF NOT EXISTS NHAT_KY_NOI_DUNG (
    MaNK         INTEGER     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MaQTV        INTEGER     NOT NULL REFERENCES QUAN_TRI_NOI_DUNG(MaND),
    LoaiDoiTuong VARCHAR(30) NOT NULL
                 CHECK (LoaiDoiTuong IN ('KhoaHoc', 'BaiHoc', 'BoTuVung', 'TuVung', 'BaiKiemTra', 'CauHoi')),
    MaDoiTuong   INTEGER     NOT NULL,
    HanhDong     VARCHAR(20) NOT NULL
                 CHECK (HanhDong IN ('Them', 'Sua', 'XoaTam', 'KhoiPhuc', 'XoaHan', 'XuatBan')),
    ThoiDiem     TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ChiTiet      TEXT        NULL
);

-- ============================================================================
-- CHỈ MỤC TỐI ƯU HIỆU NĂNG CHO DỮ LIỆU LỚN (NFR-01)
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_bo_tu_vung_capdo    ON BO_TU_VUNG (MaNN, CapDo, TrangThai);
CREATE INDEX IF NOT EXISTS idx_tu_vung_mabo        ON TU_VUNG (MaBo) WHERE DaXoaTam = FALSE;
CREATE INDEX IF NOT EXISTS idx_tu_vung_tugoc_lower ON TU_VUNG (LOWER(TuGoc));
CREATE INDEX IF NOT EXISTS idx_sm2_due             ON TIEN_DO_TU_VUNG_SM2 (MaND, ThoiDiemOnKe);
CREATE INDEX IF NOT EXISTS idx_cau_hoi_capdo       ON CAU_HOI (MaNN, CapDo);
CREATE INDEX IF NOT EXISTS idx_bai_hoc_makh        ON BAI_HOC (MaKH, ThuTu);
CREATE INDEX IF NOT EXISTS idx_nhat_ky_thoidiem    ON NHAT_KY_NOI_DUNG (ThoiDiem DESC);

COMMIT;
