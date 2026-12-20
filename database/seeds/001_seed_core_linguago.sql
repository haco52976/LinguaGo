-- ============================================================================
-- LinguaGo Seed 001: Tài khoản, Ngôn ngữ, Khóa học, Bài học chuẩn & Kiểm tra
-- ============================================================================
BEGIN;

-- 1. Ngôn ngữ (NFR-06)
INSERT INTO NGON_NGU (MaNN, TenNN, TrangThai) VALUES
  ('en', 'Tiếng Anh (English)', 'HoatDong'),
  ('ja', 'Tiếng Nhật (Japanese)', 'TamNgung'),
  ('ko', 'Tiếng Hàn (Korean)', 'TamNgung'),
  ('zh', 'Tiếng Trung (Chinese)', 'TamNgung')
ON CONFLICT (MaNN) DO NOTHING;

-- 2. Tài khoản Người dùng (1 Admin + 1 Learner demo)
INSERT INTO NGUOI_DUNG (HoTen, Email, MatKhauHash, VaiTro, TrangThai) VALUES
  ('Quản trị nội dung LinguaGo', 'admin@linguago.vn', 'demo_hash_admin123', 'QuanTriNoiDung', 'HoatDong'),
  ('Nguyễn Minh Anh', 'minhanh@gmail.com', 'demo_hash_learner123', 'NguoiHoc', 'HoatDong')
ON CONFLICT (Email) DO NOTHING;

INSERT INTO QUAN_TRI_NOI_DUNG (MaND, ChuyenMon, CapQuyen)
SELECT MaND, 'Biên tập TOEIC & CEFR A1-B2', 'TongBienTap'
FROM NGUOI_DUNG WHERE Email = 'admin@linguago.vn'
ON CONFLICT (MaND) DO NOTHING;

INSERT INTO NGUOI_HOC (MaND, MaNN, TrinhDo, MucTieuPhut, GioNhac, BatNhacNho, ChuoiNgay)
SELECT MaND, 'en', 'A2', 15, '20:00:00', TRUE, 12
FROM NGUOI_DUNG WHERE Email = 'minhanh@gmail.com'
ON CONFLICT (MaND) DO NOTHING;

-- 3. Khóa học TOEIC / CEFR A1-B2
INSERT INTO KHOA_HOC (MaNN, MaQTV, TenKH, CapDo, ChuDe, MoTa, TrangThai)
SELECT 'en', q.MaND, v.TenKH, v.CapDo, v.ChuDe, v.MoTa, 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q
JOIN NGUOI_DUNG u ON u.MaND = q.MaND AND u.Email = 'admin@linguago.vn'
CROSS JOIN (VALUES
  ('TOEIC A1 · Khởi đầu nền tảng', 'A1', 'Đời sống & Công sở cơ bản', 'Từ vựng cốt lõi TOEIC A1, câu đơn, động từ to be và thì hiện tại đơn.'),
  ('TOEIC A2 · Giao tiếp công việc', 'A2', 'Công việc văn phòng', 'Giao tiếp văn phòng, viết email công việc, báo cáo tiến độ và Hiện tại hoàn thành.'),
  ('TOEIC B1 · Thảo luận & Đàm phán', 'B1', 'Kinh doanh & Dự án', 'Trình bày đề xuất dự án, đàm phán hợp đồng, câu điều kiện và mệnh đề quan hệ.'),
  ('TOEIC B2 · Phân tích & Chuyên ngành', 'B2', 'Tài chính & Kỹ thuật', 'Đọc hiểu báo cáo chuyên sâu Part 7, câu bị động trang trọng và viết tài liệu phân tích.')
) AS v(TenKH, CapDo, ChuDe, MoTa)
WHERE NOT EXISTS (SELECT 1 FROM KHOA_HOC kh WHERE kh.TenKH = v.TenKH);

