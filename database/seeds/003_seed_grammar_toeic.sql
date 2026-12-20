-- ============================================================================
-- Seed 003: TOEIC/CEFR A1-B2 Grammar Lessons (24) & Exam Questions (48 MCQs)
-- Idempotent PostgreSQL seed obeying BR-02 (1 correct option per question)
-- ============================================================================
BEGIN;

-- Clean legacy plain-text grammar stub so all 24 lessons use structured JSON
DELETE FROM BAI_HOC WHERE LoaiKyNang = 'NguPhap' AND NoiDung NOT LIKE '{%';

-- 1. Insert 24 Grammar Lessons into BAI_HOC (6 per CEFR level A1-B2)
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Thì Hiện tại đơn (Present Simple) trong lịch trình & quy định', 'NguPhap', '{"formula": "S + V(s/es) / S + do(es) not + V0", "summary": "Diễn tả thói quen, lịch trình cố định, sự thật hiển nhiên và quy định công ty.", "usage": ["Lịch tàu xe, giờ làm việc cố định (The office opens at 8:30 AM).", "Sự thật chung và quy trình vận hành chuẩn trong doanh nghiệp."], "signalWords": ["always", "usually", "every day", "often", "quarterly", "regularly"], "commonMistake": "Quên thêm -s/-es với chủ ngữ ngôi thứ 3 số ít (he/she/it/the company).", "examples": [{"en": "Our department holds a briefing every Monday morning.", "vi": "Phòng ban chúng tôi tổ chức họp giao ban vào mỗi sáng thứ Hai."}, {"en": "The shuttle bus departs from the main gate at 7:45 AM.", "vi": "Xe buýt đưa đón khởi hành từ cổng chính lúc 7:45 sáng."}], "miniQuiz": {"q": "The customer service desk _____ at 6:00 PM on weekdays.", "opts": ["close", "closes", "closing", "closed"], "ans": 1, "exp": "Chủ ngữ số ít ''The customer service desk'' + lịch trình cố định -> dùng Hiện tại đơn ''closes''."}}', 101, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Thì Hiện tại tiếp diễn (Present Continuous) cho kế hoạch gần', 'NguPhap', '{"formula": "S + am/is/are + V-ing", "summary": "Diễn tả hành động đang diễn ra lúc nói hoặc dự án tạm thời đang triển khai.", "usage": ["Sự việc đang diễn ra ngay tại thời điểm nói (currently, at the moment).", "Kế hoạch đã sắp xếp chắc chắn trong tương lai gần."], "signalWords": ["now", "currently", "at the moment", "this week", "right now"], "commonMistake": "Dùng V-ing với động từ trạng thái (know, believe, belong, own).", "examples": [{"en": "We are currently upgrading the warehouse inventory software.", "vi": "Chúng tôi hiện đang nâng cấp phần mềm quản lý kho."}, {"en": "Ms. Tran is meeting the supplier tomorrow afternoon.", "vi": "Cô Trần sẽ gặp nhà cung cấp vào chiều mai."}], "miniQuiz": {"q": "The IT team _____ the server room right now.", "opts": ["inspect", "inspects", "is inspecting", "inspected"], "ans": 2, "exp": "Có dấu hiệu ''right now'' -> chia Hiện tại tiếp diễn ''is inspecting''."}}', 102, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Danh từ đếm được, không đếm được & Mạo từ (a/an/the)', 'NguPhap', '{"formula": "a/an + N(số ít) | the + N(xác định) | much/little + N(không đếm được)", "summary": "Phân biệt danh từ đếm được và không đếm được thường gặp trong TOEIC (equipment, information, advice).", "usage": ["Dùng ''a/an'' trước danh từ đếm được số ít nhắc lần đầu.", "Không thêm -s vào danh từ không đếm được như information, equipment, luggage, furniture."], "signalWords": ["a/an", "the", "many / few", "much / little", "a piece of"], "commonMistake": "Viết sai ''informations'' hoặc ''equipments'' trong bài thi TOEIC Part 5.", "examples": [{"en": "Please submit an updated resume before Friday.", "vi": "Vui lòng nộp sơ yếu lý lịch đã cập nhật trước thứ Sáu."}, {"en": "The lab purchased new testing equipment last month.", "vi": "Phòng thí nghiệm đã mua thiết bị kiểm thử mới vào tháng trước."}], "miniQuiz": {"q": "Could you send me _____ information about the training schedule?", "opts": ["an", "many", "some", "a few"], "ans": 2, "exp": "''information'' là danh từ không đếm được nên chỉ đi với ''some'' (không dùng an/many/a few)."}}', 103, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Đại từ nhân xưng, Sở hữu & Phản thân (Pronouns)', 'NguPhap', '{"formula": "Subject (I/he) | Object (me/him) | Possessive Adj (my/his) + N | Reflexive (myself/himself)", "summary": "Chọn đúng dạng đại từ theo vị trí trong câu — dạng bài xuất hiện đều đặn 2-3 câu mỗi đề TOEIC.", "usage": ["Tính từ sở hữu (their, its, our) luôn đứng trước danh từ.", "Đại từ phản thân (themselves, himself) dùng khi chủ ngữ và tân ngữ là cùng một đối tượng hoặc để nhấn mạnh."], "signalWords": ["by oneself", "on one''s own", "their + N", "theirs"], "commonMistake": "Nhầm lẫn giữa ''its'' (của nó) và ''it''s'' (it is).", "examples": [{"en": "All employees must wear their identification badges inside the building.", "vi": "Tất cả nhân viên phải đeo thẻ nhận diện của họ trong tòa nhà."}, {"en": "The director himself reviewed every budget proposal.", "vi": "Chính giám đốc đã xem xét từng bản đề xuất ngân sách."}], "miniQuiz": {"q": "The company announced that _____ new branch will open in Da Nang.", "opts": ["it", "its", "it''s", "itself"], "ans": 1, "exp": "Trước cụm danh từ ''new branch'' cần tính từ sở hữu ''its''."}}', 104, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Giới từ chỉ thời gian & nơi chốn (in / on / at)', 'NguPhap', '{"formula": "at (giờ/điểm cụ thể) | on (ngày/thứ/bề mặt) | in (tháng/năm/không gian kín)", "summary": "Dùng chuẩn 3 giới từ cốt lõi in, on, at cho lịch họp, hạn chót và địa điểm.", "usage": ["at + giờ (at 9:00 AM), địa điểm cụ thể (at the reception desk).", "on + ngày cụ thể (on May 15), thứ (on Tuesday), tầng (on the 3rd floor).", "in + tháng/quý/năm (in October, in 2026), thành phố (in Hanoi)."], "signalWords": ["at 9 AM", "on Monday", "on the 2nd floor", "in Q3"], "commonMistake": "Dùng ''in'' thay vì ''on'' trước ngày có kèm tháng (đúng: on June 10).", "examples": [{"en": "The quarterly audit begins on April 12 at 9:00 AM.", "vi": "Đợt kiểm toán quý bắt đầu vào ngày 12 tháng 4 lúc 9:00 sáng."}, {"en": "Conference Room B is located on the fourth floor.", "vi": "Phòng họp B nằm ở tầng bốn."}], "miniQuiz": {"q": "The annual shareholders'' meeting will take place _____ Friday morning.", "opts": ["in", "at", "on", "to"], "ans": 2, "exp": "Trước thứ trong tuần (dù có thêm morning) luôn dùng giới từ ''on''."}}', 105, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Động từ khuyết thiếu cơ bản (can / must / should / may)', 'NguPhap', '{"formula": "S + Modal Verb + V0 (nguyên mẫu không to)", "summary": "Diễn tả khả năng, nghĩa vụ, lời khuyên và sự cho phép trong thông báo văn phòng.", "usage": ["must / have to: quy định bắt buộc (Visitors must sign in).", "should: lời khuyên, khuyến nghị (You should back up your files).", "may / can: sự cho phép hoặc khả năng."], "signalWords": ["must", "should", "may", "can", "cannot"], "commonMistake": "Chia động từ có -s hoặc thêm ''to'' sau động từ khuyết thiếu (sai: must to submit).", "examples": [{"en": "All expense receipts must be submitted within five business days.", "vi": "Mọi hóa đơn chi phí phải được nộp trong vòng năm ngày làm việc."}, {"en": "Staff members may use the lounge during lunch breaks.", "vi": "Nhân viên có thể sử dụng phòng chờ trong giờ nghỉ trưa."}], "miniQuiz": {"q": "Applicants must _____ the online form before the deadline.", "opts": ["completes", "complete", "completing", "to complete"], "ans": 1, "exp": "Sau động từ khuyết thiếu ''must'' luôn dùng động từ nguyên mẫu không to ''complete''."}}', 106, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Thì Quá khứ đơn vs Hiện tại hoàn thành trong báo cáo', 'NguPhap', '{"formula": "Past Simple: S + V2/ed | Present Perfect: S + have/has + V3/ed", "summary": "Phân biệt mốc thời gian đã chấm dứt trong quá khứ với kết quả kéo dài tới hiện tại.", "usage": ["Quá khứ đơn đi với mốc thời gian xác định (yesterday, last year, in 2024, ago).", "Hiện tại hoàn thành đi với since, for, already, yet, recently, over the past 3 years."], "signalWords": ["last quarter", "ago", "since", "for", "recently", "so far"], "commonMistake": "Dùng Hiện tại hoàn thành với mốc quá khứ cụ thể như ''yesterday'' hoặc ''last month''.", "examples": [{"en": "Sales rose by 12% last quarter.", "vi": "Doanh số đã tăng 12% vào quý trước."}, {"en": "Our company has expanded into four new markets since 2023.", "vi": "Công ty chúng tôi đã mở rộng sang bốn thị trường mới kể từ năm 2023."}], "miniQuiz": {"q": "Ms. Linh _____ as the regional manager since 2022.", "opts": ["worked", "works", "has worked", "is working"], "ans": 2, "exp": "Có ''since 2022'' chỉ hành động kéo dài từ quá khứ đến hiện tại -> dùng ''has worked''."}}', 101, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'So sánh hơn & So sánh nhất (Comparatives & Superlatives)', 'NguPhap', '{"formula": "adj-er / more + adj + than | the + adj-est / the most + adj", "summary": "So sánh hiệu suất, chi phí và sản phẩm — rất phổ biến trong TOEIC Part 5 và Part 7.", "usage": ["Tính từ ngắn thêm -er/-est; tính từ dài dùng more/most.", "Nhấn mạnh mức độ so sánh hơn bằng ''much / far / significantly + comparative''."], "signalWords": ["than", "the most", "much more", "by far", "of all"], "commonMistake": "Dùng ''more'' cùng lúc với đuôi ''-er'' (sai: more faster) hoặc dùng ''very'' trước so sánh hơn.", "examples": [{"en": "The new printer is significantly faster than the previous model.", "vi": "Máy in mới nhanh hơn đáng kể so với mẫu trước đó."}, {"en": "This is the most cost-effective logistics route available.", "vi": "Đây là tuyến vận tải tiết kiệm chi phí nhất hiện có."}], "miniQuiz": {"q": "The revised software runs _____ efficiently than the older version.", "opts": ["most", "more", "very", "too"], "ans": 1, "exp": "Có ''than'' và trạng từ dài ''efficiently'' -> dùng so sánh hơn ''more''."}}', 102, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Danh động từ (V-ing) vs Động từ nguyên mẫu (To-V)', 'NguPhap', '{"formula": "enjoy/avoid/consider/recommend + V-ing | decide/plan/expect/agree + to-V", "summary": "Nhận diện nhanh động từ nào theo sau bởi V-ing và động từ nào theo sau bởi To-V.", "usage": ["Sau mọi giới từ (by, for, without, in addition to, look forward to) luôn dùng V-ing.", "Nhóm động từ mục đích/dự định (plan, decide, promise, fail, offer) đi với to-V."], "signalWords": ["consider + V-ing", "look forward to + V-ing", "decide + to V", "in order to + V"], "commonMistake": "Dùng ''look forward to hear'' thay vì ''look forward to hearing'' (vì ''to'' ở đây là giới từ).", "examples": [{"en": "We are considering relocating our regional warehouse.", "vi": "Chúng tôi đang cân nhắc di dời kho khu vực."}, {"en": "The board agreed to approve the additional marketing budget.", "vi": "Hội đồng quản trị đã đồng ý phê duyệt ngân sách tiếp thị bổ sung."}], "miniQuiz": {"q": "We look forward to _____ with your engineering team next month.", "opts": ["collaborate", "collaborating", "collaborated", "collaboration"], "ans": 1, "exp": "Cụm ''look forward to'' kết thúc bằng giới từ ''to'' -> theo sau bởi V-ing ''collaborating''."}}', 103, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Từ loại (Word Families): Danh – Động – Tính – Trạng', 'NguPhap', '{"formula": "Det + Adv + Adj + Noun | Verb + Adv", "summary": "Dạng câu hỏi chiếm tỷ trọng cao nhất trong TOEIC Part 5 (khoảng 25-30% đề).", "usage": ["Sau mạo từ (a/an/the) hoặc tính từ sở hữu (our/their) cần Danh từ (hoặc Adj + Noun).", "Trạng từ (-ly) bổ nghĩa cho động từ, tính từ, hoặc cả câu."], "signalWords": ["-tion/-ment (N)", "-ive/-al/-able (Adj)", "-ly (Adv)", "-ize/-ate (V)"], "commonMistake": "Chọn tính từ thay vì trạng từ khi đứng trước một tính từ khác (đúng: highly competitive).", "examples": [{"en": "The team delivered an impressively detailed presentation.", "vi": "Nhóm đã trình bày một bài thuyết trình chi tiết đầy ấn tượng."}, {"en": "Regular maintenance ensures the reliability of all machines.", "vi": "Bảo trì định kỳ đảm bảo độ tin cậy của toàn bộ máy móc."}], "miniQuiz": {"q": "Please review the contract _____ before signing the final copy.", "opts": ["care", "careful", "carefully", "carefulness"], "ans": 2, "exp": "Cần trạng từ bổ nghĩa cho động từ ''review'' -> chọn ''carefully''."}}', 104, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Liên từ đẳng lập & Tương quan (Conjunctions)', 'NguPhap', '{"formula": "both A and B | either A or B | neither A nor B | not only A but also B", "summary": "Kết nối các thành phần song song trong câu hợp đồng và email công việc.", "usage": ["Cấu trúc song song: hai vế A và B phải cùng loại từ hoặc cấu trúc ngữ pháp.", "Với either...or / neither...nor, động từ chia theo chủ ngữ gần nhất (B)."], "signalWords": ["both...and", "either...or", "neither...nor", "not only...but also"], "commonMistake": "Ghép sai cặp như ''either...and'' hoặc ''neither...or''.", "examples": [{"en": "The package includes both free installation and a two-year warranty.", "vi": "Gói dịch vụ bao gồm cả lắp đặt miễn phí và bảo hành hai năm."}, {"en": "Neither the manager nor the assistants were informed of the delay.", "vi": "Cả quản lý lẫn các trợ lý đều không được thông báo về sự chậm trễ."}], "miniQuiz": {"q": "Customers may pay _____ by credit card or via bank transfer.", "opts": ["both", "either", "neither", "not only"], "ans": 1, "exp": "Có ''or'' phía sau -> đi theo cặp tương quan ''either ... or''."}}', 105, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Sự hòa hợp giữa Chủ ngữ và Động từ (Subject-Verb Agreement)', 'NguPhap', '{"formula": "N1 + prep + N2 -> V chia theo N1 | Each/Every + N(số ít) -> V(số ít)", "summary": "Xác định đúng chủ ngữ chính khi câu có cụm giới từ dài xen giữa.", "usage": ["Bỏ qua cụm giới từ (of..., in..., with...) để tìm danh từ làm chủ ngữ chính.", "''A number of + N(số nhiều)'' chia số nhiều, nhưng ''The number of + N(số nhiều)'' chia số ít."], "signalWords": ["each of", "every", "the number of", "a number of", "along with"], "commonMistake": "Chia động từ theo danh từ đứng ngay trước động từ thay vì chủ ngữ chính.", "examples": [{"en": "The list of approved vendors is updated every Friday.", "vi": "Danh sách các nhà cung cấp được duyệt được cập nhật mỗi thứ Sáu."}, {"en": "The number of online orders has doubled this quarter.", "vi": "Số lượng đơn hàng trực tuyến đã tăng gấp đôi trong quý này."}], "miniQuiz": {"q": "Each of the conference rooms _____ equipped with a smart projector.", "opts": ["are", "is", "were", "have"], "ans": 1, "exp": "Chủ ngữ ''Each of + N(số nhiều)'' luôn chia động từ số ít -> ''is''."}}', 106, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'A2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Câu bị động (Passive Voice) trong thông báo & quy trình', 'NguPhap', '{"formula": "S + be + V3/ed (+ by Agent)", "summary": "Nhấn mạnh đối tượng chịu tác động — cấu trúc cực phổ biến trong thông báo nội bộ TOEIC.", "usage": ["Nhận diện bị động: sau chỗ trống thường KHÔNG có tân ngữ trực tiếp (thay vào đó là giới từ/trạng từ).", "Bị động với Modal Verbs: must/should/will + be + V3/ed."], "signalWords": ["by", "be + V3/ed", "is scheduled to", "was approved"], "commonMistake": "Dùng bị động cho nội động từ như happen, occur, arrive, consist.", "examples": [{"en": "All defective units will be replaced free of charge.", "vi": "Mọi sản phẩm lỗi sẽ được thay thế miễn phí."}, {"en": "The merger agreement was signed by both CEOs yesterday.", "vi": "Thỏa thuận sáp nhập đã được ký bởi hai CEO vào hôm qua."}], "miniQuiz": {"q": "The updated employee handbook _____ to all staff tomorrow.", "opts": ["will distribute", "will be distributed", "distributes", "is distributing"], "ans": 1, "exp": "Chủ ngữ ''handbook'' (vật) không tự phân phát và sau chỗ trống là giới từ ''to'' -> bị động ''will be distributed''."}}', 101, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Câu điều kiện loại 1, 2, 3 (Conditionals)', 'NguPhap', '{"formula": "Type 1: If + Present, will + V0 | Type 2: If + V2/were, would + V0 | Type 3: If + had V3, would have V3", "summary": "Diễn tả điều kiện thương mại, giả định kinh doanh và tình huống không có thật trong quá khứ.", "usage": ["Loại 1: điều kiện có thể xảy ra (If you order 50 units, we will offer a 10% discount).", "Loại 2: giả định trái hiện tại (If we had more staff, we would finish earlier).", "Loại 3: giả định trái quá khứ (If they had checked the invoice, they would have noticed the error)."], "signalWords": ["if", "unless", "provided that", "as long as", "in case"], "commonMistake": "Dùng ''will'' ngay trong mệnh đề ''if'' (sai: If it will rain).", "examples": [{"en": "If the shipment arrives before noon, we will dispatch it today.", "vi": "Nếu lô hàng đến trước trưa, chúng tôi sẽ gửi đi ngay hôm nay."}, {"en": "Unless you submit the claim by Friday, it will not be processed.", "vi": "Trừ khi bạn nộp yêu cầu trước thứ Sáu, hồ sơ sẽ không được xử lý."}], "miniQuiz": {"q": "If the client _____ the proposal earlier, we would have started production.", "opts": ["approves", "approved", "had approved", "would approve"], "ans": 2, "exp": "Mệnh đề chính dùng ''would have started'' (Điều kiện loại 3) -> mệnh đề If dùng Quá khứ hoàn thành ''had approved''."}}', 102, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Mệnh đề quan hệ (Relative Clauses: who / which / whose / where)', 'NguPhap', '{"formula": "N(người) + who/whom | N(vật) + which | N + whose + N | N(nơi) + where + S + V", "summary": "Bổ nghĩa chính xác cho danh từ trong câu dài của TOEIC Part 5–7.", "usage": ["''whose + N'' diễn tả sở hữu cho cả người và vật.", "Không dùng ''that'' sau dấu phẩy (mệnh đề quan hệ không xác định) hoặc sau giới từ."], "signalWords": ["who", "whom", "which", "whose", "where", "in which"], "commonMistake": "Dùng ''that'' sau dấu phẩy hoặc nhầm ''which'' với ''where'' (where + mệnh đề đủ S-V-O).", "examples": [{"en": "The candidate whose portfolio impressed the panel was hired immediately.", "vi": "Ứng viên có hồ sơ năng lực gây ấn tượng với hội đồng đã được tuyển ngay lập tức."}, {"en": "The summit, which was originally set for May, has been postponed.", "vi": "Hội nghị thượng đỉnh, vốn dự kiến vào tháng 5, đã bị hoãn."}], "miniQuiz": {"q": "We are looking for a consultant _____ experience covers international tax law.", "opts": ["who", "whom", "whose", "which"], "ans": 2, "exp": "Trước danh từ ''experience'' cần đại từ quan hệ sở hữu ''whose''."}}', 103, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Liên từ vs Giới từ chỉ nhượng bộ & nguyên nhân', 'NguPhap', '{"formula": "Although / Because + S + V | Despite / Because of / Due to + Noun/V-ing", "summary": "Cặp bẫy kinh điển xuất hiện gần như trong MỌI đề thi TOEIC.", "usage": ["Nhượng bộ: Although / Even though / Whereas + Mệnh đề vs Despite / In spite of + Cụm danh từ.", "Nguyên nhân: Because / Since / As + Mệnh đề vs Because of / Due to / Owing to + Cụm danh từ."], "signalWords": ["although vs despite", "because vs due to", "while vs during"], "commonMistake": "Viết ''Despite of'' (thừa ''of'') hoặc dùng ''Despite'' trước cả mệnh đề có chủ ngữ + động từ.", "examples": [{"en": "Despite the heavy rain, the outdoor trade fair drew over 2,000 visitors.", "vi": "Mặc dù mưa lớn, hội chợ thương mại ngoài trời vẫn thu hút hơn 2.000 khách."}, {"en": "The flight was delayed because technical checks took longer than expected.", "vi": "Chuyến bay bị trễ vì công tác kiểm tra kỹ thuật kéo dài hơn dự kiến."}], "miniQuiz": {"q": "_____ the tight deadline, the design team delivered all mockups on time.", "opts": ["Although", "Despite", "Even though", "Because"], "ans": 1, "exp": "Phía sau là cụm danh từ ''the tight deadline'' (không có động từ chia thì) -> chọn giới từ ''Despite''."}}', 104, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Phân từ hiện tại (V-ing) & Phân từ quá khứ (V-ed) làm tính từ', 'NguPhap', '{"formula": "V-ing (gây ra cảm giác / chủ động) | V-ed (cảm thấy / bị động)", "summary": "Phân biệt cặp tính từ phân từ (interested/interesting, attached/attaching, enclosed).", "usage": ["V-ing mô tả bản chất sự vật/sự việc (an encouraging report, a demanding schedule).", "V-ed mô tả cảm xúc con người hoặc trạng thái bị động (satisfied customers, enclosed documents)."], "signalWords": ["attached", "enclosed", "satisfied", "challenging", "revised"], "commonMistake": "Nhầm lẫn giữa ''attaching file'' (sai) và ''attached file'' (tệp được đính kèm - đúng).", "examples": [{"en": "Please find the revised contract attached to this email.", "vi": "Vui lòng xem hợp đồng đã chỉnh sửa được đính kèm trong email này."}, {"en": "The quarterly results were very encouraging for investors.", "vi": "Kết quả quý rất đáng khích lệ đối với các nhà đầu tư."}], "miniQuiz": {"q": "All _____ passengers should proceed immediately to Gate 14.", "opts": ["delay", "delaying", "delayed", "delays"], "ans": 2, "exp": "Hành khách bị trễ chuyến (mang nghĩa bị động) -> dùng quá khứ phân từ ''delayed''."}}', 105, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Thì Quá khứ hoàn thành & Tương lai hoàn thành', 'NguPhap', '{"formula": "Past Perfect: S + had + V3/ed (before + Past) | Future Perfect: S + will have + V3/ed (by + Future)", "summary": "Diễn tả trình tự 2 mốc thời gian trong quá khứ hoặc cột mốc hoàn tất trong tương lai.", "usage": ["Quá khứ hoàn thành: hành động xảy ra TRƯỚC một hành động quá khứ khác.", "Tương lai hoàn thành: hành động sẽ hoàn tất TRƯỚC một mốc tương lai (''by next Friday'', ''by the end of Q4'')."], "signalWords": ["by the time", "prior to", "by next year", "already...before"], "commonMistake": "Dùng Hiện tại hoàn thành thay vì Tương lai hoàn thành khi có mốc tương lai ''by next month''.", "examples": [{"en": "By the time the auditor arrived, the team had compiled all ledgers.", "vi": "Vào lúc kiểm toán viên đến, nhóm đã tổng hợp xong toàn bộ sổ cái."}, {"en": "By December, we will have trained 500 regional technicians.", "vi": "Tính đến tháng 12, chúng tôi sẽ đã đào tạo xong 500 kỹ thuật viên khu vực."}], "miniQuiz": {"q": "By the end of this year, the factory _____ over one million units.", "opts": ["produces", "produced", "will have produced", "has produced"], "ans": 2, "exp": "Có mốc hoàn tất tương lai ''By the end of this year'' -> dùng Tương lai hoàn thành ''will have produced''."}}', 106, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B1' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Đảo ngữ Câu điều kiện (Should / Were / Had)', 'NguPhap', '{"formula": "Should + S + V0 | Were + S + (to V) | Had + S + V3/ed", "summary": "Bỏ ''If'' và đảo trợ động từ lên đầu câu — văn phong trang trọng chuẩn TOEIC 800+.", "usage": ["Should you have any questions, please contact us (= If you should have...).", "Had we known about the shortage, we would have ordered earlier (= If we had known...)."], "signalWords": ["Should you...", "Were we to...", "Had the team..."], "commonMistake": "Dùng ''If'' cùng lúc với đảo ngữ (sai: If should you need...).", "examples": [{"en": "Should you require further assistance, please dial extension 204.", "vi": "Nếu quý khách cần hỗ trợ thêm, vui lòng bấm số máy lẻ 204."}, {"en": "Had the shipment left on schedule, it would have cleared customs yesterday.", "vi": "Giá như lô hàng rời cảng đúng lịch, nó đã thông quan hôm qua rồi."}], "miniQuiz": {"q": "_____ you wish to cancel your subscription, please notify us 14 days in advance.", "opts": ["Should", "Had", "Were", "Unless"], "ans": 0, "exp": "Sau chủ ngữ là động từ nguyên mẫu ''wish'' (điều kiện loại 1 đảo ngữ) -> dùng ''Should''."}}', 101, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Thức giả định (Subjunctive Mood) trong đề xuất & yêu cầu', 'NguPhap', '{"formula": "suggest / recommend / insist / require / essential + that + S + (should) + V0", "summary": "Động từ sau ''that'' luôn ở dạng nguyên mẫu không chia (kể cả với he/she/it hay bị động ''be + V3'').", "usage": ["Động từ: recommend, suggest, propose, request, demand, insist, stipulate.", "Tính từ: essential, imperative, mandatory, advisable, crucial + that + S + V0."], "signalWords": ["recommend that", "essential that", "insist that", "be + V3"], "commonMistake": "Chia ''-s'' hoặc ''is'' sau ''that'' trong câu giả định (sai: recommend that he submits -> đúng: submit).", "examples": [{"en": "The safety committee recommended that every lab technician wear goggles.", "vi": "Ủy ban an toàn khuyến nghị mọi kỹ thuật viên phòng thí nghiệm phải đeo kính bảo hộ."}, {"en": "It is imperative that the final report be submitted before 5:00 PM.", "vi": "Điều bắt buộc là báo cáo cuối cùng phải được nộp trước 5 giờ chiều."}], "miniQuiz": {"q": "The legal department requested that the clause _____ revised immediately.", "opts": ["is", "was", "be", "being"], "ans": 2, "exp": "Cấu trúc thức giả định ''requested that + S + (should) be + V3'' -> chọn ''be''."}}', 102, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Rút gọn Mệnh đề quan hệ & Mệnh đề phân từ', 'NguPhap', '{"formula": "Chủ động: V-ing | Bị động: V3/ed | Mục đích/Số thứ tự: to-V", "summary": "Rút gọn câu dài trong báo cáo tài chính và hợp đồng để đọc hiểu nhanh ở TOEIC Part 6–7.", "usage": ["Rút gọn mệnh đề quan hệ: The staff (who are) working overtime -> working overtime.", "Rút gọn mệnh đề trạng ngữ cùng chủ ngữ: Having reviewed the data, the CFO approved the deal."], "signalWords": ["V-ing...", "V3/ed...", "Having + V3...", "the first to V"], "commonMistake": "Tạo phân từ lơ lửng (dangling participle) khi 2 vế không cùng chủ ngữ.", "examples": [{"en": "Applications received after June 30 will not be considered.", "vi": "Các hồ sơ nhận được sau ngày 30 tháng 6 sẽ không được xem xét."}, {"en": "Having secured Series B funding, the startup opened two new offices.", "vi": "Sau khi huy động thành công vòng Series B, công ty khởi nghiệp đã mở thêm hai văn phòng."}], "miniQuiz": {"q": "Any expenses _____ during the business trip will be reimbursed.", "opts": ["incur", "incurring", "incurred", "incurs"], "ans": 2, "exp": "Rút gọn mệnh đề quan hệ bị động ''which are incurred'' -> chọn ''incurred''."}}', 103, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Đảo ngữ với Trạng từ phủ định (Not only / Rarely / Seldom)', 'NguPhap', '{"formula": "Negative Adv + Auxiliary + S + V", "summary": "Nhấn mạnh ý trong bài diễn văn, thông cáo báo chí và báo cáo phân tích cấp B2.", "usage": ["Not only did the product boost revenue, but it also cut support costs.", "Rarely / Seldom / Never / Little / Only after + Trợ động từ + S + V."], "signalWords": ["Not only", "Rarely", "Seldom", "Never", "Under no circumstances"], "commonMistake": "Quên đảo trợ động từ (do/does/did/have) lên trước chủ ngữ sau ''Not only''.", "examples": [{"en": "Not only did the campaign exceed its target, but it also won an industry award.", "vi": "Chiến dịch không chỉ vượt mục tiêu mà còn giành giải thưởng ngành."}, {"en": "Under no circumstances should confidential client data be shared externally.", "vi": "Trong mọi trường hợp tuyệt đối không được chia sẻ dữ liệu khách hàng mật ra bên ngoài."}], "miniQuiz": {"q": "Rarely _____ such strong demand for eco-friendly packaging.", "opts": ["we have seen", "have we seen", "we saw", "did we saw"], "ans": 1, "exp": "Trạng từ phủ định ''Rarely'' đứng đầu câu -> đảo trợ động từ ''have'' lên trước chủ ngữ ''we''."}}', 104, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Trạng từ liên kết (However / Therefore / Nevertheless / Moreover)', 'NguPhap', '{"formula": "Clause 1; however, Clause 2. | Clause 1. Therefore, Clause 2.", "summary": "Phân biệt trạng từ liên kết (đi với dấu chấm/chấm phẩy) với liên từ phụ thuộc (nối 2 mệnh đề trong 1 câu).", "usage": ["Tương phản: however, nevertheless, nonetheless, conversely.", "Hệ quả: therefore, consequently, accordingly, thus.", "Bổ sung: furthermore, moreover, in addition."], "signalWords": ["; however,", ". Therefore,", ". Nevertheless,", ". Furthermore,"], "commonMistake": "Dùng dấu phẩy đơn nối 2 mệnh đề với ''however'' (comma splice) thay vì dấu chấm phẩy hoặc dấu chấm.", "examples": [{"en": "Raw material costs rose sharply; nevertheless, retail prices remained unchanged.", "vi": "Chi phí nguyên liệu tăng mạnh; tuy nhiên, giá bán lẻ vẫn giữ nguyên."}, {"en": "Demand surged in Q3. Consequently, we expanded night-shift production.", "vi": "Nhu cầu tăng vọt trong quý 3. Do đó, chúng tôi đã mở rộng sản xuất ca đêm."}], "miniQuiz": {"q": "The prototype passed all stress tests; _____, mass production will begin in July.", "opts": ["although", "therefore", "despite", "unless"], "ans": 1, "exp": "Đứng sau dấu chấm phẩy và trước dấu phẩy chỉ kết quả -> dùng trạng từ liên kết ''therefore''."}}', 105, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';
INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, 'Mệnh đề danh ngữ (Noun Clauses: that / whether / what / whoever)', 'NguPhap', '{"formula": "What + V / Whether + S + V + (or not) / Whoever + V -> đóng vai trò Chủ ngữ hoặc Tân ngữ", "summary": "Phân biệt chính xác ''what'' (= the thing that), ''that'' (mệnh đề đủ), và ''whether'' (liệu có... hay không).", "usage": ["Dùng ''whether'' (không dùng ''if'') khi đứng đầu câu làm chủ ngữ, sau giới từ, hoặc đi ngay với ''or not''.", "Dùng ''what'' khi mệnh đề thiếu chủ ngữ hoặc tân ngữ; dùng ''that'' khi mệnh đề đã đầy đủ thành phần."], "signalWords": ["whether ... or not", "what matters is", "whoever", "that + S + V + O"], "commonMistake": "Dùng ''that'' thay vì ''what'' khi phía sau thiếu tân ngữ (sai: I heard that he said -> đúng: what he said).", "examples": [{"en": "Whether the merger proceeds depends on regulatory approval.", "vi": "Liệu thương vụ sáp nhập có tiếp tục hay không phụ thuộc vào sự phê duyệt của cơ quan quản lý."}, {"en": "Please forward the invoice to whoever handles vendor payments.", "vi": "Vui lòng chuyển hóa đơn cho bất kỳ ai phụ trách thanh toán nhà cung cấp."}], "miniQuiz": {"q": "The committee has not yet decided _____ to renew the lease for another five years.", "opts": ["that", "what", "whether", "which"], "ans": 2, "exp": "Chỉ sự phân vân lựa chọn trước ''to-V'' -> chỉ dùng ''whether'' (không dùng if/that trước to-V)."}}', 106, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = 'B2' LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';

-- 2. Insert 4 CEFR TOEIC Assessments + 48 MCQs + 192 Options (idempotent)
DO $$
DECLARE
    v_qtv INT;
    v_bkt INT;
    v_ch  INT;
BEGIN
    SELECT MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG LIMIT 1;
    -- Level A1 Exam
    SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE TieuDe = 'Đề TOEIC Part 5 — Nền tảng Ngữ pháp A1 (12 câu)' LIMIT 1;
    IF v_bkt IS NULL THEN
        INSERT INTO BAI_KIEM_TRA (MaNN, MaQTV, TieuDe, CapDo, LoaiKiemTra, ThoiGianPhut, TrangThai) VALUES ('en', v_qtv, 'Đề TOEIC Part 5 — Nền tảng Ngữ pháp A1 (12 câu)', 'A1', 'DayDu', 10, 'DaXuatBan') RETURNING MaBKT INTO v_bkt;
    END IF;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The reception desk _____ at 8:00 AM from Monday to Friday.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'The reception desk _____ at 8:00 AM from Monday to Friday.', 'Chủ ngữ số ít ''The reception desk'' + lịch cố định -> Hiện tại đơn ''opens''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'open', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'opens', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'opening', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'opened', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 1) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Ms. Lan is _____ an email to the client right now.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'Ms. Lan is _____ an email to the client right now.', 'Có ''right now'' và ''is'' -> Hiện tại tiếp diễn ''writing''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'write', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'writes', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'writing', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'written', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 2) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'We need to buy new office _____ for the conference room.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'We need to buy new office _____ for the conference room.', '''furniture'' là danh từ không đếm được -> không thêm -s hoặc a/many.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'furniture', TRUE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'furnitures', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'a furniture', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'many furniture', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 3) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Please bring _____ employee badge to the security gate.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'Please bring _____ employee badge to the security gate.', 'Trước danh từ ''employee badge'' cần tính từ sở hữu ''your''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'you', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'your', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'yours', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'yourself', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 4) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The training workshop starts _____ 2:30 PM in Room 402.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'The training workshop starts _____ 2:30 PM in Room 402.', 'Trước giờ cụ thể luôn dùng giới từ ''at''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'in', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'on', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'at', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'by', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 5) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'All visitors must _____ at the front desk upon arrival.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'All visitors must _____ at the front desk upon arrival.', 'Sau động từ khuyết thiếu ''must'' dùng động từ nguyên mẫu ''register''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'register', TRUE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'registers', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'registering', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'to register', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 6) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Our new warehouse is located _____ the industrial park.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'Our new warehouse is located _____ the industrial park.', 'Bên trong một khu vực rộng (industrial park) -> dùng ''in''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'on', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'at', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'in', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'to', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 7) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'There _____ twelve computers in the training lab.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'There _____ twelve computers in the training lab.', 'Danh từ số nhiều ''twelve computers'' -> dùng ''are''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'is', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'are', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'was', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'be', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 8) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Mr. Park _____ to Singapore for a conference last week.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'Mr. Park _____ to Singapore for a conference last week.', 'Mốc quá khứ ''last week'' -> Quá khứ đơn ''flew''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'fly', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'flies', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'flew', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'flying', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 9) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Could you give _____ a copy of the quarterly report?' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'Could you give _____ a copy of the quarterly report?', 'Sau động từ ''give'' cần đại từ tân ngữ ''me''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'I', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'my', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'me', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'mine', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 10) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The store is closed _____ Sundays.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'The store is closed _____ Sundays.', 'Trước thứ trong tuần luôn dùng ''on''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'in', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'at', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'on', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'for', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 11) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'She _____ her own business five years ago.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A1', 'She _____ her own business five years ago.', 'Có ''five years ago'' -> chia Quá khứ đơn ''started''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'start', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'starts', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'started', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'starting', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 12) ON CONFLICT DO NOTHING;
    -- Level A2 Exam
    SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE TieuDe = 'Đề TOEIC Part 5 — Thì & Từ loại công sở A2 (12 câu)' LIMIT 1;
    IF v_bkt IS NULL THEN
        INSERT INTO BAI_KIEM_TRA (MaNN, MaQTV, TieuDe, CapDo, LoaiKiemTra, ThoiGianPhut, TrangThai) VALUES ('en', v_qtv, 'Đề TOEIC Part 5 — Thì & Từ loại công sở A2 (12 câu)', 'A2', 'DayDu', 10, 'DaXuatBan') RETURNING MaBKT INTO v_bkt;
    END IF;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Our company _____ over 200 engineers since it opened in 2020.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'Our company _____ over 200 engineers since it opened in 2020.', 'Có ''since 2020'' -> dùng Hiện tại hoàn thành ''has hired''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'hired', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'hires', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'has hired', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'is hiring', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 1) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The new laptop model is much _____ than the previous version.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'The new laptop model is much _____ than the previous version.', 'Tính từ ngắn 1 âm tiết + ''than'' -> so sánh hơn ''lighter''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'light', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'lighter', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'lightest', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'more light', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 2) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'We are considering _____ our customer support hours.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'We are considering _____ our customer support hours.', 'Động từ ''consider'' luôn đi với V-ing -> ''extending''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'extend', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'to extend', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'extending', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'extended', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 3) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The marketing team prepared a very _____ presentation.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'The marketing team prepared a very _____ presentation.', 'Trước danh từ ''presentation'' cần tính từ ''impressive''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'impress', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'impression', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'impressive', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'impressively', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 4) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Customers can choose _____ express delivery or standard shipping.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'Customers can choose _____ express delivery or standard shipping.', 'Cặp liên từ tương quan ''either ... or''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'both', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'either', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'neither', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'not only', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 5) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The number of international clients _____ increased this year.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'The number of international clients _____ increased this year.', 'Cụm ''The number of + N số nhiều'' luôn chia động từ số ít ''has''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'have', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'has', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'are', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'were', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 6) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Please check the invoice _____ before approving the payment.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'Please check the invoice _____ before approving the payment.', 'Bổ nghĩa cho động từ ''check'' cần trạng từ ''carefully''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'care', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'careful', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'carefully', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'carefulness', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 7) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The director decided _____ the product launch until October.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'The director decided _____ the product launch until October.', 'Động từ ''decide'' đi với ''to-V'' -> ''to postpone''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'postpone', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'to postpone', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'postponing', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'postponed', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 8) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'This hotel offers the _____ conference facilities in the city.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'This hotel offers the _____ conference facilities in the city.', 'Có ''the'' và phạm vi ''in the city'' -> so sánh nhất ''best''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'good', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'better', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'best', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'most good', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 9) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'We look forward to _____ your feedback on the draft.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'We look forward to _____ your feedback on the draft.', 'Sau ''look forward to'' dùng V-ing -> ''receiving''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'receive', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'receiving', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'received', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'reception', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 10) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Each of the applicants _____ required to take a short test.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'Each of the applicants _____ required to take a short test.', 'Chủ ngữ ''Each of + N số nhiều'' chia động từ số ít ''is''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'are', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'is', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'were', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'have', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 11) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Neither the CEO nor the vice presidents _____ attending the dinner.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'A2', 'Neither the CEO nor the vice presidents _____ attending the dinner.', 'Với ''neither...nor'', động từ chia theo chủ ngữ gần nhất ''vice presidents'' (số nhiều) -> ''are''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'is', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'are', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'was', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'has been', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 12) ON CONFLICT DO NOTHING;
    -- Level B1 Exam
    SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE TieuDe = 'Đề TOEIC Part 5–6 — Bị động, Điều kiện & Mệnh đề B1 (12 câu)' LIMIT 1;
    IF v_bkt IS NULL THEN
        INSERT INTO BAI_KIEM_TRA (MaNN, MaQTV, TieuDe, CapDo, LoaiKiemTra, ThoiGianPhut, TrangThai) VALUES ('en', v_qtv, 'Đề TOEIC Part 5–6 — Bị động, Điều kiện & Mệnh đề B1 (12 câu)', 'B1', 'DayDu', 12, 'DaXuatBan') RETURNING MaBKT INTO v_bkt;
    END IF;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'All travel expenses will _____ within ten working days.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', 'All travel expenses will _____ within ten working days.', 'Chủ ngữ ''expenses'' (vật) -> câu bị động ''will be reimbursed''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'reimburse', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'be reimbursed', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'reimbursing', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'have reimbursed', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 1) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'If the shipment _____ on time, we will notify the warehouse.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', 'If the shipment _____ on time, we will notify the warehouse.', 'Điều kiện loại 1: mệnh đề If chia Hiện tại đơn ''arrives''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'arrive', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'arrives', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'arrived', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'will arrive', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 2) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The engineer _____ designed this sensor won a national award.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', 'The engineer _____ designed this sensor won a national award.', 'Đại từ quan hệ làm chủ ngữ chỉ người -> ''who''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'which', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'whom', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'who', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'whose', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 3) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = '_____ the budget cuts, the R&D lab completed the prototype.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', '_____ the budget cuts, the R&D lab completed the prototype.', 'Theo sau là cụm danh từ ''the budget cuts'' -> dùng giới từ ''Despite''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Although', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Even though', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Despite', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Because', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 4) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Please review the _____ schedule before booking your flight.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', 'Please review the _____ schedule before booking your flight.', 'Lịch trình được đính kèm (bị động) -> dùng quá khứ phân từ ''attached''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'attach', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'attaching', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'attached', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'attachment', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 5) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'By the time the CEO arrived, the board _____ the resolution.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', 'By the time the CEO arrived, the board _____ the resolution.', 'Xảy ra trước một hành động quá khứ khác -> Quá khứ hoàn thành ''had signed''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'signed', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'has signed', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'had signed', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'will sign', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 6) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The conference was postponed _____ severe weather conditions.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', 'The conference was postponed _____ severe weather conditions.', 'Trước cụm danh từ ''severe weather conditions'' -> dùng ''due to''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'because', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'since', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'due to', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'although', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 7) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'We are hiring a specialist _____ background includes cloud security.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', 'We are hiring a specialist _____ background includes cloud security.', 'Chỉ sở hữu trước danh từ ''background'' -> ''whose''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'who', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'whom', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'whose', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'which', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 8) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'By next quarter, the company _____ three new retail stores.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', 'By next quarter, the company _____ three new retail stores.', 'Có mốc hoàn tất tương lai ''By next quarter'' -> Tương lai hoàn thành ''will have opened''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'opens', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'opened', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'will have opened', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'is opening', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 9) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'If we had checked the figures earlier, we _____ the error.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', 'If we had checked the figures earlier, we _____ the error.', 'Điều kiện loại 3 -> mệnh đề chính dùng ''would have caught''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'would catch', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'would have caught', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'caught', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'will catch', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 10) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Customers were very _____ with the speed of the repair service.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', 'Customers were very _____ with the speed of the repair service.', 'Diễn tả cảm xúc của khách hàng (người) -> tính từ đuôi -ed ''satisfied''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'satisfy', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'satisfying', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'satisfied', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'satisfaction', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 11) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The proposal, _____ was drafted in March, needs minor edits.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B1', 'The proposal, _____ was drafted in March, needs minor edits.', 'Mệnh đề quan hệ không xác định (sau dấu phẩy) chỉ vật -> bắt buộc dùng ''which''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'that', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'which', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'what', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'who', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 12) ON CONFLICT DO NOTHING;
    -- Level B2 Exam
    SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE TieuDe = 'Đề TOEIC Part 5–6 — Đảo ngữ, Giả định & Liên từ B2 (12 câu)' LIMIT 1;
    IF v_bkt IS NULL THEN
        INSERT INTO BAI_KIEM_TRA (MaNN, MaQTV, TieuDe, CapDo, LoaiKiemTra, ThoiGianPhut, TrangThai) VALUES ('en', v_qtv, 'Đề TOEIC Part 5–6 — Đảo ngữ, Giả định & Liên từ B2 (12 câu)', 'B2', 'DayDu', 15, 'DaXuatBan') RETURNING MaBKT INTO v_bkt;
    END IF;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = '_____ you need any clarification regarding the contract, please email us.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', '_____ you need any clarification regarding the contract, please email us.', 'Đảo ngữ điều kiện loại 1 với động từ nguyên mẫu ''need'' -> ''Should''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Should', TRUE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Had', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Were', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Unless', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 1) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The auditor insisted that the financial statement _____ revised today.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', 'The auditor insisted that the financial statement _____ revised today.', 'Thức giả định ''insisted that + S + (should) be + V3'' -> ''be''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'is', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'was', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'be', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'being', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 2) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Orders _____ before 3:00 PM qualify for same-day dispatch.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', 'Orders _____ before 3:00 PM qualify for same-day dispatch.', 'Rút gọn mệnh đề quan hệ bị động ''which are placed'' -> ''placed''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'place', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'placing', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'placed', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'to place', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 3) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Not only _____ the deadline, but the team also stayed under budget.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', 'Not only _____ the deadline, but the team also stayed under budget.', 'Đảo ngữ sau ''Not only'' ở quá khứ -> ''did they meet''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'they met', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'did they meet', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'met they', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'have they meet', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 4) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Shipping costs rose sharply; _____, our profit margin remained stable.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', 'Shipping costs rose sharply; _____, our profit margin remained stable.', 'Trạng từ liên kết đứng sau dấu chấm phẩy chỉ sự tương phản -> ''nevertheless''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'although', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'despite', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'nevertheless', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'because', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 5) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The board has not decided _____ to acquire the regional distributor.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', 'The board has not decided _____ to acquire the regional distributor.', 'Trước ''to-V'' chỉ sự phân vân -> dùng ''whether''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'if', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'that', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'whether', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'what', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 6) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = '_____ the firm invested in automation earlier, costs would be lower now.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', '_____ the firm invested in automation earlier, costs would be lower now.', 'Đảo ngữ điều kiện hỗn hợp (loại 3 + loại 2): ''Had + S + V3''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Should', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Had', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Were', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Did', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 7) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'It is essential that every applicant _____ two letters of reference.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', 'It is essential that every applicant _____ two letters of reference.', 'Thức giả định ''It is essential that + S + V0'' -> ''submit''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'submits', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'submit', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'submitted', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'submitting', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 8) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = '_____ the market survey, the directors approved the new product line.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', '_____ the market survey, the directors approved the new product line.', 'Rút gọn mệnh đề phân từ hoàn thành chủ động (xảy ra trước hành động chính) -> ''Having reviewed''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Having reviewed', TRUE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Reviewed', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'Reviewing of', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'To review', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 9) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Seldom _____ such a rapid turnaround in quarterly earnings.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', 'Seldom _____ such a rapid turnaround in quarterly earnings.', 'Đảo ngữ với trạng từ phủ định ''Seldom'' -> ''have analysts witnessed''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'analysts witness', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'have analysts witnessed', TRUE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'analysts have witnessed', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'did analysts witnessed', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 10) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Please forward any billing inquiries to _____ manages corporate accounts.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', 'Please forward any billing inquiries to _____ manages corporate accounts.', 'Mệnh đề danh ngữ sau giới từ ''to'' đóng vai trò chủ ngữ của ''manages'' -> ''whoever''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'who', FALSE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'whom', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'whoever', TRUE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'whichever', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 11) ON CONFLICT DO NOTHING;
    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The merger was approved; _____, both companies will unify their IT systems.' LIMIT 1;
    IF v_ch IS NULL THEN
        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) VALUES ('en', v_qtv, 'B2', 'The merger was approved; _____, both companies will unify their IT systems.', 'Trạng từ liên kết chỉ hệ quả đứng sau dấu chấm phẩy -> ''consequently''.') RETURNING MaCH INTO v_ch;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'consequently', TRUE, 1) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'even though', FALSE, 2) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'whereas', FALSE, 3) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES (v_ch, 'in spite of', FALSE, 4) ON CONFLICT (MaCH, ThuTu) DO NOTHING;
    END IF;
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 12) ON CONFLICT DO NOTHING;
END $$;

COMMIT;