-- 4. Bài học chuẩn đại diện đủ 5 kỹ năng cho Khóa A2
WITH kh AS (SELECT MaKH FROM KHOA_HOC WHERE CapDo = 'A2' ORDER BY MaKH LIMIT 1)
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, AudioURL, LoiThoai, ThuTu, TrangThai)
SELECT kh.MaKH, v.TieuDe, v.LoaiKyNang, v.NoiDung, v.AudioURL, v.LoiThoai, v.ThuTu, 'DaXuatBan'
FROM kh
CROSS JOIN (VALUES
  ('Thì Hiện tại hoàn thành trong báo cáo công việc', 'NguPhap', 'Cấu trúc: S + have/has + V3/ed. Diễn tả hành động đã hoàn tất có kết quả đến hiện tại.', NULL, NULL, 1),
  ('Đọc hiểu Email cập nhật tiến độ dự án (TOEIC Part 7)', 'DocHieu', 'Dear Team, I am pleased to inform you that we have completed the prototype ahead of schedule.', '/media/audio/reading-a2-1.mp3', NULL, 2),
  ('Viết Email xác nhận lịch họp với khách hàng', 'Viet', 'Viết một email tối thiểu 50 từ xác nhận lịch họp tuần tới và đính kèm tài liệu chuẩn bị.', NULL, NULL, 3),
  ('Nghe hội thoại văn phòng — Lên lịch cuộc họp (TOEIC Part 3)', 'Nghe', 'Nghe đoạn hội thoại giữa quản lý và nhân viên, chọn đáp án đúng cho 4 câu hỏi.', '/media/audio/toeic-p3-a2-1.mp3', 'W: Have you confirmed the conference room for Friday? M: Yes, I booked Room 302 at 10 AM.', 4),
  ('Luyện phát âm câu mẫu thuyết trình ngắn', 'Noi', 'We have finalized the quarterly budget and shared the report with all departments.', '/media/audio/speaking-a2-1.mp3', NULL, 5)
) AS v(TieuDe, LoaiKyNang, NoiDung, AudioURL, LoiThoai, ThuTu)
ON CONFLICT (MaKH, ThuTu) DO NOTHING;

-- 5. Đề kiểm tra & Câu hỏi TOEIC Part 5 mẫu (BR-02: đúng 1 đáp án đúng/câu)
WITH qtv AS (
  SELECT q.MaND FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1
)
INSERT INTO BAI_KIEM_TRA (MaNN, MaQTV, TieuDe, CapDo, LoaiKiemTra, ThoiGianPhut, TrangThai)
SELECT 'en', qtv.MaND, v.TieuDe, v.CapDo, v.Loai, v.Phut, 'DaXuatBan'
FROM qtv
CROSS JOIN (VALUES
  ('Kiểm tra TOEIC Part 5 — Ngữ pháp & Từ vựng A2', 'A2', 'DayDu', 20),
  ('Quiz phản xạ nhanh 5 câu TOEIC', 'A2', 'QuizNhanh', 5)
) AS v(TieuDe, CapDo, Loai, Phut)
WHERE NOT EXISTS (SELECT 1 FROM BAI_KIEM_TRA b WHERE b.TieuDe = v.TieuDe);

-- 6. Nhật ký khởi tạo hệ thống (NFR-07)
INSERT INTO NHAT_KY_NOI_DUNG (MaQTV, LoaiDoiTuong, MaDoiTuong, HanhDong, ChiTiet)
SELECT q.MaND, 'KhoaHoc', 1, 'XuatBan', 'Khởi tạo dữ liệu nền LinguaGo TOEIC A1-B2'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
AND NOT EXISTS (SELECT 1 FROM NHAT_KY_NOI_DUNG);

-- 7. Hoạt động ngày mẫu (BR-05)
INSERT INTO HOAT_DONG_NGAY (MaND, NgayHoc, SoPhutHoc, SoTheDaOn, DatMucTieu)
SELECT nh.MaND, CURRENT_DATE - gs.d, (10 + (gs.d % 8)), (15 + gs.d * 2), ((10 + (gs.d % 8)) >= nh.MucTieuPhut)
FROM NGUOI_HOC nh
JOIN NGUOI_DUNG u ON u.MaND = nh.MaND AND u.Email = 'minhanh@gmail.com'
CROSS JOIN generate_series(0, 6) AS gs(d)
ON CONFLICT (MaND, NgayHoc) DO NOTHING;

COMMIT;
