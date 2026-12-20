-- ============================================================================
-- LinguaGo Seed 002: Bộ Từ vựng TOEIC & CEFR A1-B2 + Ngân hàng Câu hỏi TOEIC
-- Sinh tự động bởi database/scripts/build_toeic_seed.py
-- ============================================================================
BEGIN;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A1 · Events', 'A1', 'Events', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'TOEIC A1 · Events' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('event', '/ɪˈvent/', 'Sự kiện', 'What is the event in the Sports programme today? — Sự kiện trong chương trình thể thao hôm nay là gì?'),
  ('plan', '/plæn/', 'Kế hoạch, dự án', 'Do you have any plans for the summer? — Bạn có kế hoạch nào cho mùa hè không?'),
  ('site', '/saɪt/', 'Địa điểm', 'This is one of the historic and cultural sites of Vietnam. — Đây là một trong những địa điểm văn hóa và lịch sử của Việt Nam.'),
  ('stage', '/steɪdʒ/', 'Trình diễn, dàn cảnh; sắp xếp, tổ chức', 'A historic house can be the perfect site to stage a small reception. — Một ngôi nhà lịch sử có thể là một nơi lý tưởng để tổ chức một cuộc chiêu đãi nhỏ.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A1 · Hospitals', 'A1', 'Hospitals', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'TOEIC A1 · Hospitals' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('hospital', '/ˈhɒspɪt(ə)l/', 'Bệnh viện', 'This hospital is very large. — Bệnh viện này là rất lớn.'),
  ('result', '/ri''zʌlt/', 'Kết quả, đáp số', 'The scientific results prove that the new procedure is not significantly safer than the traditional one. — Các kết quả khoa học đã chứng minh rằng thủ tục mới không an toàn hơn đáng kể so với thủ tục truyền thống.'),
  ('usually', '/''ju:ʒuəli/', 'Thường thường, thường xuyên', 'I''m usually home by 6 o''clock. — Tôi thường về nhà lúc 6 giờ.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A1 · Shopping', 'A1', 'Shopping', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'TOEIC A1 · Shopping' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('shopping', '/ˈʃɒpɪŋ/', 'Mua sắm', 'Let''s go shopping. — Nào cùng nhau đi mua sắm.'),
  ('bear', '/beə/', 'Chịu đựng, cam chịu', 'Moya doesn''t like crowds so she cannot bear shopping during the holiday rush. — Moya không thích đám đông vì thế cô không chịu đi mua sắm trong kỳ đổ xô đi sắm dịp lễ.'),
  ('item', '/''aitem/', 'Khoản, món, mục, mặt hàng', 'Do you think I can get all these items into one bag? — Cô có nghĩ rằng tôi có thể để tất cả món đồ này vào một cái túi không?')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A1 · Theater', 'A1', 'Theater', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'TOEIC A1 · Theater' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('action', '/ˈækʃn/', 'Hành động, hoạt động', 'I like action films. — Tôi thích phim hành động.'),
  ('dialogue', '/''daiəlɔg/', 'Cuộc đối thoại', 'The actors performed the dialogue without using scripts. — Các diễn viên trình diễn cuộc đối thoại mà không dùng kịch bản.'),
  ('review', '/rɪˈvjuː/', 'Bài đánh giá, lời đánh giá', 'The film received generally positive reviews. — Bộ phim nhìn chung đã nhận được nhiều lời đánh giá tích cực.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A1 · Từ vựng mở rộng', 'A1', 'Tổng hợp TOEIC', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'TOEIC A1 · Từ vựng mở rộng' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('health', '/hɛlθ/', 'Sức khỏe', 'Exhaust fumes are bad for your health. — Khí thải có hại cho sức khỏe của bạn.'),
  ('everyday', '/''evridei/', 'Hàng ngày, thường ngày, thông thường', 'This everyday routine of having to check inventory is boring. — Công việc thường ngày phải kiểm tra hàng tồn kho thì thật chán.'),
  ('file', '/fail/', 'Sắp xếp, sắp đặt', 'to file a claim / complaint / petition / lawsuit (How to File a Lawsuit) — nộp đơn yêu cầu / khiếu nại / kiến nghị / kiện (Cách Nộp một vụ kiện)'),
  ('collection', '/kəˈlekʃn/', 'Sự sưu tầm, bộ sưu tập', 'He won the fashion award for the best collection. — Ông ấy đã giành giải thưởng thời trang cho bộ sưu tập tốt nhất.'),
  ('busy', '/ˈbɪzi/', 'Bận rộn', 'I’m very busy now. — Hiện tôi rất bận.'),
  ('forget', '/fərˈɡet/', 'Quên', 'The waiter forgets bringing the rolls, annoying the customer. — Anh nhân viên phục vụ quên mang các ổ bánh mì, gây bực mình cho người khách.'),
  ('code', '/koud/', 'Quy tắc, luật lệ', 'Even the most traditional companies are changing their dress code to something less formal. — Thậm chí hầu hết các công ty theo lối cổ cũng đang thay đổi quy tắc ăn mặc của họ sao cho bớt trịnh trọng đi.'),
  ('practice', '/''præktis/', 'Thực hành, rèn luyện', 'Bill practiced answering the telephone until he was satisfied. — Bill thực tập trả lời điện thoại cho đến khi anh ta cảm thấy hài lòng.'),
  ('movie', '/''mu:vi/', 'Phim, điện ảnh', 'I like watching movies very much. — Tôi thích xem phim rất nhiều.'),
  ('hold', '/hould/', 'Chứa, đựng, tổ chức', 'This meeting room holds at least 80 people comfortably. — Phòng họp này chứa được thoải mái ít nhất 80 người.'),
  ('cover', '/''kʌvə/', 'Che, phủ, trùm, bọc; bao gồm', 'The passport is covered with leather. — Quyển hộ chiếu được bọc bằng da.'),
  ('solve', '/sɔlv/', 'Giải quyết, tìm giải pháp', 'You can''t solve anything by just running away. — Cậu không thể giải quyết vấn đề bằng cách bỏ chạy được.'),
  ('habit', '/ˈhæbɪt/', 'Thói quen', 'Negative thinking can become a habit. — Suy nghĩ tiêu cực có thể trở thành một thói quen.'),
  ('goal', '/goul/', 'Mục đích, mục tiêu', 'Employees are expected to analyze and evaluate their annual goals. — Các nhân viên được yêu cầu phân tích và đánh giá các mục tiêu hàng năm của họ.'),
  ('matter', '/''mætə/', 'Chủ đề, vấn đề, việc, chuyện', 'What''s the matter with you? — Có chuyện gì với bạn vậy?'),
  ('choose', '/tʃuːz/', 'Chọn, chọn lựa', 'It took her a long time to choose a hat. — Cô ấy phải mất một thời gian dài để chọn một cái mũ.'),
  ('list', '/list/', 'Danh sách', 'I have to buy the food on the list. — Tôi phải mua thực phẩm trong danh sách.'),
  ('remember', '/ri''membə/', 'Nhớ, ghi nhớ', 'Please remember to turn off the light before you go home. — Hãy nhớ tắt đèn trước khi bạn về nhà.'),
  ('ship', '/ʃip/', 'Vận chuyển', 'Eva shipped the package carefully, since she knew the contents were made of glass. — Eva đã chuyển hàng một cách cẩn thận, bởi vì cô biết bên trong được làm bằng thủy tinh.'),
  ('match', '/mætʃ/', 'Người ngang tài ngang sức', 'It is difficult to make a decision when both candidates seem to be a perfect match. — Thật là khó đưa ra quyết định khi mà cả 2 ứng viên dường như ngang sức ngang tài.'),
  ('board', '/bɔ:d/', 'Lên tàu / máy bay / xe lửa', 'Passengers are waiting to board. — Các hành khách đang chờ để lên máy bay.'),
  ('order', '/''ɔ:də/', 'Đơn đặt hàng', 'The customer placed an order for ten new chairs. — Người khách hàng đưa đơn đặt hàng 10 cái ghế mới.'),
  ('music', '/ˈmjuːzɪk/', 'Âm nhạc', 'The poem has been set to music. — Bài thơ đã được phổ nhạc.'),
  ('reason', '/''ri:zn/', 'Lý do', 'Give me one good reason why I should help you. — Cho tôi một lí do tại sao tôi nên giúp bạn.'),
  ('train', '/treɪn/', 'Tàu hỏa', 'We love travelling by train. — Chúng tôi thích đi du lịch bằng tàu hỏa.'),
  ('skill', '/skil/', 'Kỹ năng, kỹ xảo', 'The software developer has excellent technical skills and would be an asset to our software programming team. — Người phát triển phần mềm có những kỹ năng chuyên môn xuất săc và là một vốn quý đối với đội ngũ lập trình phần mềm của chúng tôi.'),
  ('store', '/stɔ:/', 'Lưu giữ, tích trữ', 'You can store more data on a zip drive. — Anh có thể lưu trữ dữ liệu nhiều hơn trên ổ đĩa nén.'),
  ('hotel', '/həʊˈtel/', 'Khách sạn', 'I live near Horison hotel. — Tôi sống gần khách sạn Horison.'),
  ('borrow', '/''bɔrou/', 'Mượn, vay', 'Can I borrow your mobile phone for a while? I have lost mine on the train. — Bạn có thể cho tôi mượn điện thoại một chút được không? Tôi vừa đánh mất điện thoại trên tàu.'),
  ('party', '/''pɑ:ti/', 'Đảng, phái, nhóm', 'The parties agreed to settlement in their contract dispute. — Các bên đã nhất trí đi đến một thỏa thuận trong hợp đồng gây tranh cãi của họ.'),
  ('arrive', '/ə''raiv/', 'Đến', 'What time do you arrive at the airport? — Khi nào bạn đến sân bay?'),
  ('suggestion', '/səˈdʒestʃən/', 'Lời đề nghị, sự gợi ý', 'Thank you so much for your suggestion. — Cảm ơn bạn rất nhiều về đề nghị của bạn.'),
  ('run', '/rʌn/', 'Chạy, vận hành', 'As long as the computer is running, you can keep adding new data. — Trong khi máy tính đang chạy, bạn có thể thực hiện việc bổ sung thêm dữ liệu mới.'),
  ('address', '/ə''dres/', 'Nhằm vào, trình bày', 'Marco''s business plan addresses the needs of small business owners. — Kế hoạch kinh doanh của Marco nhằm vào nhu cầu của những chủ doanh nghiệp nhỏ.'),
  ('strong', '/strɔɳ/', 'Khỏe, mạnh, tốt, bền, kiên cố; đanh thép, kiên quyết; sôi nổi, nhiệt tình...', 'That boy is very strong. — Cậu bé đó là rất mạnh mẽ.'),
  ('medicine', '/ˈmedɪsn/', 'Thuốc', 'Did you take your medicine? — Bạn đã uống thuốc chưa?')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 1 · Mô tả tranh (A1)', 'A1', 'TOEIC Part 1 · Mô tả tranh', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'TOEIC Part 1 · Mô tả tranh (A1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Sign', '/sʌɪn/', '(n) Ký hiệu (v) Ký tên', 'Flowers are often given as a sign of — affection — Hoa thường được tặng như là một dấu hiệu — của lòng yêu mến'),
  ('Light', '/lait/', '(n) Ánh sáng (v) Thắp sáng', 'The light of the sun — Ánh sáng mặt trời — She lights the room with a candle — Cô ấy thắp sáng phòng bằng một cây nến'),
  ('Row', '/rəʊ/', 'Hàng', 'The chairs were set in a row — Những cái ghế dài được xếp thành hàng'),
  ('Shelf', '/ʃɛlf/', 'Kệ, giá', 'A shelf along one wall provides extra space — for smaller plants — Cái kệ treo dọc tường tạo thêm không gian — cho các cây cảnh nhỏ'),
  ('Carry', '/ˈkæri/', 'Mang, vác, chở, khuân', 'She''s carrying a H&M''s bag — Cô ấy đang mang một cái túi của H&M'),
  ('Post', '/poʊst/', 'Thư, bưu kiện', 'She''s sending me a letter by post — Cô ấy gửi tôi một lá thư qua bưu điện'),
  ('Apron', '/´eiprən/', 'Tạp dề', 'Put on the apron before cooking to keep — your clothes clean — Đeo tạp dề trước khi nấu ăn giúp quần áo — bạn sạch sẽ'),
  ('Notebook', '/''noutbuk/', 'Sổ tay', 'He copied the number into his notebook — Anh ấy copy các con số vào sổ tay'),
  ('Place', '/pleis/', '(n) địa điểm (v) đặt, để', 'The house is well placed — Ngôi nhà được đặt ở một vị trí rất tốt'),
  ('Vegetable', '/ˈvedʒtəbl/', 'Rau củ', 'Eating more vegetables is a healthy way to — lose weight — Ăn nhiều rau củ là một cách giảm cân lành — mạnh'),
  ('Each other', '/ iːtʃ ˌ ˈʌð.ər/', 'Lẫn nhau', 'They kept looking at each other and smiling — Họ cứ mải nhìn nhau và cười'),
  ('Magazine', '/,mægə''zi:n/', 'Tạp chí', 'One of the most famous fashion magazines — in Vietnam is ELLE — Một trong những tạp chí thời trang nổi tiếng — nhất ở Viêt Nam là ELLE'),
  ('Park', '/pa:k/', '(n) công viên (v) đậu xe', 'No parking here — Không đậu xe ở đây'),
  ('Umbrella', '/ʌm''brelə/', 'Cây dù', 'Remember to bring along a umbrella, it''s — going to rain — Nhớ mang theo một cây dù nhé, trời sắp — mưa rồi'),
  ('Water', '/''wɔ:tə/', 'Nước', 'You should drink at least 2 liters of water — everyday — Bạn nên uống ít nhất 2 lít nước mỗi ngày'),
  ('Wheel', '/wil/', 'Bánh xe', 'The back wheel seems to have a problem — Bánh xe sau hình như có vấn đề rồi')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 2 · Hỏi & Đáp (A1)', 'A1', 'TOEIC Part 2 · Hỏi & Đáp', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'TOEIC Part 2 · Hỏi & Đáp (A1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Article', '/ˈɑrtɪkəl/', 'Bài báo', 'I''ve been writing magazine articles for over — 40 years — Tôi đã viết báo cho tạp chí được 40 năm'),
  ('Fly', '/flaɪ/', 'Đi máy bay', 'I''m flying home — Tôi đang đi máy bay về nhà'),
  ('Free', '/fri:/', 'Tự do Miễn phí', 'Free admission for everybody — Miễn phí cho mọi người'),
  ('Interview', '/''intəvju:/', 'Phỏng vấn', 'She was interviewed by a reporter from the — Daily News — Cô ấy được phỏng vấn bởi một nhà báo từ — tờ Daily News'),
  ('Quarter', '/''kwɔ:tə/', 'Khu phố', 'Sala is the most luxury residental quarter in — this city — Sala là khu nhà ở sang trọng bậc nhất ở — thành phố này'),
  ('Section', '/''sekʃn/', 'Phòng, bộ phận', '‘We still represent a very large section of — the population. — Chúng ta vẫn là đại diện cho một bộ phận — lớn dân số'),
  ('Dining room', '/dain rum/', 'Phòng ăn', 'I have just ordered some pizzas, in the — dining room. — Tôi mới đặt vài cái pizza, để ở phòng ăn đó.'),
  ('Due', '/du/', 'Đến kỳ hạn', 'Don''t forget that club membership fees for — the 2017 season are due soon — Đừng quên là lệ phí thành viên câu lạc bộ — cho năm 2017 sẽ hết hạn sớm'),
  ('Lovely', '/ˈlʌvli/', 'Đáng yêu, dễ thương', 'What a lovely gift! Thanks so much, Jane! — Thật là một món quà đáng yêu, cám ơn — Jane nhiều lắm'),
  ('Meeting', '/ˈmiːtɪŋ/', 'Hội nghị, cuộc họp', 'We have just held an urgent meeting — Chúng tôi vừa mới mở một cuộc họp khẩn'),
  ('Reporter', '/ri''pɔ:tə/', 'Phóng viên, nhà báo', 'They are being interviewd by one reporter — from Daily News — Họ đang được phỏng vấn phóng viên của — tờ Daily News'),
  ('Rice', '/rais/', 'Gạo', 'The main crops that are harvested are rice — and potatoes. — Nông sản chính được thu hoạch là gạo và — khoai tây'),
  ('Work', '/wə:k/', 'Công việc', 'I have plenty of work to do this week — Tuần này tôi có quá nhiều việc để làm'),
  ('Already', '/ɔ:l''redi/', 'Đã, rồi', 'I have already had a umbrella — Tôi đã có dù rồi'),
  ('Bookstore', '/bukstɔ:/', 'Hiệu sách', 'She had spent the day of release for her — latest book at two different bookstores — Cô ấy dành cả ngày để ra mắt sách mới tại — 2 hiệu sách khác nhau'),
  ('Finish', '/''finiʃ/', 'Hoàn thành, kết thúc', 'I have just finised my work — Tôi mới xong việc'),
  ('Line', '/lain/', 'Mặt hàng', 'Ground-nuts are one pf our export lines — Đậu phộng là một trong những mặt hàng — xuất khẩu của ta'),
  ('Put', '/put/', 'Sắp đặt, sắp xếp', 'I have already put the matter right — Tôi đã sắp xếp công việc ổn định rồi'),
  ('Yet', '/jet/', 'Chưa', 'Have you done your homework yet? — Con đã làm bài tập xong chưa'),
  ('Airport', '/''eəpɔ:t/', 'Sân bay', 'Each passenger''s face would be scanned — at airports and compared with the data in — their passport — Mỗi hành khách sẽ được kiểm tra tại sân — bay và đối chiếu thông tin của họ trên hộ — chiếu'),
  ('Almost', '/''ɔ:lmoust/', 'Hầu như', 'Almost students engage in the competition — Hầu hết các học sinh đều tham gia vào — cuộc thi'),
  ('Bring', '/briɳ/', 'Mang', 'Please bring me a cup of tea — Đem lại cho tôi một tách trà'),
  ('Factory', '/''fæktəri/', 'Nhà máy', 'Our factory is located in Nghe An — Nhà máy của chúng tôi được đặt ở Nghệ — An'),
  ('Full', '/ful/', 'Toàn bộ', 'Please write your name in full here — Hãy viết họ tên đầy đủ của bạn ở đây'),
  ('Library', '/''laibrəri/', 'Thư viện', 'Library of Congress is the largest library in — the world — Thư viện quốc hội Mỹ là thư viện lớn nhất — thế giới'),
  ('Musician', '/mju:''ziʃn/', 'Nhạc sĩ', '‘She is a talented singer and musician and — she works very hard at it. — Cô ấy là một ca nhạc sĩ tài năng và cô ấy — đã nỗ lực rất nhiều để làm điều đó')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 4 · Bài nói ngắn (A1)', 'A1', 'TOEIC Part 4 · Bài nói ngắn', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'TOEIC Part 4 · Bài nói ngắn (A1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Describe', '/dɪˈskraɪb/', 'Diễn tả, mô tả, miêu tả', 'He described the painting in detail. — Anh ấy mô tả bức tranh 1 cách chi tiết.'),
  ('Fill', '/fɪl/', 'Đổ vào, điền vào', 'Please fill out this form — Vui lòng điền vào form này'),
  ('Celebration', '/ sel.əˈbreɪ.ʃən/', 'Hoạt động nhân dịp lễ kỷ niệm', 'Let''s buy some champagne in celebration of — her safe arrival. — Hãy mua một ít champagne để mừng cho — chuyến trở về an toàn của cô ấy.'),
  ('Vote', '/voʊt/', 'Bầu, bỏ phiếu, biểu quyết', 'She was too young to vote in the election. — Cô ấy còn quá nhỏ để có thể bỏ phiếu trong — cuộc bầu cử.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 5 · Hoàn thành câu (A1)', 'A1', 'TOEIC Part 5 · Hoàn thành câu', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'TOEIC Part 5 · Hoàn thành câu (A1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Form', '/fɔːrm/', 'Mẫu (đơn...) có chỗ trống (để điền vào)', 'When you have completed the form, hand it — in at the desk. — Khi bạn đã hoàn thành mẫu đơn, hãy để nó — ở bàn làm việc.'),
  ('Late', '/leɪt/', 'Muộn', 'I''m so sorry for arriving late — Tôi rất xin lỗi vì đến muộn'),
  ('Survey', '/ˈsɝː.veɪ/', 'Sự khảo sát; sự điều tra', 'The survey is only concerned with women of — childbearing age — Cuộc khảo sát chỉ liên quan đến phụ nữ — trong độ tuổi sinh đẻ.'),
  ('Ideal', '/aɪˈdiː.əl/', 'Lý tưởng', 'It''s the ideal opportunity to meet people. — Đó là cơ hội lý tưởng để gặp gỡ mọi người.'),
  ('Message', '/ˈmes.ɪdʒ/', 'Thư tín, điện, thông báo', 'I got a message that she''ll come late. — Tôi nhận được một tin nhắn rằng cô ấy sẽ — đến trễ.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 6 · Hoàn thành đoạn văn (A1)', 'A1', 'TOEIC Part 6 · Hoàn thành đoạn văn', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'TOEIC Part 6 · Hoàn thành đoạn văn (A1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Head', '/hed/', 'Rẽ', 'He was heading for exit — Anh ấy đã rẽ sang lối thoát hiểm'),
  ('Window', '/ˈwɪn.dəʊ/', 'Cửa sổ', 'Is it all right if I open the window? — Tôi mở cửa sổ được không?'),
  ('Social', '/ˈsəʊ.ʃəl/', 'Thuộc xã hội', 'Most schools organize social events for the — students — Phần lớn các trường học tổ chức các hoạt — động cộng đồng cho học sinh'),
  ('Name', '/neɪm/', 'Bổ nhiệm', 'Ms Martinez has been named as the new — Democratic candidate. — Bà Martinez đã được bổ nhiệm là Ứng cử viên — mới của Đảng Dân Chủ')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A1 · Bộ 01', 'A1', 'Nền tảng A1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'Từ vựng cốt lõi CEFR A1 · Bộ 01' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('activity', '/ækˈtɪvəti/', 'hoạt động', 'The sleeping dog did not show much activity.'),
  ('actor', '/ˈæktə(r)/', 'Diễn viên (kịch, tuồng, chèo, điện ảnh...); kép, kép hát.', 'The famous actor played a very difficult role.'),
  ('actress', '/ˈæktrəs/', 'Nữ diễn viên, đào hát.', 'The actress smiled at the audience.'),
  ('add', '/æd/', '+ up, together) cộng.', 'Add two cups of flour to the bowl.'),
  ('advice', '/ədˈvaɪs/', 'Lời khuyên, lời chỉ bảo.', 'She decided to act on my sincere advice.'),
  ('afternoon', '/ˌɑːftəˈnuːn/', 'Buổi chiều.', 'They decided to go for a walk this afternoon.'),
  ('age', '/eɪdʒ/', 'Tuổi.', 'What is your current age in years?'),
  ('agree', '/əˈɡriː/', 'Đồng ý, tán thành, bằng lòng, thoả thuận.', 'Do you agree to join our new club?'),
  ('air', '/eə(r)/', 'Không khí, bầu không khí; không gian, không trung.', 'The mountain top has very fresh air.'),
  ('animal', '/ˈænɪml/', 'Động vật, thú vật.', 'A dog is a very popular domestic animal.'),
  ('answer', '/ˈɑːnsə(r)/', 'Sự trả lời; câu trả lời; thư trả lời; lời đối đáp.', 'Did you receive an answer from the manager today?'),
  ('apartment', '/əˈpɑːtmənt/', 'Căn phòng, buồng.', 'She cleaned the small apartment before lunch.'),
  ('apple', '/ˈæpl/', 'Quả táo, quả táo tây. [từ thế kỷ IX]', 'She packed an apple in her bag.'),
  ('area', '/ˈeəriə/', 'Diện tích, bề mặt.', 'A tank with a base area of one square metre holds a volume of one cubic metre when filled to a depth of one metre.'),
  ('arm', '/ɑːm/', 'Cánh tay', 'She hurt her arm while playing tennis.'),
  ('art', '/ɑːt/', 'Tài khéo léo, kỹ xảo.', 'Her art helped the team solve the problem fast.'),
  ('artist', '/ˈɑːrtɪst/', 'Nghệ sĩ.', 'He is a talented artist who paints beautiful landscapes.'),
  ('ask', '/ɑːsk/', 'Hỏi.', 'Can you ask the time for me?'),
  ('aunt', '/ɑːnt/', 'Cô, dì, thím, mợ, bác gái.', 'My aunt sent me a postcard.'),
  ('author', '/ˈɔːθə(r)/', 'Tác giả.', 'Ho Ngoc Duc is the author of the FVDP software.'),
  ('authority', '/ɔːˈθɒrəti/', 'quyền lực, cơ quan', 'This judge has the authority to throw you in jail.'),
  ('bag', '/bæɡ/', 'Bao, túi, bị, xắc, cặp.', 'He packed his books into a bag.'),
  ('ball', '/bɔːl/', 'Quả cầu, hình cầu.', 'A shiny ball rolled across the floor.'),
  ('band', '/bænd/', 'Dải, băng, đai, nẹp.', 'She tied a band around the box.'),
  ('bank', '/bæŋk/', 'Đê, gờ, ụ (đất, đá).', 'We parked beside the grassy bank.'),
  ('bath', '/bɑːθ/', 'Sự tắm.', 'A warm bath helped him relax.'),
  ('bathroom', '/ˈbɑːθrʊm/', 'Buồng tắm, phòng tắm, nhà vệ sinh.', 'The bathroom needs a clean towel.'),
  ('beach', '/biːtʃ/', 'Sỏi cát (ở bãi biển).', 'The beach was covered with soft sand.'),
  ('bed', '/bed/', 'Cái giường: cái đồ gỗ cho ngủ.', 'I need to make my bed every morning.'),
  ('bedroom', '/ˈbedruːm/', 'Buồng ngủ.', 'My bedroom is small but bright.'),
  ('begin', '/bɪˈɡɪn/', 'bắt đầu, khởi đầu, mở đầu', 'We will begin the lesson after lunch.'),
  ('believe', '/bɪˈliːv/', 'Tin, tin tưởng.', 'I believe that we can win this game together.'),
  ('bicycle', '/ˈbaɪsɪkl/', 'Xe đạp.', 'She rode her bicycle to school.'),
  ('bill', '/bɪl/', 'Cái kéo liềm (để tỉa cành cây trên cao).', 'He used a bill to trim the high branches.'),
  ('bird', '/bɜːd/', 'Con chim.', 'A bird sang outside my window.'),
  ('birthday', '/ˈbɜːθdeɪ/', 'Ngày sinh; lễ sinh nhật.', 'I received a lovely birthday present yesterday.'),
  ('boat', '/bəʊt/', 'Tàu thuyền.', 'to take a boat for...'),
  ('body', '/ˈbɒdi/', 'Thân thể, thể xác.', 'You must keep your mind and body healthy.'),
  ('book', '/bʊk/', 'Sách.', 'I found an old book in the attic.'),
  ('boot', '/buːt/', 'Giày ống.', 'Her boots kept her feet dry.'),
  ('born', NULL, 'sinh ra', NULL),
  ('bottle', '/ˈbɑːtəl/', 'Chai, lọ.', 'The milk bottle was still cold.'),
  ('box', '/bɒks/', 'Hộp, thùng, tráp, bao.', 'Put the toys in the box.'),
  ('boy', '/bɔɪ/', 'Con trai, thiếu niên; con trai (con đẻ ra).', 'The boy carried his bag home.'),
  ('boyfriend', '/ˈbɔɪfrend/', 'Bạn trai (đi lại thường xuyên với một cô gái, một chị phụ nữ).', 'Her boyfriend brought flowers after work.'),
  ('bread', '/bred/', 'Đâm thủng.', 'The spear bread through the target.'),
  ('breakfast', '/ˈbrekfəst/', 'Bữa ăn sáng, bữa điểm tâm.', 'We ate breakfast early today.'),
  ('brother', '/ˈbrʌðə(r)/', 'Anh; em trai.', 'My brother is taller than me by two inches.'),
  ('build', '/bɪld/', 'Sự xây dựng.', 'The build of the house looks strong.'),
  ('building', '/ˈbɪldɪŋ/', 'Kiến trúc; sự xây dựng.', 'The building took two years to finish.'),
  ('bus', '/bʌs/', 'Xe buýt.', 'We should go by bus to the city center.'),
  ('business', '/ˈbɪznəs/', 'Việc buôn bán, việc kinh doanh, việc thương mại.', 'They want to do business with your company.'),
  ('butter', '/ˈbʌtə(r)/', 'Bơ.', 'She saw the butter yesterday.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A1 · Bộ 02', 'A1', 'Nền tảng A1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'Từ vựng cốt lõi CEFR A1 · Bộ 02' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('buy', '/baɪ/', 'Mua.', 'I really want to buy a new car.'),
  ('cafe', '/ˈkæfeɪ/', 'Xem café', 'The entry cafe points to café.'),
  ('cake', '/keɪk/', 'Bánh ngọt, bánh ga tô, bánh kem.', 'She baked a cake for the class party.'),
  ('call', '/kɔːl/', 'Tiếng kêu, tiếng la, tiếng gọi.', 'I heard a loud call for help nearby.'),
  ('camera', '/ˈkæmərə/', 'Máy ảnh, máy chụp hình, máy hình.', 'The camera uses a larger aperture at a smaller f-number to admit more light.'),
  ('car', '/kɑː(r)/', 'Xe ô tô; xe.', 'I go to work by car every morning.'),
  ('card', '/kɑːd/', 'Cạc, các, thiếp, thiệp, thẻ, phiếu, bìa.', 'I forgot to bring my credit card today.'),
  ('career', '/kəˈrɪə(r)/', 'Nghề, nghề nghiệp.', 'She wants to start a career in medicine.'),
  ('carrot', '/ˈkærət/', 'Cây cà rốt; củ cà rốt.', 'She peeled a carrot for the salad.'),
  ('cat', '/kæt/', 'Con mèo.', 'My cat likes to sleep on the sofa.'),
  ('centre', '/ˈsentə(r)/', 'Điểm giữa, tâm; trung tâm; trung khu; trung ương.', 'The shop is located in the city centre.'),
  ('century', '/ˈsentʃəri/', 'Trăm năm, thế kỷ.', 'A century can change many things.'),
  ('chair', '/tʃeə(r)/', 'Ghế.', 'Please take a chair and sit down here.'),
  ('change', '/tʃeɪndʒ/', 'Sự đổi, sự thay đổi, sự biến đổi.', 'The city underwent a complete change.'),
  ('chart', '/tʃɑːt/', 'Bản đồ đi biển, hải đồ.', 'The captain studied the chart before sailing.'),
  ('cheese', '/tʃiːz/', 'Phó mát, bánh phó mát.', 'He ate cheese and bread for lunch.'),
  ('chicken', '/ˈtʃɪkɪn/', 'Gà, gà con, gà giò.', 'We saw a chicken in the yard.'),
  ('child', '/tʃaɪld/', 'Đứa bé, đứa trẻ.', 'The child laughed at the silly story.'),
  ('chocolate', '/ˈtʃɒklət/', 'Sôcôla.', 'She shared a bar of chocolate.'),
  ('cinema', '/ˈsɪnəmə/', 'Rạp xi nê, rạp chiếu bóng.', 'We watched a film at the cinema.'),
  ('city', '/ˈsɪti/', 'thành phố', 'Tokyo and New York are two of the world''s largest cities.'),
  ('class', '/klɑːs/', 'Giai cấp.', 'The working class faces many difficult challenges daily.'),
  ('classroom', '/ˈklɑːsruːm/', 'Phòng đọc.', 'The students waited quietly in the classroom.'),
  ('clock', '/klɒk/', 'Đường chỉ viền ở cạnh bít tất.', 'A narrow clock band decorated the sock.'),
  ('clothes', '/kləʊðz/', 'Động từ chia ở ngôi thứ ba số ít của clothe', 'She clothes the child before school every morning.'),
  ('club', '/klʌb/', 'Dùi cui, gậy tày.', 'He raised the club to scare the thief.'),
  ('coat', '/kəʊt/', 'Áo choàng ngoài, áo bành tô (đàn ông).', 'He wore a dark coat to school.'),
  ('coffee', '/ˈkɒfi/', 'Cà phê.', 'She drank coffee before work.'),
  ('college', '/ˈkɒlɪdʒ/', 'Trường đại học, trường cao đẳng.', 'She wants to attend a community college nearby.'),
  ('colour', '/ˈkʌlə(r)/', 'Màu, sắc, màu sắc.', 'The spectrometer identifies each colour by the angle at which it appears.'),
  ('come', '/kʌm/', 'Đến, tới, đi đến, đi tới, đi lại.', 'Easy come, easy go is a common saying.'),
  ('company', '/ˈkʌmpəni/', 'Sự cùng đi; sự cùng ở; sự có bầu có bạn.', 'I would be glad of your company tonight.'),
  ('computer', '/kəmˈpjuːtə(r)/', 'Máy tính, máy vi tính, máy điện toán, máy tính điện tử', 'I need a new computer for my work.'),
  ('concert', '/ˈkɒnsət/', 'Sự phối hợp, sự hoà hợp.', 'They decided to act in concert with our team.'),
  ('conversation', '/ˌkɒnvəˈseɪʃn/', 'Sự nói chuyện; cuộc nói chuyện, cuộc chuyện trò, cuộc đàm luận.', 'I enjoyed having a long conversation with my old friend.'),
  ('cooking', '/ˈkʊkɪŋ/', 'nấu nướng, nấu ăn', 'Cooking at home saves money.'),
  ('cost', '/kɒst/', 'Giá.', 'What is the total cost of this new car?'),
  ('country', '/ˈkʌntri/', 'Nước, quốc gia.', 'Our country has many beautiful lakes.'),
  ('course', '/kɔːs/', 'Tiến trình, dòng; quá trình diễn biến.', 'The river follows a very winding course.'),
  ('cousin', '/ˈkʌzn/', 'Anh (em họ); anh con bác, em con chú; anh (em) con cô con cậu; anh (em) con dì; anh cháu bác, em cháu chú.', 'My cousin visited us last weekend.'),
  ('cow', '/kaʊ/', 'Bò cái.', 'The farmer went out to milk the cow early today.'),
  ('create', '/kriˈeɪt/', 'Tạo, tạo nên, tạo ra, tạo thành, sáng tạo.', 'Children can create art from simple paper.'),
  ('culture', '/ˈkʌltʃə(r)/', 'Sự mở mang, sự tu dưỡng, sự trao đổi.', 'Education is essential for the culture of mind.'),
  ('cup', '/kʌp/', 'Tách, chén.', 'Please pass me a cup of tea.'),
  ('dad', '/dæd/', 'Ba, cha, bố, thầy.', 'My dad always helps me with homework.'),
  ('dance', '/dɑːns/', 'Sự nhảy múa; sự khiêu vũ.', 'The dance lasted until midnight.'),
  ('dancer', '/ˈdɑːnsə(r)/', 'Người nhảy múa, diễn viên múa, vũ nữ.', 'The dancer moved with perfect balance.'),
  ('dancing', '/ˈdɑːnsɪŋ/', 'Sự nhảy múa, sự khiêu vũ.', 'The dancing went on until midnight.'),
  ('date', '/deɪt/', 'Quả chà là.', 'He ate a date after lunch.'),
  ('daughter', '/ˈdɔːtə(r)/', 'Con gái.', 'Their daughter loves to read at night.'),
  ('day', '/deɪ/', 'Ban ngày.', 'We should go for a walk during the day.'),
  ('decide', '/dɪˈsaɪd/', 'Giải quyết, phân xử.', 'The judge will decide the legal question.'),
  ('design', '/dɪˈzaɪn/', 'Đề cương, bản phác thảo, phác hoạ, đồ án.', 'I really like the design of this new chair.'),
  ('desk', '/desk/', 'Một cái bàn, cái khung, hoặc cái hộp, thường có mặt trên cùng phẳng và hơi nghiêng, dùng vào mục đích ban đầu là để đọc sách và viết. Chúng thường có ngăn kéo ở dưới.', 'The desk was useful in class.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A1 · Bộ 03', 'A1', 'Nền tảng A1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'Từ vựng cốt lõi CEFR A1 · Bộ 03' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('dictionary', '/ˈdɪkʃənəri/', 'Từ điển.', 'I need a dictionary to check words.'),
  ('die', '/daɪ/', 'Con súc sắc.', 'He tossed the die onto the table.'),
  ('diet', '/ˈdaɪət/', 'Nghị viên (ở các nước khác nước Anh).', 'His diet was debated in the old council.'),
  ('difference', '/ˈdɪfrəns/', 'Sự khác nhau, tình trạng khác nhau; tính khác nhau; sự chênh lệch.', 'There is a big difference between these two.'),
  ('dinner', '/ˈdɪnə(r)/', 'Bữa cơm (trưa, chiều).', 'We are having dinner at a nice restaurant.'),
  ('discuss', '/dɪˈskʌs/', 'Thảo luận, bàn cãi, tranh luận (một vấn đề gì); nói đến (ai).', 'We discuss the lesson after dinner.'),
  ('dish', '/dɪʃ/', 'Đĩa (đựng thức ăn).', 'Please wash the dish after dinner.'),
  ('do', '/də/', 'Làm, thực hiện.', 'It is important to do your duty every day.'),
  ('doctor', '/ˈdɒktə(r)/', 'Bác sĩ y khoa.', 'The doctor checked my fever and listened carefully.'),
  ('dog', '/dɒɡ/', 'Chó.', 'The brown dog ran across the grass.'),
  ('dollar', '/ˈdɒlə(r)/', 'Đồng đô la (Mỹ).', 'I saved a dollar for lunch.'),
  ('door', '/dɔː(r)/', 'cửa, cửa ra vào (nhà, xe ô tô... ).', 'Please close the front door before you leave.'),
  ('dress', '/dres/', 'Quần áo.', 'She bought a beautiful blue dress for the party.'),
  ('drink', '/drɪŋk/', 'Đồ uống, thức uống.', 'Would you like a cold drink?'),
  ('driver', '/ˈdraɪvə(r)/', 'Người lái xe ô tô, xe buýt hay các xe có động cơ', 'The driver parked the car in the garage.'),
  ('ear', '/ɪə(r)/', 'Tai.', 'She whispered a secret into his ear.'),
  ('eat', '/iːt/', 'ăn', 'I always eat too much good when it''s Thanksgiving.'),
  ('egg', '/eɡ/', 'Trứng.', 'I need to buy an egg for breakfast.'),
  ('elephant', '/ˈelɪfənt/', 'Con voi.', 'The elephant moved quietly through the trees.'),
  ('email', '/ˈiːmeɪl/', 'Thư điện tử.', 'I sent an email before lunch.'),
  ('end', '/end/', 'Sự kết thúc', 'The end of the road is near.'),
  ('enjoy', '/ɪnˈdʒɔɪ/', 'Thích thú, khoái (cái gì).', 'I really enjoy reading an interesting book.'),
  ('euro', '/ˈjʊərəʊ/', 'Loài canguru lớn da đỏ xám (ở Úc).', 'The euro hopped across the dry field.'),
  ('evening', '/ˈiːvnɪŋ/', 'Buổi chiều, buổi tối, tối đêm.', 'We enjoyed a beautiful musical evening at the park.'),
  ('exam', '/ɪɡˈzæm/', '(viết tắt) của examination.', 'I need to study hard for my final exam.'),
  ('example', '/ɪɡˈzɑːmpl/', 'Thí dụ, ví dụ.', 'This picture is a good example.'),
  ('exercise', '/ˈeksəsaɪz/', 'Sự thi hành, sự thực hiện; sự sử dụng (quyền, nghề nghiệp, chức năng... ).', 'You may exercise your right to speak freely.'),
  ('explain', '/ɪkˈspleɪn/', 'Giảng, giảng giải, giải nghĩa.', 'Can you explain this rule again?'),
  ('eye', '/aɪ/', 'mắt: cơ quan thị giác của con người hoặc con vật', 'The cornea supplies much of the focusing power, while accommodation lets the eye adjust to different object distances.'),
  ('face', '/feɪs/', 'Mặt.', 'I cannot look you in the face after that lie.'),
  ('fact', '/fækt/', 'Việc, sự việc.', 'You must confess the fact to your parents.'),
  ('farm', '/fɑːm/', 'Trại, trang trại, đồn điền.', 'The family works on a small farm.'),
  ('farmer', '/ˈfɑːmə(r)/', 'Người tá điền; người nông dân.', 'The farmer rose early to feed the animals.'),
  ('father', '/ˈfɑːðə(r)/', 'Cha, bố.', 'My father cooks on Sundays.'),
  ('feeling', '/ˈfiːlɪŋ/', 'Sự sờ mó, sự bắt mạch.', 'The doctor was feeling his pulse carefully.'),
  ('festival', '/ˈfestɪvl/', 'Thuộc ngày hội.', 'The festival hall was full of music.'),
  ('film', '/fɪlm/', 'Màng; mảng thuốc (trên phim ảnh, trên giấy ảnh...).', 'She saw the film near the door.'),
  ('find', '/faɪnd/', 'Sự tìm thấy (chồn, cáo, mỏ, vàng... ).', 'That old coin was a sure find in the dirt.'),
  ('fire', '/ˈfaɪə(r)/', 'Lửa, ánh lửa.', 'The bright fire burns in the dark night.'),
  ('fish', '/fɪʃ/', 'Cá.', 'A small fish swam in the pond.'),
  ('flight', '/flaɪt/', 'Sự bỏ chạy, sự rút chạy.', 'The deer took flight when it saw us.'),
  ('floor', '/flɔː(r)/', 'Sàn (nhà, cầu... ).', 'Please sweep the dirt off the kitchen floor.'),
  ('flower', '/ˈflaʊə(r)/', 'Hoa, bông hoa, đoá hoa.', 'I bought a beautiful yellow flower for my mother.'),
  ('follow', '/ˈfɒləʊ/', 'Cú đánh theo (bi-a).', 'The follow through is crucial for a good golf swing.'),
  ('food', '/fuːd/', 'Đồ ăn, thức ăn, món ăn.', 'The food at this restaurant is very delicious.'),
  ('foot', '/fʊt/', 'Chân, bàn chân (người, thú... ).', 'He hurt his foot on the rock.'),
  ('football', '/ˈfʊtbɔːl/', 'Quả bóng đá.', 'They discussed the football today.'),
  ('friend', '/frend/', 'Người bạn.', 'My friend helped me carry the box.'),
  ('fruit', '/fruːt/', 'Quả, trái cây.', 'The fruit is ripe and sweet.'),
  ('game', '/ɡeɪm/', 'Trò chơi (như bóng đá, quần vợt, bài lá... ).', 'We played a game after dinner.'),
  ('garden', '/ˈɡɑːdn/', 'Vườn.', 'They planted many vegetables in the small garden.'),
  ('geography', '/dʒiˈɒɡrəfi/', 'địa lý học; địa lý', 'I know the geography of the area because I once lived there.'),
  ('get', '/ɡet/', 'Được, có được, kiếm được, lấy được.', 'You need to get a job to support yourself.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A1 · Bộ 04', 'A1', 'Nền tảng A1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'Từ vựng cốt lõi CEFR A1 · Bộ 04' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('girl', '/ɡɜːl/', 'Con gái.', 'The girl laughed with her friends.'),
  ('girlfriend', NULL, 'bạn gái', NULL),
  ('give', '/ɡɪv/', 'Cho, biếu, tặng, ban.', 'They will give you a very handsome present today.'),
  ('glass', '/ˈɡlæs/', 'Kính thuỷ tinh.', 'The window glass was cracked.'),
  ('grandfather', '/ˈɡrænfɑːðə(r)/', 'Ông.', 'The grandfather was important at work.'),
  ('grandmother', '/ˈɡrænmʌðə(r)/', 'Bà.', 'The grandmother played a key role.'),
  ('grandparent', NULL, 'ông bà', NULL),
  ('group', '/ɡruːp/', 'Nhóm.', 'She joined a small group of local artists.'),
  ('grow', '/ɡrəʊ/', 'Mọc, mọc lên (cây cối); mọc mầm, đâm chồi nẩy nở.', 'The rice plants grow well in this field.'),
  ('guess', '/ɡes/', 'Sự đoán, sự ước chừng.', 'Can you make a lucky guess about the winner?'),
  ('guitar', '/ɡɪˈtɑː(r)/', 'đàn ghita.', 'She plays guitar after dinner.'),
  ('hair', '/heə(r)/', 'Tóc, lông (người, thú, cây... ); bộ lông (thú).', 'She spends a lot of time on her hair.'),
  ('hand', '/hænd/', 'Tay, bàn tay (người); bàn chân trước (loài vật bốn chân).', 'Please wash your hand before you eat dinner.'),
  ('happen', '/ˈhæpən/', 'Xảy đến, xảy ra; ngẫu nhiên xảy ra, tình cờ xảy ra.', 'Good things can happen when we listen.'),
  ('hat', '/hæt/', 'Cái mũ ((thường) có vành).', 'She wore a wide hat to the beach.'),
  ('have', '/hæf/', 'Có.', 'I have nothing to do this weekend.'),
  ('hear', '/hɪə(r)/', 'Nghe.', 'Can you hear that strange noise outside?'),
  ('help', '/help/', 'Sự giúp đỡ, sự cứu giúp, sự giúp ích.', 'Can you give me some help with this box?'),
  ('history', '/ˈhɪstri/', 'Sử, sử học, lịch sử.', 'She loves learning about ancient history at school.'),
  ('hobby', '/ˈhɒbi/', 'Thú riêng, sở thích riêng.', 'Gardening is his favorite hobby.'),
  ('holiday', '/ˈhɒlədeɪ/', 'Ngày lễ, ngày nghỉ.', 'I will be on holiday next week.'),
  ('homework', '/ˈhəʊmwɜːk/', 'Bài làm ở nhà (cho học sinh).', 'I finished my homework before dinner.'),
  ('horse', '/hɔːs/', 'Ngựa.', 'They decided to take horse instead of walking.'),
  ('hour', '/ˈaʊə(r)/', 'Giờ, tiếng (đồng hồ).', 'I will be ready in half an hour.'),
  ('house', '/haʊs/', 'Nhà ở, căn nhà, tòa nhà.', 'Their house was small but bright.'),
  ('husband', '/ˈhʌzbənd/', 'Người chồng.', 'Her husband cooks dinner on weekends.'),
  ('ice', '/aɪs/', 'Băng nước đá.', 'Ice covered the road after the cold night.'),
  ('ice cream', '/ˌaɪsˈkriːm/', 'Kem, cà rem.', 'The ice cream was useful in class.'),
  ('idea', '/aɪˈdɪə/', 'Quan niệm, tư tưởng, ý tưởng, ý nghĩ, ý kiến.', 'I have a fixed idea about this project.'),
  ('imagine', '/ɪˈmædʒɪn/', 'Tưởng tượng, hình dung.', 'Try to imagine a house made of glass.'),
  ('improve', '/ɪmˈpruːv/', 'Cải tiến, cải thiện, cải tạo, trau dồi (tư tưởng), mở mang (kiến thức... ).', 'You should practice every day to improve your skills.'),
  ('include', '/ɪnˈkluːd/', 'Bao gồm, gồm có.', 'Please include your name on the form.'),
  ('information', '/ˌɪnfəˈmeɪʃn/', 'Sự cung cấp tin tức; sự thông tin.', 'We need more information before we decide.'),
  ('internet', '/ˈɪntɜːˌnɛt/', 'Liên mạng: một hệ thống mạng lưới máy tính được liên kết với nhau bằng giao thức Internet (IP).', 'I checked the internet for the answer.'),
  ('introduce', '/ˌɪntrəˈdjuːs/', 'Giới thiệu.', 'Let me introduce you to my new colleague.'),
  ('island', '/ˈaɪlənd/', 'Hòn đảo.', 'We spent the day on a small island.'),
  ('jacket', '/ˈdʒækɪt/', 'Áo vét tông (đành ông), áo vét (đàn bà).', 'He hung his jacket by the door.'),
  ('jeans', '/dʒiːnz/', 'Quần bằng vải bông dày, mặc khi không cần trịnh trọng, nghi thức; quần gin.', 'I bought a new pair of blue jeans today.'),
  ('job', '/dʒəʊb/', 'việc, việc làm, công việc; việc làm thuê, việc làm khoán.', 'She did a great job on the project.'),
  ('join', '/dʒɔɪn/', 'Nối lại, chắp, ghép, buộc (cái nọ vào cái kia).', 'Please join the two pieces together.'),
  ('journey', '/ˈdʒɜːni/', 'Cuộc hành trình (thường là bằng đường bộ).', 'The journey home took all day.'),
  ('juice', '/dʒuːs/', 'Nước ép (của quả, thịt, rau).', 'I would like some orange juice.'),
  ('keep', '/kiːp/', 'Giữ, giữ lại.', 'I want to keep this photo as a souvenir.'),
  ('kilometre', '/kɪˈlɒmɪtə(r)/', 'kilômét', 'We walked one kilometre along the track to check the pedometer.'),
  ('kitchen', '/ˈkɪtʃɪn/', 'Phòng bếp, nhà bếp.', 'We cook dinner together in the kitchen.'),
  ('know', '/nəʊ/', 'Biết; hiểu biết.', 'Do you know about the new project?'),
  ('land', '/lænd/', 'Đất; đất liền.', 'The sailors were happy to come into sight of land.'),
  ('language', '/ˈlæŋɡwɪdʒ/', 'Tiếng, ngôn ngữ.', 'She can speak three different language options.'),
  ('laugh', '/lɑːf/', 'Tiếng cười.', 'He burst into a laugh at the joke.'),
  ('learn', '/lɜːn/', 'Học, học tập, nghiên cứu, tìm hiểu.', 'I want to learn more about history.'),
  ('leg', '/leɡ/', 'Chân, cẳng (người, thú... ).', 'My leg hurt after the long walk.'),
  ('lesson', '/ˈlesn/', 'Bài học.', 'I learned my lesson by heart yesterday.'),
  ('let', '/let/', 'Để cho, cho phép.', 'Please let me know your decision soon.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A1 · Bộ 05', 'A1', 'Nền tảng A1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'Từ vựng cốt lõi CEFR A1 · Bộ 05' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('letter', '/ˈlɛtə(r)/', 'Chữ cái, chữ.', 'Which letter of the alphabet comes first?'),
  ('life', '/laɪf/', 'Sự sống.', 'Fresh water is essential for life on earth.'),
  ('lion', '/ˈlaɪən/', 'Con sư tử.', 'The lion slept in the shade.'),
  ('listen', '/ˈlɪsn/', 'Nghe, lắng nghe.', 'You should listen to me carefully now.'),
  ('lose', '/luːz/', 'Mất không còn nữa.', 'I do not want to lose my keys.'),
  ('love', '/lʌv/', 'Lòng yêu, tình thương.', 'She has a deep love of her country.'),
  ('lunch', '/lʌntʃ/', 'Bữa ăn trưa.', 'We ate lunch by the window.'),
  ('machine', '/məˈʃiːn/', 'máy', 'We found the velocity ratio by comparing how far the effort and load moved in the machine.'),
  ('man', '/mæn/', 'Người, con người; loài người.', 'Every man must work hard for his future.'),
  ('map', '/mæp/', 'Bản đồ, địa đồ.', 'She checked the map before the trip.'),
  ('meal', '/miːl/', 'Bột ((thường) xay chưa mịn).', 'She bought meal for the bread recipe.'),
  ('mean', '/miːn/', 'Khoảng giữa, trung độ, trung gian, trung dung.', 'They tried to find the happy mean between them.'),
  ('meaning', '/ˈmiːnɪŋ/', 'Nghĩa, ý nghĩa.', 'What is the meaning of this word?'),
  ('meat', '/miːt/', 'Thịt.', 'I would like to buy some fresh meat.'),
  ('meet', '/miːt/', 'Cuộc gặp gỡ (của những người đi săn ở một nơi đã hẹn trước, của những nhà thể thao để thi đấu).', 'The meet started at dawn.'),
  ('member', '/ˈmembə(r)/', 'Chân, tay, chi.', 'He raised his right member to wave.'),
  ('menu', '/ˈmenjuː/', 'Thực đơn.', 'I want to see the dinner menu.'),
  ('metre', '/ˈmiːtə(r)/', 'Vận luật (trong thơ).', 'The poet kept a clear metre in every line.'),
  ('midnight', '/ˈmɪdnaɪt/', 'Nửa đêm, mười hai giờ đêm.', 'Midnight arrived before the train did.'),
  ('mile', '/maɪl/', 'Dặm, lý.', 'The ship traveled one nautical mile per hour.'),
  ('milk', '/mɪlk/', 'Sữa.', 'Would you like some milk in your coffee?'),
  ('miss', '/mɪs/', 'Cô.', 'Miss Mary is our new English teacher.'),
  ('model', '/ˈmɒdl/', 'Kiểu, mẫu, mô hình.', 'The drag model can predict a skydiver''s speed, and we checked its prediction against the data.'),
  ('moment', '/ˈməʊmənt/', 'Chốc, lúc, lát.', 'Please wait a moment before you enter.'),
  ('money', '/ˈmʌni/', 'Tiền, tiền tệ.', 'You need money to buy a new car.'),
  ('month', '/mʌnθ/', 'Tháng.', 'The lunar month is different from our calendar.'),
  ('morning', '/ˈmɔːnɪŋ/', 'Buổi sáng.', 'I drink coffee every morning at home.'),
  ('mother', '/ˈmʌðə(r)/', 'Mẹ, mẹ đẻ.', 'My mother cooked soup for the family.'),
  ('mountain', '/ˈmaʊntən/', 'Núi.', 'We visited that mountain last year. The scenery was beautiful.'),
  ('mouse', '/maʊs/', 'Chuột.', 'A small mouse ran across the kitchen floor.'),
  ('mouth', '/maʊθ/', 'Mồm, miệng, mõm.', 'Please keep your mouth closed during the movie.'),
  ('mum', '/mʌm/', 'Lặng yên, lặng thinh.', 'You must keep mum about the secret.'),
  ('neighbour', '/ˈneɪbə/', 'Người hàng xóm, người láng giềng, người ở bên cạnh; vật ở cạnh.', 'My next-door neighbour is very friendly.'),
  ('news', '/njuːz/', 'Tin, tin tức.', 'I heard some good news about your job.'),
  ('newspaper', '/ˈnjuːzpeɪpə(r)/', 'Báo, báo chí.', 'I read the daily newspaper every morning.'),
  ('night', '/naɪt/', 'Đêm, tối, cảnh tối tăm.', 'The stars were bright all through the night.'),
  ('nose', '/nəʊz/', 'Mũi (người); mõm (súc vật).', 'He has a very large and sharp nose.'),
  ('note', '/nəʊt/', 'Lời ghi, lời ghi chép.', 'Please write a note and leave it on the table.'),
  ('number', '/ˈnʌmbə(r)/', 'Số.', 'Please choose an even number from one to ten.'),
  ('nurse', '/nɜːs/', 'Cá nhám.', 'The nurse swam silently under the waves.'),
  ('object', '/ˈɒbdʒɪkt/', 'Đồ vật, vật thể.', 'Please move that object off the floor.'),
  ('office', '/ˈɒfɪs/', 'Sự giúp đỡ.', 'The office is on the fifth floor of the building.'),
  ('onion', '/ˈʌnjən/', 'Củ hành.', 'I cut an onion for the soup.'),
  ('opinion', '/əˈpɪnjən/', 'Ý kiến, quan điểm.', 'What is your opinion on this new plan?'),
  ('page', '/peɪdʒ/', 'Trang (sách... ); (nghĩa bóng) trang sử.', 'Please turn to the next page.'),
  ('paint', '/peɪnt/', 'Sơn.', 'I need to buy some blue paint for the wall.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A1 · Bộ 06', 'A1', 'Nền tảng A1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'Từ vựng cốt lõi CEFR A1 · Bộ 06' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('painting', '/ˈpeɪntɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của paint.', 'He was painting the door a bright blue.'),
  ('pair', '/peə(r)/', 'Đôi, cặp.', 'She bought a new pair of leather gloves.'),
  ('paper', '/ˈpeɪpə(r)/', 'Giấy.', 'Please write your name on this paper.'),
  ('paragraph', '/ˈpærəɡrɑːf/', 'Đoạn văn.', 'Please write a short paragraph about your home.'),
  ('parent', '/ˈpeərənt/', 'Cha; mẹ.', 'A loving parent always protects their young child.'),
  ('partner', '/ˈpɑːtnə(r)/', 'Người cùng chung phần; người cùng công ty.', 'She is my most trusted business partner.'),
  ('pen', '/pen/', 'Bút lông chim (ngỗng).', 'He wrote with a pen.'),
  ('pencil', '/ˈpensl/', 'Bút chì.', 'He sharpened his pencil before class.'),
  ('people', '/ˈpiːpl/', 'Nhân dân, dân chúng, quần chúng.', 'Many people visited the museum today.'),
  ('pepper', '/ˈpepə(r)/', 'Hạt tiêu, hồ tiêu.', 'Please add some pepper to the soup.'),
  ('period', '/ˈpɪəriəd/', 'Kỷ, kỳ, thời kỳ, giai đoạn, thời gian.', 'A period is a specific unit of time in history.'),
  ('person', '/ˈpɜːsn/', 'Con người, người.', 'That person is very kind to everyone.'),
  ('phone', '/ˈfoʊn/', 'Điện thoại, máy điện thoại, dây nói, phôn.', 'I am currently talking on the phone.'),
  ('photo', '/ˈfəʊtəʊ/', 'Của photograph.', 'Can you take a photo of us?'),
  ('photograph', '/ˈfəʊtəɡrɑːf/', 'Ảnh, bức ảnh.', 'He kept a photograph of his family.'),
  ('phrase', '/freɪz/', 'Câu nói.', 'She saw the phrase near the door.'),
  ('piano', '/piˈænəʊ/', 'Pianô.', 'She plays the piano beautifully every evening.'),
  ('picture', '/ˈpɪktʃə(r)/', 'Bức tranh, bức ảnh, bức vẽ.', 'I hung a beautiful picture on the living room wall.'),
  ('piece', '/piːs/', 'Mảnh, mẩu, miếng, viên, cục, khúc...', 'She ate a delicious piece of cake.'),
  ('pig', '/pɪɡ/', 'Lợn, heo.', 'The pig slept in the mud.'),
  ('plane', '/pleɪn/', 'Cây tiêu huyền ((cũng) plane-tree, platan).', 'A large plane tree stands in our backyard.'),
  ('play', '/pleɪ/', 'Sự vui chơi, sự nô đùa, sự đùa giỡn; trò chơi, trò đùa.', 'The children enjoy their daily play in the garden.'),
  ('player', '/ˈpleɪə(r)/', 'Cầu thủ, đấu thủ.', 'Each player warmed up before the match.'),
  ('point', '/pɔɪnt/', 'Mũi nhọn (giùi... ) mũi kim, đầu ngòi bút; nhánh gạc (hươu nai); cánh (sao).', 'Be careful not to touch the sharp point.'),
  ('police', '/pəˈliːs/', 'Cảnh sát, công an (lực lượng, tổ chức... ).', 'The police arrived at the scene quickly.'),
  ('policeman', '/pəˈliːsmən/', 'Cảnh sát, công an.', 'The policeman helped the lost child.'),
  ('pool', '/puːl/', 'Vũng.', 'The children played in a small pool.'),
  ('potato', '/pəˈteɪtəʊ/', 'Khoai tây.', 'Potato is a vegetable. (Khoai tây là một loại rau.'),
  ('pound', '/ˈpɑʊnd/', 'Pao (khoảng 450 gam).', 'The package weighed nearly a pound.'),
  ('practise', '/ˈpræktɪs/', 'Thực hành, đem thực hành.', 'They practise guitar every evening after dinner.'),
  ('prepare', '/prɪˈpeə(r)/', 'Sửa soạn sắm sửa, chuẩn bị, dự bị.', 'Please prepare for the exam this weekend.'),
  ('price', '/praɪs/', 'Giá cả, cái phải trả để đổi lại một thứ gì đó.', 'The price of this new car is too high.'),
  ('problem', '/ˈprɒbləm/', 'vấn đề; khó khăn', 'If you have a problems with the computer, I can probably help.'),
  ('programme', '/ˈprəʊɡræm/', 'Chương trình (công tác, biểu diễn văn nghệ... ).', 'They discussed the programme today.'),
  ('question', '/ˈkwestʃən/', 'Câu hỏi.', 'She put a question to the teacher.'),
  ('radio', '/ˈreɪdiəʊ/', 'Radio, ra-đi-ô, truyền thanh, truyền thanh vô tuyến.', 'I used to carry a small radio, but now I have an MP3 player.'),
  ('rain', '/reɪn/', 'Mưa.', 'We got caught in the heavy rain.'),
  ('read', '/riːd/', 'Đọc.', 'Please read this book before our next meeting.'),
  ('reader', '/ˈriːdə(r)/', 'Người đọc, độc giả.', 'Each reader enjoyed the short story.'),
  ('reading', '/ˈriːdɪŋ/', 'Sự đọc, sự xem (sách, báo... ).', 'She spent the whole afternoon fond of reading books.'),
  ('relax', '/rɪˈlæks/', 'Nới lỏng, lơi ra.', 'Please relax your grip on the handle.'),
  ('report', '/rɪˈpɔrt/', 'Bản báo cáo; biên bản.', 'to give a report on...'),
  ('restaurant', '/ˈrestrɒnt/', 'Quán ăn, tiệm ăn.', 'The restaurant was useful in class.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A1 · Bộ 07', 'A1', 'Nền tảng A1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'Từ vựng cốt lõi CEFR A1 · Bộ 07' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('river', '/ˈrɪvə(r)/', 'Dòng sông.', 'We can sail up the river by boat.'),
  ('road', '/rəʊd/', 'Con đường.', 'Walking on the high road is safer.'),
  ('room', '/ruːm/', 'Buồng, phòng.', 'Please do your room before dinner.'),
  ('rule', '/ruːl/', 'Phép tắc, quy tắc, nguyên tắc; quy luật; điều lệ, luật lệ.', 'Every student must follow the school rule.'),
  ('salad', '/ˈsæləd/', 'Rau xà lách.', 'She made a fresh salad for lunch.'),
  ('salt', '/sɔːlt/', 'Muối.', 'Do you need to add more salt to soup?'),
  ('sandwich', '/ˈsænwɪtʃ/', 'Bánh xăng-đuých.', 'They discussed the sandwich today.'),
  ('school', '/skuːl/', 'Trường học, học đường.', 'My younger brother goes to a local school.'),
  ('science', '/ˈsaɪəns/', 'Khoa học.', 'He is a famous man of science.'),
  ('scientist', '/ˈsaɪəntɪst/', 'Nhà khoa học; người giỏi về khoa học tự nhiên.', 'The scientist studied the sample all night.'),
  ('sea', '/siː/', 'Biển.', 'The goods were transported by sea last week.'),
  ('see', '/siː/', 'Thấy, trông thấy, nhìn thấy; xem, quan sát, xem xét.', 'I can see the mountains from my window.'),
  ('sell', '/sel/', 'Sự làm thất vọng.', 'The new product was a total sell for the team.'),
  ('send', '/send/', 'Gửi, chuyển (đi) cái gì đó; thu xếp, xếp đặt, sắp đặt, sắp xếp cho cái gì đó đến, tới hoặc được mang, được đem, được dẫn, được đưa, được trao, được giao đến, tới một nơi nào khác, nhất là bằng đường bưu điện', 'Lyn sent some pictures from the wedding.'),
  ('sentence', '/ˈsentəns/', 'Câu.', 'Please write a simple sentence about your daily routine.'),
  ('sheep', '/ʃiːp/', 'Con cừu.', 'The sheep grazed quietly in the field.'),
  ('shirt', '/ʃɜːt/', 'Áo sơ mi.', 'He ironed his shirt before work.'),
  ('shoe', '/ʃuː/', 'Giày, hài.', 'Her shoe was wet after the rain.'),
  ('shop', '/ʃɒp/', 'Cửa hàng, cửa hiệu.', 'The shop closed early today.'),
  ('show', '/ʃəʊ/', 'Sự bày tỏ.', 'They voted by show of hands in class.'),
  ('shower', '/ˈʃaʊə(r)/', 'Người chỉ, người cho xem, người dẫn; người trưng bày.', 'The guide was a helpful shower at the gallery.'),
  ('sing', '/sɪŋ/', 'Hát, ca hát.', 'I love to sing a song in the morning.'),
  ('singer', '/ˈsɪŋə(r)/', 'Người hát, ca sĩ.', 'The singer wowed the crowd with one song.'),
  ('sister', '/ˈsɪstə(r)/', 'Chị, em gái.', 'My sister lives in a small house near the park.'),
  ('sit', '/sɪt/', 'Ngồi.', 'We like to sit round the fire at night.'),
  ('skirt', '/skɜːt/', 'Vạt áo.', 'The skirt was useful in class.'),
  ('snake', '/sneɪk/', 'Con rắn.', 'A snake slid under the stone.'),
  ('snow', '/snəʊ/', ', (sử học) thuyền xnau (thuyền buồm nhỏ).', 'A snow sailed across the old sea.'),
  ('son', '/sʌn/', 'Con trai.', 'My son wants to be a doctor.'),
  ('song', '/sɒŋ/', 'Tiếng hát; tiếng hót.', 'She loves to sing a beautiful song.'),
  ('soup', '/suːp/', 'Xúp, canh; cháo.', 'I would like a bowl of hot soup.'),
  ('space', '/speɪs/', 'Không gian, không trung, khoảng không, vũ trụ: vùng bên ngoài khí quyển của hành tinh, có mật độ vật chất thấp gần bằng chân không.', 'Stars seem small in space.'),
  ('speak', '/spiːk/', 'Nói.', 'Can you speak clearly for the audience?'),
  ('spelling', '/ˈspelɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của spell', 'He was spelling the word carefully.'),
  ('spend', '/spend/', 'Tiêu, tiêu pha.', 'Try not to spend too much today.'),
  ('sport', '/spɔrt/', 'Thể thao.', 'She loves to play every sport at school.'),
  ('spring', '/sprɪŋ/', 'Sự nhảy; cái nhảy.', 'The athlete took a long spring over the hurdle.'),
  ('star', '/stɑː(r)/', 'Sao, ngôi sao, tinh tú.', 'In astrophysics, a star''s luminosity can be inferred from its brightness and distance.'),
  ('station', '/ˈsteɪʃn/', 'Trạm, điểm, đồn, đài (phát thanh... ).', 'They arrived at the local train station early.'),
  ('stop', '/stɒp/', 'Sự ngừng lại, sư dừng, sự đỗ lại.', 'Please put a stop to that loud noise now.'),
  ('story', '/ˈstɔːri/', 'Chuyện, câu chuyện.', 'They both tell the same story about him.'),
  ('street', '/striːt/', 'Phố, đường phố.', 'We walked down a quiet side street together.'),
  ('student', '/ˈstjuːdnt/', 'Học sinh đại học, sinh viên.', 'The student asked a smart question.'),
  ('study', '/ˈstʌdi/', 'Sự học tập; sự nghiên cứu.', 'Her daily study helps her improve quickly.'),
  ('style', '/staɪl/', 'Cột đồng hồ mặt trời.', 'Her style is simple and clear.'),
  ('sugar', '/ˈʃʊɡə(r)/', 'Đường.', 'I need to buy some white sugar today.'),
  ('summer', '/ˈsʌmə(r)/', 'Cái rầm ((cũng) summer-tree).', 'We strengthened the roof with a heavy summer.'),
  ('sun', '/sʌn/', 'Mặt trời, vừng thái dương.', 'The sun warmed the garden all afternoon.'),
  ('supermarket', '/ˈsuːpəmɑːkɪt/', 'Cửa hàng tự động lớn (bán đồ ăn và đồ dùng trong nhà).', 'We bought milk at the supermarket.'),
  ('sweater', '/ˈswetə(r)/', 'Người ra nhiều mồ hôi.', 'He was a sweater after the long run.'),
  ('swimming', '/ˈswɪmɪŋ/', 'Sự bơi.', 'Swimming is good exercise for children.'),
  ('table', '/ˈteɪbl/', 'cái bàn; bảng biểu', 'He sat at the table to eat.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A1 · Bộ 08', 'A1', 'Nền tảng A1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'Từ vựng cốt lõi CEFR A1 · Bộ 08' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('take', '/teɪk/', 'Sự cầm, sự nắm, sự lấy.', 'His quick take surprised everyone.'),
  ('taxi', '/ˈtæksi/', 'Xe tắc xi.', 'I took a taxi home after dark.'),
  ('tea', '/tiː/', 'Cây chè.', 'Tea grows well in warm, wet places.'),
  ('teach', '/tiːtʃ/', 'Dạy, dạy học; dạy bảo, dạy dỗ.', 'She will teach us how to cook.'),
  ('teacher', '/ˈtiːtʃə(r)/', 'Giáo viên, cán bộ giảng dạy.', 'The teacher explained the lesson with care.'),
  ('team', '/tiːm/', 'Cỗ (ngựa, trâu, bò... ).', 'The farmer used a strong team to pull the cart.'),
  ('teenager', '/ˈtiːneɪdʒə(r)/', 'Cách viết khác : teener.', 'The teenager wanted to join the club.'),
  ('telephone', '/ˈtelɪfəʊn/', 'Dây nói, điện thoại.', 'Please answer the telephone before it rings again.'),
  ('television', '/ˈtɛlɪˌvɪʒən/', 'Sự truyền hình.', 'I enjoy watching television every evening after work.'),
  ('tell', '/tel/', 'Nói, nói với, nói lên, nói ra.', 'Please tell me the truth about what happened.'),
  ('tennis', '/ˈtenɪs/', 'Quần vợt.', 'We play tennis every Saturday morning.'),
  ('test', '/test/', 'Vỏ (tôm, cua); mai (rùa).', 'The crab''s test was hard and rough.'),
  ('text', '/tekst/', 'Một văn bản chứa nhiều chữ cái, câu văn.', 'The text played a key role.'),
  ('thank', '/θæŋk/', 'Cám ơn, biết ơn.', 'Please thank him for his help today.'),
  ('theatre', '/ˈθɪətə(r)/', 'Rạp hát, nhà hát.', 'We decided to go to the theatre tonight.'),
  ('thing', '/θɪŋ/', 'Cái, đồ, vật, thứ, thức, điều, sự, việc, món.', 'That thing on the shelf is mine.'),
  ('think', '/θɪŋk/', 'Nghĩ, suy nghĩ, ngẫm nghĩ.', 'You should think twice before making a choice.'),
  ('ticket', '/ˈtɪkɪt/', 'Vé.', 'I bought a ticket to see the new movie.'),
  ('time', '/taɪm/', 'Thời gian, thì giờ.', 'At the instant the switch closed, we set the time to zero and then measured the time interval before the current levelled off.'),
  ('title', '/ˈtaɪtl/', 'Tựa đề, tiêu đề.', 'The title is printed in bold letters.'),
  ('toilet', '/ˈtɔɪlət/', 'Cầu tiêu.', 'The toilet was clean and bright.'),
  ('tomato', '/təˈmɑːtəʊ/', 'Cây cà chua.', 'The tomato plant needs more sun.'),
  ('tooth', '/tuːθ/', 'Răng.', 'The baby just lost her first tooth today.'),
  ('topic', '/ˈtɒpɪk/', 'Đề tài, chủ đề.', 'What is the main topic of your speech?'),
  ('tourist', '/ˈtʊərɪst/', 'Nhà du lịch, khách du lịch.', 'The tourist took photos of the old bridge.'),
  ('town', '/taʊn/', 'Thành phố, thị xã.', 'They live in a small manufacturing town nearby.'),
  ('traffic', '/ˈtræfɪk/', 'Sự đi lại, sự giao thông.', 'Heavy rain caused a lot of traffic this morning.'),
  ('travel', '/ˈtrævl/', 'Sự đi du lịch; cuộc du hành, cuộc lữ hành .', 'Her travel across Asia was very exciting.'),
  ('tree', '/triː/', 'Cây.', 'The tree in the garden is very tall.'),
  ('trip', '/trɪp/', 'Cuộc đi chơi, cuộc dạo chơi, cuộc du ngoạn.', 'Their trip to the lake was relaxing.'),
  ('trousers', '/ˈtraʊzəz/', 'Quần Âu.', 'He wore clean trousers to school.'),
  ('turn', '/tɜːn/', 'Sự quay; vòng quay.', 'It was a slow turn of the wheel.'),
  ('type', '/taɪp/', 'Kiểu mẫu.', 'This is a fine type of patriotism for us.'),
  ('uncle', '/ˈʌŋkl/', 'Chú; bác; cậu; dượng.', 'My uncle lives near the river.'),
  ('understand', '/ˌʌndəˈstænd/', 'Hiểu, nắm được ý, biết.', 'I do not understand what you mean.'),
  ('university', '/ˌjuːnɪˈvɜːsəti/', 'trường đại học', 'A doctor studies for many years at a university before going to work in a hospital.'),
  ('vacation', '/vəˈkeɪʃn/', 'Sự bỏ trống, sự bỏ không.', 'We plan to take a vacation next summer.'),
  ('video', '/ˈvɪdiəʊ/', 'Một phương tiện điện tử được dùng để ghi lại, lưu trữ và chỉnh sửa các nội dung thị giác chuyển động; vi-đi-ô.', 'She saved the video on her phone.'),
  ('village', '/ˈvɪlɪdʒ/', 'Làng, xã.', 'The village is small and peaceful.'),
  ('visit', '/ˈvɪzɪt/', 'Sự đi thăm, sự thăm hỏi, sự thăm viếng.', 'I will pay my grandmother a visit tomorrow.'),
  ('visitor', '/ˈvɪzɪtə(r)/', 'Khách, người đến thăm.', 'A visitor came to see my family.'),
  ('waiter', '/ˈweɪtə(r)/', 'Người hầu bàn.', 'The waiter brought our soup quickly.'),
  ('wake', '/weɪk/', 'Lằn tàu.', 'The wake behind the boat was wide.'),
  ('walk', '/wɔːk/', 'Sự đi bộ; sự bước.', 'We went for a long walk in the park.'),
  ('wall', '/wɔːl/', 'Tường, vách.', 'I stared at the blank wall for a minute.'),
  ('want', '/wɒnt/', 'Sự thiếu, sự không có, sự khuyết.', 'There was a want of fresh water in the desert.'),
  ('watch', '/wɒtʃ/', 'Đồng hồ quả quít; đồng hồ đeo tay.', 'He checked his watch before class.'),
  ('wear', '/weə(r)/', 'Sự mang; sự dùng; sự mặc.', 'She bought some new autumn wear today.'),
  ('weather', '/ˈweðə(r)/', 'Thời tiết, tiết trời.', 'The weather is very sunny today.'),
  ('website', '/ˈwebsaɪt/', 'Trang web, trang thông tin điện tử.', 'You can find more information about our services on the official website.'),
  ('week', '/wiːk/', 'tuần: khoảng thời gian bằng bảy ngày', 'The week has seven days.'),
  ('weekend', '/ˌwiːkˈend/', 'Cuối tuần (thứ bảy và chủ nhật).', 'We spent the weekend at home.'),
  ('wife', '/waɪf/', 'Vợ.', 'She is a very kind and loving wife to him.'),
  ('wine', '/ˈwɑɪn/', 'Rượu vang; rượu.', 'She poured a glass of red wine for dinner.'),
  ('winter', '/ˈwɪntə(r)/', 'Mùa đông.', 'The lake is very beautiful in winter.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A1 · Bộ 09', 'A1', 'Nền tảng A1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A1' AND TenBo = 'Từ vựng cốt lõi CEFR A1 · Bộ 09' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('woman', '/ˈwʊmən/', 'Đàn bà, phụ nữ.', 'She is a single woman living alone.'),
  ('word', '/ˈwɜːd/', 'Từ.', 'Do not translate every sentence word for word.'),
  ('worker', '/ˈwɜːkə(r)/', 'người lao động, người làm việc.', 'Each worker wore a bright safety vest.'),
  ('world', '/wɜːld/', 'Thế giới, hoàn cầu, địa cầu.', 'He dreams of traveling around the world someday.'),
  ('write', '/raɪt/', 'Viết.', 'Please write your name on this paper.'),
  ('writer', '/ˈraɪtə(r)/', 'Nhà văn; tác giả; tác gia', 'The writer finished a new book.'),
  ('writing', '/ˈraɪtɪŋ/', 'Sự viết, sự viết tay, sự viết lách.', 'She spent all afternoon busy in writing her novel.'),
  ('year', '/jɪə(r)/', 'Năm.', 'We moved to this city in the year 2010.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Apply and Interviewing', 'A2', 'Apply and Interviewing', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Apply and Interviewing' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('ability', '/ə''biliti/', 'Năng lực, khả năng, tài năng', 'The designer''s ability was obvious from her porfolio. — Năng lực của người thiết kế đã rõ ràng từ cặp hồ sơ (thiết kế) của cô ta.'),
  ('apply', '/ə''plai/', 'Nộp, ứng tuyển', 'The college graduate applied for three jobs and received three offers. — Người tốt nghiệp cao đẳng đã xin việc ở 3 nơi và nhận được 3 lời mời chào.'),
  ('background', '/''bækgraund/', 'Kiến thức, kinh nghiệm', 'Your background in the publishing industry is a definite asset for this job. — Kiến thức của anh trong công nghiệp xuất bản là một vốn quý rõ ràng cho công việc này.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Business Planning', 'A2', 'Business Planning', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Business Planning' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('avoid', '/ə''vɔid/', 'Tránh, tránh khỏi; hủy bỏ, bác bỏ', 'To avoid going out of business, owners should prepare a proper business plan. — Nhằm tránh lụn bại việc làm ăn, những người chủ nên chuẩn bị một kế hoạch kinh doanh phù hợp.'),
  ('develop', '/di''veləp/', 'Phát triển', 'This job can give you an opportunity to develop new skills. — Công việc này có thể cho bạn cơ hội phát triển các kỹ năng mới.'),
  ('gather', '/''gæðə/', 'Tập hợp, tụ thập, thu thập; kết luận, suy ra', 'We gathered information for our plan from many sources. — Chúng tôi thu thập thông tin cho bản kế hoạch của mình từ nhiều nguồn.'),
  ('offer', '/''ɔfə/', 'Đề xuất, đề nghị, chào mời, chào hàng', 'Devon accepted our offer to write the business plan. — Devon đã chuấp thuận đề nghị của chúng tôi để viết một bản kế hoạch kinh doanh.'),
  ('strategy', '/ˈstrætədʒi/', 'Chiến lược, sự vạch kế hoạch hành động', 'A business plan is a strategy for running a business and avoiding problems. — Một kế hoạch kinh doanh là một chiến lược để vận hành công việc và tránh các rắc rối.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Doctor''s Office', 'A2', 'Doctor''s Office', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Doctor''s Office' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('appointment', '/ə''pɔintmənt/', 'Cuộc hẹn, sự hẹn gặp', 'I''ve got a dentist appointment at 3 o''clock. — Tôi đã có một cuộc hẹn với nha sĩ lúc 03:00.'),
  ('instrument', '/''instrumənt/', 'Dụng cụ, công cụ', 'The senior physician carried his instruments in a black leather bag. — Người thầy thuốc thâm niên mang những dụng cụ của mình trong một cái túi da màu đen.'),
  ('manage', '/''mænidʤ/', 'Quán lý, điều hành', 'I managed to pass the exams. — Tôi đã xoay sở vượt qua được các kỳ thi.'),
  ('prevent', '/prɪˈvent/', 'Ngăn ngừa, phòng ngừa', 'This vaccine can prevent having some common childhood diseases. — Loại vắc-xin này có thể phòng ngừa một số loại bệnh thường gặp ở trẻ nhỏ.'),
  ('refer', '/ri''fə:/', 'Quy vào, nói đến', 'As soon as Agnes referred to the failed treatment, everyone''s mood soured. — Ngay khi Agnes quy cho việc thất bại là do điều trị, tâm trạng của mọi người đã tỏ ra cáu kỉnh.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Eating Out', 'A2', 'Eating Out', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Eating Out' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('complete', '/kəmˈpliːt/', 'Hoàn thành', 'We ordered some dessert to complete our meal. — Chúng tôi gọi một ít món tráng miệng để trọn vẹn bữa ăn của mình.'),
  ('predict', '/prɪˈdɪkt/', 'Dự báo, dự đoán trước', 'He predicts that the trend will continue. — Anh ta dự đoán rằng xu hướng này sẽ tiếp tục.'),
  ('remind', '/rɪˈmaɪnd/', 'Nhắc nhở', 'He is so hard-working that he has never been reminded of homework. — Anh ấy chăm chỉ đến nỗi anh ấy không bao giờ bị nhắc nhở về việc làm bài tập về nhà.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · General Travel', 'A2', 'General Travel', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · General Travel' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('agent', '/ˈeɪdʒənt/', 'Đại lý', 'A travel agent can usually find you the best deals on tickets and hotels. — Đại lý du lịch thường có thể tìm cho bạn những giao dịch tốt nhất vè vé và khách sạn.'),
  ('blanket', '/ˈblæŋkɪt/', 'Phủ lên', 'The snow blanketed the windshield making it difficult to see the roads. — Tuyết bao phủ kính chắn gió, khiến cho việc nhìn thấy đường sá rất khó.'),
  ('delay', '/di''lei/', 'Trì hoãn, hoãn lại', 'He delayed telling her the news, waiting for the right moment. — Anh trì hoãn nói cho cô ấy tin, chờ đợi đúng thời điểm.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Health', 'A2', 'Health', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Health' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('allow', '/ə''lau/', 'Cho phép, chấp nhận', 'My insurance does not allow choosing my own hospital. — Hợp đồng bảo hiểm của tôi không cho lựa chọn bệnh viện theo ý riêng của tôi.'),
  ('concern', '/kənˈsɜːn/', 'Mối quan tâm, lo lắng', 'Whenever I have health concerns, I call my doctor. — Hễ khi nào tôi có lo ngại về sức khỏe, tôi gọi cho bác sĩ của mình.'),
  ('suit', '/sju:t/', 'Phù hợp với, thích hợp với', 'I have finally found a health plan that suits my needs. — Rốt cuộc thì tôi đã tìm ra một dự án chăm sóc sức khỏe (mà) phù hợp với nhu cầu của tôi.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Hotels', 'A2', 'Hotels', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Hotels' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('advanced', '/ədˈvɑːnst/', 'Tiên tiến', 'Since the hotel installed an advanced computer system, all operations have been functioning more smoothly. — Bởi vì khách sạn đã lắp đặt một hệ thống máy tính tiên tiến, mọi hoạt động đang được vận hành trơn tru.'),
  ('chain', '/tʃein/', 'Dây xích, chuỗi', 'Budget-priced hotel chains have made a huge impact in the industry. — Chuỗi khách sạn giá rẻ đã tạo ra một tác động to lớn cho nền công nghiệp.'),
  ('expect', '/ɪkˈspekt/', 'Mong đợi', 'She expects to see her new baby girl. — Cô ấy mong đợi được gặp con gái bé nhỏ của cô.'),
  ('rate', '/reɪt/', 'Mức giá, tỉ lệ', 'The sign in the lobby lists the seasonal rates. — Biển hiệu ở trong hành lang liệt kê các mức giá theo từng mùa.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Marketing', 'A2', 'Marketing', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Marketing' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('compare', '/kəm''peə/', 'So sánh', 'Some parents want to compare their children with others’. — Nhiều bậc cha mẹ thích so sánh con của họ với con của người khác.'),
  ('competition', '/,kɔmpi''tiʃn/', 'Cuộc thi', 'Which team do you think will win that tug of war competition? — Bạn nghĩ đội nào sẽ thắng cuộc thi kéo co đó?'),
  ('inspiration', '/,inspə''reiʃn/', 'Cảm hứng', 'Nature is a source of inspiration for inventors. — Thiên nhiên là nguồn cảm hứng cho các nhà phát minh.'),
  ('market', '/''mɑ:kit/', 'Thị trường, chợ, nơi mua bán sản phẩm...', 'My mother goes to the market every morning. — Mẹ tôi đi vào chợ mỗi buổi sáng.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Movies', 'A2', 'Movies', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Movies' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('continue', '/kənˈtɪnjuː/', 'Tiếp tục, duy trì', 'He continued to ignore everything I was saying. — Anh ta tiếp tục bỏ qua tất cả những gì tôi nói.'),
  ('description', '/dis''kripʃn/', '‹sự› diễn tả, mô tả; diện mạo, hình dạng', 'This is the description of our new house. — Đây là mô tả của ngôi nhà mới của chúng tôi.'),
  ('entertainment', '/,entə''teinmənt/', '‹sự› giải trí, tiêu khiển', 'There was not entertainment for children of guests at the hotel. — Không có trò giải trí nào cho những vị khách trẻ em ở khách sạn.'),
  ('influence', '/ˈɪnfluəns/', 'Ảnh hưởng', 'My father was the biggest influence on my character. — Bố tôi là người ảnh hưởng lớn nhất tới tính cách tôi.'),
  ('range', '/reɪndʒ/', 'Phạm vi', 'The range of the director''s vision is impressive. — Tầm nhìn của đạo diễn là đầy ấn tượng.'),
  ('release', '/rɪˈliːs/', 'Phát hành', 'She is trying to release her album as planned. — Cô ấy đang cố gắng để phát hành đĩa nhạc của mình như đã dự định.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Museums', 'A2', 'Museums', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Museums' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('museum', '/mju:''ziːəm/', 'Viện bảo tàng', 'We can walk to the museum. It’s not far from here. — Chúng ta có thể đi bộ tới viện bảo tàng, nó cách đây không xa lắm.'),
  ('admire', '/ədˈmaɪə(r)/', 'Ngưỡng mộ', 'What she did makes me admire her greatly. — Những gì cô ấy làm khiến tôi rất ngưỡng mộ cô ấy.'),
  ('express', '/iks''pres/', 'Biểu lộ, diễn đạt', 'The photograph expresses a range of emotions. — Bức ảnh biểu lộ đủ loại cảm xúc.'),
  ('fashion', '/ˈfæʃn/', 'Thời trang, mốt', 'The museum''s classical architecture has never gone out of fashion. — Kiến trúc cổ điển của viện bảo tàng không bao giờ lỗi thời.'),
  ('leisure', '/ˈliːʒər/', 'Thời gian nhàn rỗi', 'We can go to the permanent collection at our leisure. — Chúng tôi có thể đi góp nhặt/sưu tập thường xuyên vào lúc chúng tôi rảnh rỗi.'),
  ('schedule', '/ˈskedʒuːl/', 'Chương trình, lịch trình', 'The TV schedules are filled with interesting films. — Lịch trình trên TV toàn là những phim hấp dẫn.'),
  ('significant', '/sig''nifikənt/', 'Có tầm quan trọng, đáng kể', 'There has been a significant increase in the number of women students in recent years. — Số lượng sinh viên nữ đã tăng đáng kể trong những năm gần đây.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Pharmacy', 'A2', 'Pharmacy', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Pharmacy' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('control', '/kən''troul/', 'Điều khiển, chỉ đạo', 'His every action is controlled by the manager. — Mọi hành động của anh ta đều do giám đốc chỉ đạo.'),
  ('convenient', '/kənˈviːniənt/', 'Thuận tiện', 'Living here is so convenient – everything I need is just 5 minutes away. — Sống ở đây thật thuận tiện – mọi thứ mình cần chỉ cách 5 phút.'),
  ('sample', '/ˈsæmpl/', 'Mẫu, mẫu vật', 'It is necessary to give the students some samples. — Việc cung cấp cho sinh viên một số mẫu là cần thiết.'),
  ('sense', '/sens/', 'Giác quan, tri giác, cảm giác', 'How many senses do you have? — Bạn có bao nhiêu giác quan?')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Product Development', 'A2', 'Product Development', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Product Development' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('anxious', '/''æɳkʃəs/', 'Lo lắng, băn khoăn', 'He seemed anxious about the meeting. — Anh ta có vẻ lo lắng về cuộc họp.'),
  ('logical', '/ˈlɒdʒɪk(ə)l/', 'Có lô-gic, hợp lý', 'Your argument is not logical at all. — Lập luận của bạn là không hợp lý ở tất cả.'),
  ('research', '/ri''sə:tʃ/', 'Nghiên cứu', 'They''re researching into ways of improving people''s diet. — Họ đang nghiên cứu về cách cải thiện chế độ ăn uống của người dân.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Shopping', 'A2', 'Shopping', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Shopping' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('bargain', '/bɑːɡən/', 'Món hời, cơ hội tốt (buôn bán)', 'Lois compared the sweaters carefully to determine which was a better bargain. — Lois so sánh cẩn thận những chiếc áo len để xác định cái nào là món hời hơn.'),
  ('behaviour', '/bi''heivjə/', 'Thái độ, hành vi, cách cư xử, cách đối xử, cách ăn ở', 'Suspicious behaviour in a department store will draw the attention of the security guards. — Thái độ khả nghi ở trong cửa hàng bách hóa sẽ thu hút sự chú ý của nhân viên an ninh.'),
  ('explore', '/iks''plɔ:/', 'Khảo sát, thăm dò, khám phá', 'Reading history books is like exploring the past. — Đọc cuốn sách lịch sử là như khám phá quá khứ.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Theater', 'A2', 'Theater', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Theater' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('audience', '/ˈɔːdiəns/', 'Khán giả', 'Millions of audiences all over the world enjoy this programme. — Hàng triệu khán giả trên toàn thế giới yêu thích chương trình này.'),
  ('creative', '/kriˈeɪtɪv/', 'Sáng tạo', 'You are so creative! I have never seen any pictures like this before. — Cậu thật là sáng tạo! Tớ chưa bao giờ nhìn thấy bức tranh nào như này trước đây cả.'),
  ('experience', '/ɪkˈspɪriəns/', 'Kinh nghiệm', 'Do you have any experience in teaching children? — Bạn có kinh nghiệm dạy trẻ con không?'),
  ('perform', '/pəˈfɔːm/', 'Biểu diễn, trình diễn', 'A water puppet show is performed in a pool. — Chương trình múa rối nước được biểu diễn trong một cái bể nước.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Trains', 'A2', 'Trains', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Trains' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('fare', '/feə/', 'Tiền vé', 'Pay your fare at the ticket office and you will get a ticket to board the train. — Thanh toán cước phí của anh tại phòng vé và anh sẽ nhận được một vé lên tàu.'),
  ('operate', '/''ɔpəreit/', 'Vận hành, làm cho hoạt động', 'The train only operates in this area at the height of the tourist season. — Xe lửa chỉ chạy trong khu vực này vào lúc cao điểm của mùa du lịch.'),
  ('remote', '/rɪˈməʊt/', 'Xa xôi, hẻo lánh', 'We took the train out of the city and found a remote hotel in the country for the weekend. — Chúng tôi đón xe lửa ra khỏi thành phố và tìm một khách sạn cách biệt ở miền quê vào dịp cuối tuần.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Từ vựng mở rộng', 'A2', 'Tổng hợp TOEIC', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Từ vựng mở rộng' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('retire', '/ri''taiə/', 'Nghỉ hưu', 'She was forced to retire early from teaching because of ill health. — Cô bị buộc phải nghỉ hưu sớm trong việc giảng dạy vì lý do sức khỏe.'),
  ('raise', '/reiz/', 'Nâng lên, đưa lên', 'The government plans to raise taxes. — Chính phủ đang có kế hoạch tăng mức thuế.'),
  ('condition', '/kənˈdɪʃən/', 'Điều kiện, tình trạng', 'Except for some minor repairs, the building is in very good condition. — Trừ một vài tu chữa nhỏ, tòa nhà đang ở trong tình trạng rất tốt.'),
  ('brand', '/brænd/', 'Nhãn hiệu, nhãn hàng, chi nhánh', 'All brands of aspirin are the same. — Mọi nhãn hiệu về thuốc giảm đau aspirin là như nhau.'),
  ('physically', '/ˈfɪzɪkli /', 'Về thân thể, thể chất', 'The computer screen is making her physically sick. — Màn hình máy tính khiến cho cô ta khó chịu về mặt thể chất.'),
  ('success', '/sək''ses/', '‹sự/người› thành công, thành đạt, thắng lợi', 'The director''s success came after years of hiring the right people at the right time. — Thành công của giám đốc đã đến sau hàng năm trời thuê đúng người vào đúng thời điểm.'),
  ('training', '/''treiniɳ/', '‹sự› rèn luyện, tập luyện, huấn luyện, dạy dỗ, đào tạo', 'The new hire received such good training that, within a week, she was as productive as the other workers. — Người nhân viên mới nhận được sự huấn luyện tốt đến nỗi, trong vòng một tuần, cô đã có năng suất như là các công nhân khác.'),
  ('smooth', '/smu:ð/', 'Hòa nhã, lễ độ', 'Her smooth manner won her the appreciation of the manager but not her colleagues. — Thái độ hòa nhã của cô ta đã thu được sự đánh giá cao của giám đốc, nhưng không (thu phục) được đồng nghiệp.'),
  ('source', '/sɔ:s/', 'Nguồn, nguồn gốc', 'He got this information from different sources. — Anh ta nhận được thông tin này từ các nguồn khác nhau.'),
  ('contact', '/ˈkɒntækt/', 'Tiếp xúc, liên hệ', 'Manuel contacted at least a dozen car rental agencies to get the best deal. — Manuel đã tiếp xúc với ít nhất một tá đại lý đại lý cho thuê xe để được giao dịch tốt nhất.'),
  ('concentrate', '/''kɔnsentreit/', 'Tập trung', 'I can’t concentrate because it’s very noisy. — Tớ không thể tập trung được vì quá ồn.'),
  ('out of', '/aʊt əv/', 'Hết, không còn', 'The presenter ran out of time before he reached his conclusion. — Người dẫn chương trình đã hết thời gian trước khi anh ta đi đến kết luận.'),
  ('method', '/ˈmeθəd/', 'Phương pháp, cách thức', 'Gloria perfected a simple method for making croissants. — Gloria đã hoàn thành một phương pháp đơn giản để làm bánh sừng bò.'),
  ('draw', '/drɔ:/', 'Thu hút, lôi cuốn', 'Matthew was drawn to a career in cooking. — Matthew đã bị lôi cuốn với công việc nấu ăn.'),
  ('display', '/dis''plei/', 'Hiển thị, trình bày', 'The accounting program displays a current balance when opened. — Chương trình kế toán hiển thị một con số cân bằng thu chi khi mở (chương trình đó) ra.'),
  ('search', '/sə:tʃ/', 'Cuộc tìm kiếm, thăm dò', 'Our search of the database produced very little information. — Việc tìm kiếm trong cơ sở dữ liệu của chúng tôi đã đem lại rất ít thông tin.'),
  ('association', '/ə,sousi''eiʃn/', 'Hội, hiệp hội', 'I know that ASEAN stands for the Association of Southeast Asian Nations. — Tôi biết rằng ASEAN là viết tắt của Hiệp Hội Các Nước Đông Nam Á.'),
  ('position', '/pəˈzɪʃn/', 'Vị trí', 'I''m writing to apply for the position of a volunteer guide. — Tôi viết thư để ứng tuyển vị trí hướng dẫn viên tình nguyện.'),
  ('regularly', '/ˈreɡjələli/', 'Thường xuyên', 'Doing physical exercise regularly will make you healthy. — Tập thể dục thường xuyên sẽ làm cho bạn khỏe mạnh.'),
  ('impact', '/ˈɪmpakt/', 'Sự tác động mạnh, ảnh hưởng mạnh', 'The story of the presidential scandal had a huge impact on the public. — Bài báo về vụ bê bối của tổng thống đã có tác động to lớn đến công chúng.'),
  ('admit', '/ədˈmɪt/', 'Thừa nhận, cho vào', 'She admits being strict with her children. — Cô ấy thừa nhận đã nghiêm khắc với con cái.'),
  ('statement', '/''steitmənt/', 'Sự trình bày, bản kê', 'My bank sends me monthly statement. — Ngân hàng gởi cho tôi bản trình bày vào mỗi tháng.'),
  ('mention', '/''menʃn/', 'Nói đến, đề cập đếm, đề xuất', 'You should mention in the letter that we can arrange for mailing the brochures as well as printing them. — Anh nên đề cập trong thư rằng chúng ta có thể thu xếp gửi (thư) tờ bướm cũng như là in ấn chúng.'),
  ('impress', '/ɪmˈpres/', 'Gây ấn tượng, để lại ấn tượng', 'She was really impressed by the beauty of the city at night. — Cô ấy đã thực sự bị ấn tượng bởi vẻ đẹp của thành phố về đêm.'),
  ('situation', '/,sitju''eiʃn/', 'Tình hình, vị thế', 'The airline suggested I check with the State Department regarding the political situation in the country I''m flying to. — Hãng hàng không đã đề nghị tôi kiểm tra với Bộ Ngoại giao Mỹ về tình hình chính trị ở quốc gia mà tôi đang bay đến.'),
  ('system', '/ˈsɪstəm/', 'Hệ thống, chế độ', 'The airline system covers the entire world with flights. — Hệ thống hàng không trải ra/bao trùm toàn bộ thế giới bằng các chuyến bay.'),
  ('customer', '/''kʌstəmə/', 'Khách hàng (người mua hàng hóa hoặc dịch vụ)', 'Let''s make sure all invoices sent to customers are kept in alphabetical order. — Chúng ta phải chắc rằng mọi hóa đơn gửi cho khách hàng được giữ theo thứ tự ABC.'),
  ('mistake', '/mis''teik/', 'Lỗi, sai, nhầm', 'I made a mistake in adding up your bill and we overcharged you twenty dollars. — Tôi đã nhầm lẫn khi tính tổng hóa đơn của anh và chúng tôi đã tính quá của anh 20 đô-la.'),
  ('prefer', '/prɪˈfɜ:r/', 'Thích hơn', 'I prefer reading a book to watching TV. — Tôi thích đọc sách hơn xem TV.'),
  ('replace', '/ri''pleis/', 'Thay thế', 'My father replaced the old plug with a new one. — Ba tôi thay thế cái nắp cũ bằng cái mới.'),
  ('software', '/ˈsɒftweə(r)/', 'Phần mềm, chương trình máy tính', 'Many computers come pre-loaded with software. — Nhiều máy tính đã có sẵn phần mềm.'),
  ('accept', '/ək''sept/', 'Nhận, chấp nhận', 'She accepts the gift with a big smile, and thanks her boyfriend several times. — Cô ấy chấp nhận món quà với nụ cười lớn và cảm ơn bạn trai nhiều lần.'),
  ('attitude', '/''ætitju:d/', 'Thái độ', 'Each person has his or her own attitude towards life. — Mỗi người có thái độ sống riêng.'),
  ('return', '/ri''tə:n/', 'Tiền lãi, tiền lời', 'Some investors are satisfied with a 15 percent return, while others want to see a much larger return. — Một số nhà đầu tư hài lòng với một khoản lãi 15%, trong khi những người khác thì muốn thấy mức lãi nhiều hơn.'),
  ('establish', '/is''tæbliʃ/', 'Thành lập, thiết lập', 'This company was established in 2010. — Công ty này được thành lập vào năm 2010.'),
  ('specific', '/spəˈsɪfɪk/', 'Cụ thể, rõ ràng, rành mạch', 'The customer''s specific complaint was not addressed in his e-mail. — Khiếu nại cụ thể của khách hàng đã không được giải quyết trong Email gửi anh ấy.'),
  ('detail', '/''di:teil/', 'Chi tiết, tỉ mỉ', 'Give me more details of the plan. — Hãy cho tôi biết thêm chi tiết của kế hoạch.'),
  ('target', '/''tɑ:git/', 'Mục tiêu, mục đích', 'The airport terminal was the target of a bomb. — Trạm đến sân bay là mục tiêu của quả bom.'),
  ('familiar', '/fə''miljə/', 'Quen thuộc, thông thường', 'It''s nice to see some familiar items on the menu. — Thật là hay khi thấy vài món ăn quen thuộc trong thực đơn.'),
  ('automatically', '/ˌɔːtəˈmætɪkli/', '‹một cách› tự động', 'The door opens automatically. — Cửa mở một cách tự động.'),
  ('disturb', '/dis''tə:b/', 'Quấy rầy, làm phiền', 'Let''s see how many products we can count in advance of inventory so we disturb fewer customers. — Hãy xem có bao nhiêu sản phẩm chúng ta có thể đếm trước khi kiểm kê để cho chúng ta làm phiền khách hàng ít hơn.'),
  ('value', '/''vælju:/', 'Đánh giá, định giá', 'The expert valued the text at $7,000. — Chuyên gia đã định giá nguyên bản/cuốn sách là 7 ngàn đô-la.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC A2 · Warranties', 'A2', 'Warranties', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC A2 · Warranties' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('consequence', '/''kɔnsikwəns/', 'Kết quả, hậu quả, hệ quả; tầm quan trọng, tính trọng đại', 'As a consequence of not having seen a dentist for several years, Lydia had several cavities. — Hậu quả của việc không đi khám nha sĩ trong vài năm, Lydia đã bị vài răng sâu.'),
  ('consider', '/kən''sidə/', 'Xem như', 'You shouldn''t consider marrying a man for his money. — Bạn không nên nghĩ rằng lấy một người đàn ông vì tiền của anh ta.'),
  ('promise', '/ˈprɒmɪs/', 'Hứa hẹn', 'Please promise not to tell anyone! — Xin hãy hứa là không nói với ai!')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 1 · Mô tả tranh (A2)', 'A2', 'TOEIC Part 1 · Mô tả tranh', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC Part 1 · Mô tả tranh (A2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Column', '/ˈkɒləm/', 'Cột', 'A great column of smoke — Một cột khói lớn'),
  ('Container', '/kənˈteɪnə/', 'Công-te-nơ, thùng đựng hàng', 'The cakes will keep for up to two weeks if — kept in an airtight container — Những chiếc bánh sẽ được bảo quản tới 2 — tuần nếu được giữ trong những thùng hàng — kín gió'),
  ('Cord', '/kɔːd/', 'Dây thừng', 'Her feet were tied with cord — Chân cô ấy bị trói bởi dây thừng'),
  ('Crate', '/kreɪt/', 'Sọt', 'He is carrying a crate of bananas — Anh ấy đang bê một sọt chuối'),
  ('Handrall', '/ˈhandreɪl/', 'Lan can, tay vịn (ở cầu thang)', 'I once fell and pulled the handrail off the — wall — Tôi đã từng té và kéo bật cái tay vịn ra khỏi — tường.'),
  ('Lean against', '/liːn əˈɡɛnst/', 'Dựa vào, tựa vào', 'The man is leaning against the wall — Người đàn ông đang ngồi dựa vào tường'),
  ('On display', '/dɪˈspleɪ/', 'Trưng bày', 'Many books are on display — Rất nhiều sách đang được trưng bày'),
  ('Path', '/pɑːθ/', 'Con đường mòn', 'He continues to walk along the small path — Anh ấy tiếp tục đi theo con đường mòn nhỏ.'),
  ('Potted plant', '/ˈpɒtɪd plɑːnt/', 'Cây trồng trong chậu', 'She asked me how to grow a potted plant — Cô ấy hỏi tôi làm thế nào để trồng được cây — trong chậu'),
  ('Power outlet', '/ˈpaʊə ˈaʊtlɛt/', 'Ổ cắm điện', 'Before travelling aboard, you need to check — the type of power outlet — Trước khi du lịch nước ngoài, bạn nên kiểm — tra loại ổ cắm sử dụng ở nước đó.'),
  ('rake A into piles', '/reik ''intu paɪl/', 'Cào (cái gì) thành đống', 'Jane is raking leaves into piles at the back — yard — Jane đang cào lá rụng thành một đống sau — sân nhà'),
  ('Side by side', '/sʌɪd bʌɪ sʌɪd/', 'Cạnh nhau, kề nhau', 'I''m reading some side by side paragraphs — Tôi đang đọc một số đoạn văn liền nhau'),
  ('Slide', '/slʌɪd/', 'Trượt, lướt', 'Lets things slide — Hãy để mọi thứ trôi qua đi'),
  ('Stairway', '/ˈstɛːweɪ/', 'Cầu thang bộ', 'Take the stairway in case of emergency — Dùng thang bộ trong trường hợp khẩn cấp'),
  ('Traffic light', '/ˈtrafɪk lʌɪt/', 'Đèn giao thông', 'When the traffic light turns red, we need to — stop — Khi đèn giao thông chuyển sang màu đỏ, — chúng ta phải dừng xe lại'),
  ('Under construction', '/ˈʌndə kənˈstrʌkʃ(ə)n/', 'Đang thi công', 'The new school is now under construction. — Ngôi trường mới đang được xây dựng'),
  ('Workstation', '/ˈwəːksteɪʃ(ə)n/', 'Máy tính làm việc', 'The network includes everything from — workstations to super computers — Hệ thống bao gồm mọi thứ từ máy tính làm — việc tới siêu máy tính'),
  ('Be seated at', '/bi ˈsiːtɪd at/', 'Được ngồi tại', 'You are arranged to be seated at the font — row — Bạn được xếp để được ngồi ở hàng đầu'),
  ('Close up', '/klouz Λp/', 'Sát lại (gần nhau)', 'They begin to close up to each other after — being akward at first — Họ bắt đầu sát lại gần nhau hơn sau những — ngại ngùng đầu tiên'),
  ('Construction site', '/kən''strʌkʃn sait/', 'Công trường xây dựng', 'The notice provides a few construction site — safety tips for workers — Bảng thông báo cung cấp một vài thông tin — về an toàn tại công trường xây dựng cho — công nhân.'),
  ('Drawer', '/´drɔ:ə/', 'Ngăn kéo', 'She took a bag from inside a drawer in the — desk next to the bookshelves — Cô ấy đã lấy cái túi từ trong ngăn kéo bàn — kế bên kệ sách'),
  ('Fence', '/fens/', 'Hàng rào', 'The garden is surrounded by a wire fence — Khu vườn được bao quanh bởi một hàng — rào dây thép'),
  ('Fix', '/fiks/', 'Sửa chữa', 'My dad is fixing my bycicle — Bố tôi đàn sửa xe đạp cho tôi'),
  ('In the shade', '/ɪn ðə ʃeid/', 'Trong bóng tối', 'She''s sitting in the shade of the tree — Cô ấy đang ngồi dưới bóng cây'),
  ('Material', '/mə´tiəriəl/', 'Nguyên liệu, vật liệu', 'Raw materials are stored in the warehouse — Nguyên liệu thô đang được bảo quản trong — nhà kho'),
  ('Pull open', '/pul ''oupən/', 'Đẩy ra để mở', 'She pulled the drawer open — Cô ấy đã đẩy cái ngăn kéo mở ra'),
  ('Railing', '/´reiliη/', 'Rào chắn', 'I stood at the railings that overlook the sea — at Brighton this afternoon — Tôi đã đứng cạnh hàng rào hướng ra biển ở — Brighton hồi chiều nay'),
  ('Steps', '/stɛp/', 'Bước, giai đoạn', 'I''ll explain it to you step by step — Tôi sẽ giải thích cho bạn từng bước từng — bước một'),
  ('Take off', '/teɪk ɒf/', '(Máy bay) cất cánh', 'The airplane has taken off for 20 mins — Máy bay đã cất cánh được 20 phút'),
  ('Walkway', '/''wɔ:kwei/', 'Lối đi bộ', 'We walk along the walkway through the — garden — Chúng tôi đi trên lối đi xuyên qua khu vườn'),
  ('Arrange jewerly', '/əˈreɪn(d)ʒ ''dʤu:əlri/', 'Sắp xếp nữ trang', 'She arranges her jewerly in order to be — easy to find one when she needs — Cô ấy luôn luôn sắp xếp nữ trang để mỗi — lần cần sử dụng sẽ tìm thấy một cách dễ — dàng'),
  ('Branch', '/brɑ:nt∫/', 'Chi nhánh', 'He went to work at our Birmingham branch — Anh ấy đã đến làm việc tại chi nhánh — Birmingham của chúng tôi'),
  ('Clear', '/klɪər/', 'Sạch sẽ Rõ ràng, dễ hiểu', 'She speaks slowly in order to make sure — that everyone can keep track with the — meeting — Cô ấy nói chậm để chắc chắn rằng mọi — người đều theo kịp với hội nghị'),
  ('Display rack', '/dɪˈspleɪ ræk/', 'Kệ trưng bày', 'Our latest closet are all on the display racks — Bộ sưu tập mới nhất của chúng tôi đều ở — trên kệ trưng bày'),
  ('Entrance', '/''entrəns/', 'Cửa đi vào, lối vào', 'I''m standing in front of the North entrance of — the Ben Thanh Market — Tôi đang đứng tại ở vào Bắc của chợ Bến — Thành'),
  ('Flowerpot', '/ˈflaʊəpɒt/', 'Chậu hoa', 'Jane gave me a small beautiful flowerpot — Jane tặng tôi một chậu hoa nhỏ rất xinh — đẹp'),
  ('Hanger', '/´hæηgə/', 'Cái móc', 'Buy some fresh new hangers, and hang all — your skirts and pants — Mua một số cái móc mới và trao hết váy và — quần của bạn lên đi.'),
  ('Lock out a window', '/luk aut ei ''windəʊ/', 'Nhìn ra cửa sổ', 'He is looking out a window on the 11th floor — of the building — Anh ấy nhìn ra cửa sổ từ tầng 11 của tòa — nhà'),
  ('Organize', '/´ɔ:gə¸naiz/', 'Tổ chức', 'Social programmes are organized by the — school — Các hoạt động xã hội được tổ chức bởi — trường học'),
  ('Patio', '/´pa:tjou/', 'Hiên nhà, sân nhà', 'The dining room looks out to a small patio — Phòng ăn nhìn ra khoảng sân nhỏ trong — nhà'),
  ('Point at', '/pɔint ət/', 'Chỉ vào', 'Don''t point at me when we are talking — Đừng có chỉ vào tôi khi chúng ta đang nói — chuyện'),
  ('Put on', '/put on/', 'Mặc', 'Before she went outside, she put on a coat — to keep her warm — Trước khi ra ngoài, cô ấy mặc một chiếc áo — khoác dáng dài để giữ ấm'),
  ('Repair', '/rɪ''per/', 'Sửa', 'The bicycle is under repair — Chiếc xe đạp đang được sửa chữa'),
  ('Road sign', '/roʊd sain/', 'Biển báo giao thông', 'Pay attention to the road sign when driving — Hãy chú ý tới các biển báo giao thông khi — lái xe'),
  ('Search through', '/sə:t∫ θru:/', 'Tìm kiếm', 'I searched through my books for the — answer — Tôi tìm đáp án trong hết cả cuốn sách'),
  ('Security badge', '/siˈkiuəriti bæʤ/', 'Quân hàm', 'The police is putting on his security badge — Ngài cảnh sát đang đeo quân hàm của ông — ấy'),
  ('Shade', '/ʃeid/', 'Bóng, bóng tối', 'She''s sitting in the shade of the tree — Cô ấy đang ngồi dưới bóng cây'),
  ('Stairs', '/steəs/', 'Cầu thang', 'He comes up the stairs — Anh ấy đi lên cầu thang'),
  ('Try on', '/trɑɪ on/', 'Thử đồ', 'Let''s try on this shoes — Hãy đeo thử đôi giày này đi'),
  ('Be decorated with', '/´dekə¸reit/', 'Được trang trí với', 'The town was decorated with Christmas — lights — Con phố được trang trí với rất nhiều đèn — giáng sinh'),
  ('Be located', '/lə(ʊ)ˈkeɪtɪd/', 'Được đặt (ở đâu)', 'The hotel is located in the center of Saigon — Khách sạn được đặt ở trung tâm của Sài — Gòn'),
  ('Comb', '/kəʊm/', 'Cái lược Chải đầu', 'I quickly brushed my teeth and ran a comb — through my hair — Tôi nhanh chóng đánh răng và chải đầu'),
  ('Fold up', '/foʊld Λp/', 'Gấp lại, gập lại', 'I fold up the letter to make a right angle — Tôi gập đôi tờ giấy để tao thành một góc — vuông'),
  ('Greet one another', '/ɡriːt wʌn əˈnʌðər/', 'Chào người khác', 'The businessmen are greeting one another — by shaking hand — Những doanh nhân đang chào nhau bằng — cách bắt tay'),
  ('Load', '/loud/', '(n) vật nặng (v) chất, chở', 'The man is loading a car with cegment — Người đàn ông đang chất xi măng lên xe'),
  ('Plant', '/plænt/', '(n) thực vật (v) trồng', 'Plants need sunlight and water — Thực vật cần ánh sáng mặt trời và nước'),
  ('Pull', '/pul/', 'Kéo, giật', 'Pull to open — Kéo để mở cửa'),
  ('Stand in line', '/stænd ɪn lain/', 'Đứng thành hàng', 'Visitors please stand in line to buy tickets to — the waterpark — Quý khách vui lòng đứng thành hàng để — mua vé vào công viên nước'),
  ('Suitcase', '/´su:t¸keis/', 'Va li', 'Some carried a travelling bag, others — carried one or two suitcases in their hands — Vài người thì cầm túi xách du lịch, một số — người khác thì xách một hoặc hai cái va li — trên tay'),
  ('Turn on', '/´tə:n¸ɔn/', 'Mở, bật', 'Turn on the light please, it''s too dark! — Làm ơn bật đèn lên, tối quá!'),
  ('Be gathered', '/bi /', 'Tập hợp', 'My whole family is gathered once a month — Gia đình tôi tụ hội một tháng một lần'),
  ('Be moved into', '/bi mu:vd ''intu/', 'Chuyển vào', 'I have been moved into this residence for a — month — Tôi chuyển vào khu dân cư này được 1 — tháng rôi'),
  ('Be swept', '/swɛpt/', 'Được quét', 'The floor is swept once a day — Sàn nhà được quét 1 lần 1 ngày'),
  ('Bench', '/bentʃ/', 'Ghế dài', 'I spent the afternoon sitting on the bench in — the park, watching daily activities — happening around — Tôi dành cả chiều để ngồi trên ghế trong — công viên, nhìn ngắm các hoạt động — thường nhật'),
  ('Bicycle rack', '/´baisikl ræk/', 'Giá giữ xe đạp', 'Bicycle rack is used as a parking lot when — you want to walking around the park — Giá giữ xe đạp được dùng như một bãi đậu — xe khi bạn muốn đi bộ trong công viên'),
  ('Filling cabinet', '/ˈfaɪlɪŋ kæbɪnət/', 'Tủ đựng hồ sơ, tài liệu', 'Sam opened a drawer of filing cabinet — Sam mở một ngăn kéo trong tủ đựng tài — liệu ra'),
  ('In a circle', '/ɪn ei ''sə:kl/', 'Thành vòng tròn', 'Everyone please gathers in a circle — Mọi người hãy làm thành một vòng tròn nào'),
  ('Metal', '/''metl/', 'Kim loại', 'Diamond is the hardest metal know to man — Kim cương là kim loại cứng nhất mà con — người được biết'),
  ('Office furniture', '/''ɔfis ''fə:nitʃə/', 'Nội thất văn phòng', 'Our company is the most famoust supplier — for office funiture in this city — Công ty chúng tôi là nhà cung cấp nổi tiếng — về nội thất văn phòng ở thành phố này'),
  ('Pitcher', '/ˈpɪtʃər/', 'Bình đựng nước', 'She poured two glasses of iced tea from a — glass pitcher — Cô ấy rót hai ly trà đá từ một bình thủy tinh'),
  ('Put away', '/put ə''wei/', 'Bỏ đi', 'She has just put away some old clothes — Cô ấy mới bỏ đi vài chiếc quần áo cũ'),
  ('Set', '/set/', 'Đặt, để', 'Neil Amstrong is the first man to set foot on — the moon — Neil Amstrong là người đàn ông đầu tiên — đặt chân lên mặt trăng'),
  ('Shake hands', '/ʃeik hænd/', 'Bắt tay', 'Mr.Ken looked towards me, shaking my — hand in congratulations — Ngài Ken tìm tôi và bắt tay chúc mừng'),
  ('Stone wall', '/stoun wɔ:l/', 'Tường đá', 'The workers are building a stone wall — around the house — Những người công nhân đang xây tường — đá bao quanh ngôi nhà'),
  ('Wait in line', '/weit ɪn lain/', 'Đợi theo hàng', 'Please wait in line for your turn — Làm ơn hãy đợi theo hàng cho tới lượt của — bạn')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 2 · Hỏi & Đáp (A2)', 'A2', 'TOEIC Part 2 · Hỏi & Đáp', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC Part 2 · Hỏi & Đáp (A2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('A full day', '/ei ful dei/', 'Nguyên một ngày', 'I spent my full day taking part in voluntary — activity at school — Tôi dành nguyên một ngày tham gia hoạt — động tình nguyện ở trường'),
  ('A half day', '/ei hɑ:f dei/', 'Nửa ngày', 'I spent my haft day last weekend sleeping — Cuối tuần trước tôi dành cả nửa ngày để — ngủ'),
  ('Additional', '/ə´diʃənəl/', 'Thêm vào', 'We require additional information — Chúng tôi cần thêm một số thông tin'),
  ('Attendance sheet', '/ə´tendəns ʃi:t/', 'Danh sách tham dự', 'Please send the attendance sheet of the — annual meeting to the director before 3 pm — Hãy gửi danh sách tham dự buổi họp — thường niên đến giám đốc trước 3 giờ chiều — nay'),
  ('Break', '/breik/', 'Làm vỡ, làm gián đoạn', 'She was the only one to break the rules at — high school — Cô ấy là người duy nhất phá vỡ nội quy ở — trường'),
  ('Bullet-in board', '/ˈbʊlɪtɪn bɔ:d/', 'Bảng thông báo', 'She filled the bullet-in board with notices — and accouncements — Cô ấy dán những tờ thông báo vào bảng — thông báo'),
  ('Chef', '/ʃef/', 'Đầu bếp', 'The restaurant changed its chef quite — recently — Nhà hàng đã đổi đầu bếp gần đây'),
  ('Close by', '/klouz bai/', 'Gần với', 'The apartment is close by the city center — Căn hộ này gần với trung tâm thành phố'),
  ('Crowded', '/ˈkraʊdɪd/', 'Đông đúc', 'Saigon is becoming more and more — crowded — Sài Gòn đang trở nên ngày càng đông đúc'),
  ('Currency exchange office', '/''kʌrənsi iks´tʃeindʒ ''ɔfis/', 'Phòng chuyển đổi tiền tệ', 'We have to exchange money in the — currency exchange office before travelling — abroad — Chúng ta phải đổi tiền ở phòng chuyển đổi — tiền tệ trước khi du lịch nước ngoài'),
  ('Custom- made', '/kŭs′təm- mād′/', 'Sản xuất theo yêu cầu', 'Gucci''s custom-made shoes are for the VIP — costumer only — Giày đặt làm của hãng Gucci chỉ dành cho — các khách hàng VIP'),
  ('Department meeting', '/di''pɑ:tmənt ''mi:tiɳ/', 'Cuộc họp phòng ban', 'The R&D is addressing a department — meeting — Phòng R&D đang diễn ra một cuộc họp — phòng ban'),
  ('Fee', '/fi:/', 'Lệ phí', 'Tuition fees have now reached $9000 a — year — Học phí bây giờ đã đạt đến $9000 một năm'),
  ('Fill an order', '/fil æn ''ɔ:də/', 'Thực hiện đơn hàng', 'The company is struggling to fill $11 million — in back orders. — Công ty đang cố gắng thực hiện đơn hàng — trị giá 11 triệu USD'),
  ('Final draft', '/''fainl dra:ft/', 'Bản thảo cuối cùng', 'The final draft is due tomorrow. — Ngày mai phải nộp bản thảo cuối cùng'),
  ('Finish up', '/ˈfɪnɪʃ Λp/', 'Hoàn thành, làm xong', 'Finish up the assignment before deadline or — you will get a F — Hoàn thành bài tập trước hạn nếu không — bạn sẽ bị điểm F'),
  ('Floor plan', '/´flɔ:¸plæn/', 'Bản thiết kế tầng nhà', 'The floor plan draws the layout of rooms, — halls, toilets. Etc. on one floor of a building — Bản thiết kế tầng nhà vẽ ra bản mẫu chung — của các phòng, sảnh, nhà vệ sinh trong một — tầng của một tòa nhà'),
  ('Fragile', '/ˈfrædʒəl /', 'Dễ vỡ, mỏng manh', 'Be careful! Pragile stuffs inside — Cẩn thận. Đồ dễ vở ở trong thùng'),
  ('Immediate supervisor', '/i''mi:djət ´su:pə¸vaizə/', 'Giám sát trực tiếp', 'I''m her immediate supervisor during her — intern at our company — Tôi là người giám sát trực tiếp của cô ấy — trong thời gian cô ấy thực tập tại công ty'),
  ('In numerical order', '/ɪn nju:´merikl ''ɔ:də/', 'Theo thứ tự số', 'Patients have to wait in numerical order for — their turn — Bệnh nhân phải đợi theo thứ tự số để đến — lượt của họ'),
  ('Instructions', '/ɪn''strʌkʃn/', 'Hướng dẫn', 'There are many valuable instructions in this — user''s guide — Có rất nhiều hướng dẫn hữu ích cho người — dùng trong cuốn sách hướng dẫn này'),
  ('It''s time for', '/its taim fɔ:/', 'Đã đến lúc (làm gì)', 'It''s time for looking for a new job — Đã đến lúc tìm một công việc mới rồi'),
  ('Main entrance', '/mein ''entrəns/', 'Cửa trước', 'The main entrance opens directly into the — building''s lobby — Cổng chính trực tiếp dẫn tới sảnh của tòa — nhà'),
  ('Measureme nt', '/''məʤəmənt/', 'Sự đo lường, phép đo', 'She is taking the measurement of the walls — to have a new wallpapers — Cô ấy đang lấy kích thước của mấy bức — tường để dán giấy dán tường mới'),
  ('Missing', '/´misiη/', 'Thiếu', 'There is a spoon missing — Vẫn còn thiếu mất một cái thìa'),
  ('Not any longer', '/nɔt ''eni /', 'Không còn nữa', 'I couldn’t stand it any longer. I walked out — and didn’t go back. — Tôi đã không thể chịu đựng được nữa. Tôi — đã đi ra và không quay trở lại'),
  ('Notice', '/''nəƱtis/', 'Thông báo', 'She is named on the school'' notice board — as Student of the Month — Cô ấy được ghi tên trên bảng thông báo — của trường là Học sinh của tháng'),
  ('Office assistant', '/''ɔfis ə''sistənt/', 'Nhân viên văn phòng', 'Office assistant keeps work flowing in the — right direction — Một người nhân viên văn phòng phải giữ — luồng công việc đi theo một hướng chính — xác'),
  ('Press conference', '/pres ˈkɒnfərəns/', 'Họp báp', 'A well-planned, well-run press conference — can be the key to winning positive media — attention — Một buổi họp báo được chuẩn bị và diễn ra — tốt có thể là chìa khóa để thu hút sự chú ý — tích cực của truyền thông'),
  ('Price label', '/prais ''leɪbl/', 'Nhãn giá', 'Please check the price label that is written — in the bag. — Vui lòng xem nhãn giá được viết trên túi'),
  ('Receipt', '/ri´si:t/', 'Biên nhận', 'Always make sure you get a receipt — Luôn chắc chắn rằng bạn có biên nhận'),
  ('Reorganize', '/ri:´ɔ:gə¸naiz/', 'Sắp xếp lại', 'We have to reorganize the entire workload — Chúng ta phải sắp xếp lại toàn bộ khối — lượng công việc'),
  ('Revised', '/ri''vaizd/', 'Được sửa đổi', 'The lastest revised proposal has just been — sent to your email — Bản kiến nghị được sửa đổi gần nhất vừa — được gửi vào mail của bạn'),
  ('Standard- sized', '/''stændəd saizd/', 'Tiêu chuẩn hóa', 'All the products have just been standard- — sized — Tất cả sản phẩm vừa mới được tiêu chuẩn — hóa'),
  ('Take a picture', '/teik ei ''piktʃə/', 'Chụp hình', 'Let''s take a picture together — Hãy chụp hình cùng nhau nào'),
  ('Take a poll', '/teik ei poul/', 'Tiến hành một cuộc khảo sát', 'The gorvernment is taking a pucblic opinion — poll — Chính phủ đang tiến hành một cuộc khảo — sát dư luận dân chúng'),
  ('Trade show', '/treɪd ʃou/', 'Triển lãm thương mại', 'A trade show is organized so that — companies in a specific industry can display — their latest products and services — Triển lãm thương mại được tổ chức để các — công ty trong một nền công nghiệp cụ thể — có thể trưng bày các sản phẩm và dịch vụ — của họ'),
  ('Training session', '/''trainiŋ ''skedʒu:l/', 'Kỳ đào tạo', 'Each certificated candidate have to take — part in a traning session — Mỗi một ứng viên được nhận cần phải tham — dự vào kỳ đào tạo của công ty'),
  ('Upper floor', '/´ʌpə flɔ:/', 'Trên lầu', 'She''s on the upper floor — Nó đang ở trên lầu'),
  ('Used', '/ju:zd/', 'Đã dùng', 'Used clothings should be recycled — Quần áo cũ nên được tái chế'),
  ('View', '/vju:/', 'Phong cảnh, lượt xem', 'Taylor Swift''s Delicate MV has just reached — over 100 million views on Youtube — MV Delicate của Taylor Swift vừa đạt được — hơn 100 triệu lượt xem trên Youtube'),
  ('Actually', '/''æktjuəli/', 'Trên thực tế', 'We must pay attention to what young — people are actually doing — Chúng ta phải chú ý đến người trẻ hiện nay — đang thật sự làm gì'),
  ('Assistant', '/ə''sistənt/', 'Trợ lý', 'He has years of experience as an assistant — manager — Anh ấy có nhiều năm kinh nghiệm làm trợ lý — giám đốc'),
  ('Be served with', '/bi: sə:vd wɪð/', 'Được phục vụ', 'We arrived at the hotel and were served — with champagne and canapés. — Chúng tôi đến khách sạn và đã được phục — vụ sâm-panh và bánh mỳ nướng bơ'),
  ('KBudget', '/ˈbʌdʒɪt/', 'Ngân sách', 'They have a limited budget — Họ có ngân sách giới hạn'),
  ('Calendar', '/''kælində/', 'Lịch', 'According to the Chinese calendar, the 12 — months are divided into four seasons — Dựa theo lịch Trung Quốc, 12 tháng trong — năm được chia làm 4 mùa'),
  ('Close to', '/klouz tʊ/', 'Gần với', 'He is close to me — Anh ta gần với tôi'),
  ('Conference call', '/ˈkɒnfərəns kɔ:l/', 'Hội nghị qua điện thoại', 'He gathers all the managers to have a — conference call from Japan — Ông ấy tập hợp tất cả quản lý lại để tổ chức — một hội nghị qua điện thoại từ Nhật Bản'),
  ('Construction firm', '/kən''strʌkʃn ''fɜ:rm/', 'Công ty xây dựng', 'Kiewit is listed in the Top 10 construction — firms in the world — Kiewit được đưa vào danh sách top 10 — công ty xây dựng trên thế giới'),
  ('Contact list', '/ /', 'Danh sách liên lạc', 'Add me to your contact list — Thêm tôi vào danh sách liên lạc của bạn'),
  ('Copier', '/´kɔpiə/', 'Máy photocopy', 'As I had limited time to use a copier, I made — a copy of papers that I may want to use, — just in case — Vì thời gian sử dụng máy phô tô có hạn nên — tôi sap chép một vài tài liệu mà tôi muốn sử — dụng, phòng khi cần'),
  ('Corner lot', '/´kɔ:nə lɒt/', 'Phần góc', 'Corner lot is a lot located at the intersection — of two roadways that has frontage on each — roadway. — Phần góc là vùng giao giữa 2 đường có — mặt tiền'),
  ('Department head', '/di''pɑ:tmənt hed/', 'Trưởng phòng', 'The new department head is very friendly to — all the staffs — Người trưởng phòng mới rất thân thiện với — các nhân viên'),
  ('Direct flight', '/di''rekt flait/', 'Các chuyến thẳng (không tách thành nhiều chuyến)', 'I had a direct filght to Thailand yesterday. — Tôi đã bay thẳng sang Thái Lan hôm qua — (Không dừng ở Trung Quốc rồi mới sang — Thái Lan chẳng hạn)'),
  ('Display area', '/dɪˈspleɪ ''eəriə/', 'Phòng triển lãm', 'New products are all on the display area — Các sản phẩm mới đều được trưng bày ở — phòng triển lãm'),
  ('Flower arrangement', '/''flauə ə´reindʒmənt/', 'Sự sắp xếp hoa', 'The flower arrangement for the new flower — ship is now completed — Sự sắp xếp hoa cho tiệm hoa mới mở đã — được hoàn thành'),
  ('Give a tour', '/giv ei tuə/', 'Đưa đi tham quan', 'I give them a tour to Hanoi when they visit — Vietnam — Tôi đưa họ đi tham quan Hà Nội khi họ đến — thăm Việt Nam'),
  ('Have a sale', '/hæv ei seil/', 'Bán', 'They are having a sale on the street side — Họ đang buôn bán trên vỉa hè'),
  ('Hear of', '/hiə ɔv/', 'Nghe tới', 'I was shocked to hear of his death. — Tôi đã rất sốc khi nghe ông ấy đã qua đời'),
  ('Keynote speaker', '/ˈkiːnəʊt ˈspikər/', 'Diễn giả chính', 'Mr.James is today''s keynote speaker — Ngài James là diễn giả nói chính hôm nay'),
  ('Make a reservation', '/meik ei rez.əveɪ.ʃən/', 'Đặt chỗ', '"Have you made a reservation?" The waiter — asked me — Người phục vụ hỏi tôi:"Bạn đã đặt chỗ trước — chưa?"'),
  ('Mobile phone', '/''məʊbail foun/', 'Điện thoại di động', 'Nowadays, mobile phone is becoming more — and more convenien — Ngày nay, điện thoại di động ngày càng trở — nên tiện lợi'),
  ('Pay in cash', '/pei in kæʃ/', 'Trả bằng tiền mặt', 'We accept both of paying in cash and — Visa/Mastercard — Chúng tôi chấp nhận cả trả bằng tiền mặt — và bằng thẻ Visa/Mastercard'),
  ('Performance', '/pə''fɔ:məns/', 'Hiệu suất', 'Increasing salary make all the employees — boost their performance — Việc tăng lương khiến các công nhân gia — tăng hiệu suất của nọ'),
  ('Private', '/private/', 'Riêng tư, cá nhân', 'This is a private conversation — Đây là một cuộc nói chuyện riêng tư'),
  ('Recent', '/''ri:snt/', 'Gần đây, mới xảy ra', 'No president in recent history has had so — much power, nor so much interest in using — it — Không có tổng thống nào trong lịch sử gần — đây có nhiều quyền lực, và cũng không có — nhiều người có hứng thú sử dụng nó'),
  ('Reception desk', '/ri''sepʃn desk/', 'Bàn lễ tân', 'For more information, please visit the — reception desk at the main hall — Để biết thêm thông tin, hãy ghé bàn lễ tân — tại sảnh chính bên dưới'),
  ('Renovation', '/,renou''veiʃn/', 'Sửa chữa, bảo dưỡng', 'The renovation of the theatre is now — nearing completion — Sự sửa chữa nhà hát đã gần hoàn thành'),
  ('Rent', '/rent/', 'Thuê', 'I cannot even afford to pay the rent on this — flat — Tôi thậm chí không có đủ khả năng để trả — tiền thuê căn hộ này'),
  ('Sales', '/seilz/', 'Bán hàng', 'The sales were enormous — Hàng bán được nhiều'),
  ('Sales director', '/seilz di''rektə/', 'Giám đốc bán hàng', 'I''ve been a funeral director for 5 years — Tôi đã ở vị trí giám đốc bán hàng được 5 — năm'),
  ('Shuttle', '/''ʃʌtl/', 'Xe buýt đưa đón', 'A shuttle bus departs every 30 minutes — Xe buýt đưa đón khởi hành mỗi 30 phút'),
  ('Sleeping bag', '/sli:piɳ bæg/', 'Túi ngủ', 'A proper sleeping bag is one of the most — important choices for any backpacking trip — Một chiếc túi ngủ phù hợp là một trong — những thứ quan trọng nhất cho bất kì — chuyến phượt nào'),
  ('Troupe', '/tru:p/', 'Đoàn biểu diễn', 'More than half of them became ordinary — dancers in dance troupes — Hơn nửa trong số họ trở thành những vũ — công thực sự trong những nhóm nhảy'),
  ('Annual fee', '/''ænjuəl fi:/', 'Lệ phí thường niên', 'The annual fee of the club is $45 — Lệ phí thường niên của câu lạc bộ là 45 — USD'),
  ('Anuual meeting', '/''ænjuəl ''mi:tiɳ/', 'Hội nghị thường niên', 'Annual meeting is often held on March — Hội nghị thường niên thường được tổ chức — vào tháng 3'),
  ('Appreciate', '/ə''pri:ʃieit/', 'Cảm kích', 'I greatly appreciate your kindness — Tôi rất cảm kích lòng tốt của anh'),
  ('At the end of', '/ət ði end ɔv/', 'Cuối cùng của', 'There''s a coffe shop at the end of the street — Có một tiệm cà phê ở cuối đường'),
  ('Bookshelf', '/ˈbʊkʃɛlf/', 'Kệ sách', 'He had a lot of books on his bookshelf — Anh ấy có rất nhiều sách trên giá sách'),
  ('Cafeteria', '/,kæfi''tiəriə/', 'Quán ăn tự phục vụ', 'Several were sitting on the cafeterias — serving convenience food — Nhiều người đang ngồi ở quán ăn tự phục — vụ thức ăn nhanh'),
  ('Certainly', '/''sə:tnli/', 'Chắc chắn, nhất định', 'A well conducted people''s war will certainly — be successful — Một cuộc chiến tranh nhân dân có sự lãnh — đạo đúng đắn nhất định sẽ thắng'),
  ('Closet', '/''klɔzit/', 'Tủ quần áo', 'He has a closet full of designed suits — Anh ấy có một tủ đầy những bộ suit thiết kế'),
  ('Complete physical', NULL, 'Khám tổng quát', 'Having a doctor conduct a thorough — physical could prevent a tragedy — Khám tổng quát giúp ngăn chặn những bi — kịch về sau'),
  ('Conference room', '/ ˈkɒnfərəns rum/', 'Phòng họp', 'The conference room is on the 6th floor — Phòng họp ở trên tầng 6'),
  ('Cookware', '/ˈkʊkwɛː/', 'Đồ nấu nướng', 'The counters were covered with dirty — dishes and cookware — Quầy bếp có nhiều chén đĩa và đồ nấu ăn — bẩn'),
  ('Department manager', '/di''pɑ:tmənt ''mænidʤə/', 'Trưởng phòng', 'The new department manager is very — friendly to all the staffs — Người trưởng phòng mới rất thân thiện với — các nhân viên'),
  ('Doctor''s appointment', '/''dɔktə ə''pɔintmənt/', 'Cuộc hẹn với bác sỹ', 'Please cancel my doctor’s appointment — today. — Hãy hủy cuộc hẹn với bác sỹ của tôi hôm — nay nhé!'),
  ('Either one', '/''aiðə wʌn/', 'Hoặc là', 'Either you or me must go — Hoặc bạn hoặc tôi phải đi'),
  ('Get permission', '/get pə''miʃn/', 'Có sự cho phép', 'You must get permission from your — manager for all absences — Bạn phải có sự cho phép từ quản lý rồi mới — được vắng mặt'),
  ('Give a speech', '/giv ei spi:tʃ/', 'Phát biểu một bài diễn văn', 'The Prime Minister is giving a speech to the — Havard''s students — Ngài Thủ tướng đang phát biểu trước các — sinh viên Havard'),
  ('Hallway', '/''hɔ:lwei/', 'Hành lang', 'I have just met him in the hallway — Tôi mới gặp anh ấy trên hành lang'),
  ('Handbook', '/''hændbuk/', 'Sổ tay hướng dẫn', 'The handbook shows necessary — information for using the mobile phone — Cuốn sổ tay hướng dẫn đưa ra những — thông tin cần thiết cho việc sử dụng cái điện — thoại'),
  ('Hard work', '/hɑ:d wə:k/', 'Nỗ lực chăm chỉ', 'He passed the exam because of his hard — work. — Anh ta đỗ kỳ thi vì nỗ lực chăm chỉ của — mình'),
  ('Hardware store', '/''hɑ:dweə stɔ:/', 'Tiệm bán đồ dùng gia đình', 'The paint was bought from the local — hardware store — Thùng sơn này được mua ở tiệm tạp hóa — gần đây'),
  ('Historical film', '/his''tɔrikəl film/', 'Phim lịch sử', 'She enjoys watching historical film — Cô ấy thích xem phim nói về lịch sử'),
  ('Medical history', '/''medikəl history/', 'Bệnh án', 'Medical history obtains information useful in — formulating a diagnosis and providing — medical care to the patient — Bệnh án thu thập thông tin hữu ích trong — việc xây dựng chẩn đoán và cung cấp — chăm sóc y tế cho bệnh nhân'),
  ('Mid-january', '/mid ''dʤænjuəri/', 'Giữa tháng 1', 'We are going to visit our grandparents this — mid-January — Chúng tôi sẽ đi thăm ông bà vào giữa tháng — 1 này'),
  ('Movie theater', '/''mu:vi ''θiətə/', 'Rạp chiếu phim', 'CJ CGV is the largest movie theaterchain in — South Korea — CJ CGV là hệ thống rạp chiếu phim lớn — nhất Hàn Quốc'),
  ('On sale', '/ɔn seil/', 'Đang bán', 'Products that are on sale can be bought in — every branch — Sản phẩm đang được bán có thể được mua — ở mỗi chi nhánh của chúng tôi'),
  ('On the corner', '/ɔn ði ''kɔ:nə/', 'Trong góc', 'The building is on the corner of the street — Tòa nhà nằm ở góc con phố'),
  ('Packaging', '/''pækidʤ/', 'Bao bì Đóng gói', 'The packaging of this product is attractive — Bao bì của sản phẩm này thật thu hút'),
  ('Per person', '/pə: ''pə:sn/', 'Mỗi người', 'How much debt your country has per — person? — Mỗi người ở nước bạn nợ bao nhiêu?'),
  ('Product', '/product/', 'Sản phẩm', 'A sample product is given to each visitor — attending the trade fair — Một sản phẩm mẫu được gửi tới mỗi một vị — khách tham dự hội chợ thương mại'),
  ('Production', '/production/', 'Sản xuất', 'The car is no longer in production — Chiếc xe này không còn được sản xuất nữa'),
  ('Real estate agent', '/reɪˈɑːl ɪˈsteɪt ''eidʤənt/', 'Người tư vấn bất động sản', 'Next we contact a real estate agent and tell — the agent our requirements — Tiếp theo chúng tôi sẽ liên hệ một nhân — viên tư vấn bất động sản và bàn bạc về yêu — cầu của chúng tôi'),
  ('Rechargeabl e', '/riːˈtʃɑːdʒəb(ə)l/', 'Có thể nạp lại', 'He have just bought a rechargeable torch — Anh ấy mới mua một cái đèn có thể nạp pin — lại được'),
  ('Refrigerator', '/rɪˈfrɪdʒəreɪtə/', 'Tủ lạnh', 'I got a bowl of popcorn from the refrigerator — Tôi lấy một tô bắp rang từ trong tủ lạnh ra'),
  ('Relocate', '/riːlə(ʊ)ˈkeɪt/', 'Di chuyển tới', 'Part of the problem is that firms are — relocating overseas — Một phần vấn đề là công ty đó di chuyển ra — nước ngoài'),
  ('Request', '/ri''kwest/', 'Yêu cầu, đề nghị', 'Visitors are requested not to touch the — exhibits — Yêu cầu khách đến tham quan không sờ — vào hiện vật trưng bày'),
  ('Respond to', '/ris''pɔns tə/', 'Hưởng ứng, đáp lại', 'He is the only to respond to the appeal — Anh ấy là người duy nhất hưởng ứng lời — kêu gọi'),
  ('Safety drill', '/''seifti dril/', 'Luyện tập an toàn', 'Workers must join in a safety drill before — staring to work — Công nhân phải tham dự một lớp luyện tập — an toàn trước khi bắt đầu làm việc'),
  ('Sales projections', '/seil projection/', 'Doanh thu ước tính', 'Sales projections is about $5 millions this — year — Doanh thu dự tính năm nay vào khoảng 5 — triệu USD'),
  ('Second floor', '/''sekənd floor/', 'Tầng hai', 'She''s on the second floor — Cô ấy đang trên tầng 2'),
  ('So far', '/sou fɑ:/', 'Cho đến bây giờ', 'So far this year, she graduated from — University of Co;umbia — Cho đến năm nay, cô ấy mới tốt nghiệp — trường ĐH Columbia'),
  ('Suggest', '/sə''dʤest/', 'Đề nghị', 'I suggest that you were aware of what was — happening — Tôi đề nghị ông hãy thừa nhận là ông biết — chuyện xảy ra'),
  ('Take minutes', '/teik ''minits/', 'Mất vài phút', 'Writing this notice takes minutes — Viết thông báo này mất vài phút'),
  ('A couple of', '/ei ''kʌpl əv/', 'Một cặp, hai cái', 'A couple of weeks ago I visitted Thailand — Hai tuần trước tôi đã đi Thái Lan'),
  ('Accounting software', '/ə''kauntiɳ ˈsɒf(t)wɛː/', 'Phần mềm kế toán', 'Get to learn some basic accounting — software for increasing your productivity — Tìm hiểu một số phần mềm kế toán để — nâng cao năng suất làm việc của bạn'),
  ('Advanced session', '/adˈvɑːnst ''seʃn/', 'Khóa học nâng cao', 'We provides all economic students with — some advanced session — Chúng tôi cung cấp cho các sinh viên kinh — tế các khóa học nâng cao'),
  ('At a time', '/ət ei taim/', 'Tại một thời điểm', 'I can only do one thing at a time. — Tôi chỉ có thể làm một việc một thời điểm — thôi'),
  ('Be headed', '/bi: hedid/', 'Đứng đầu', 'The group is headed by the oldest person — Nhóm đó được đứng đầu bởi người lớn — tuổi nhất'),
  ('Be over', '/bi: ''ouvə/', 'Kết thúc', 'The movie is over — Bộ phim đã hết rồi'),
  ('Black and white', '/blæk ænd wait/', 'Đen trắng', 'The wall was painted black and white — Bức tường được sơn trắng đen'),
  ('Blueprint', '/''blu:''print/', 'Bản thiết kế', 'They are redrawing office blueprints to — include large shared spaces — Họ đang vẽ lại bản thiết kế văn phòng để — thêm vào một số không gian chia sẻ lớn — hơn'),
  ('Book club meeting', NULL, 'Cuộc họp câu lại bộ sách', 'The book club meeting is happening now — Cuộc họp của CLB sách đang được diễn ra'),
  ('Cheapest', '/tʃi:p/', 'Rẻ nhất', 'This is the cheapest coat on the rack — Đây là chiếc áo khoác rẻ nhất trên giá treo'),
  ('Community center', '/kə''mju:niti ''sentə/', 'Trung tâm văn hóa cộng đồng', 'The community center is where I spent my — time all the summer — Trung tâm văn hóa cộng đồng là nơi tôi — dành cả thời gian suốt mùa hè'),
  ('Contact lens', '/kɔntækt lenz/', 'Kính áp tròng', 'I have just lost my contact lens — Tôi mới làm rớt kính áp tròng của mình'),
  ('Down the hall', '/daun ðə hɔ:l/', 'Dưới sảnh', 'I met him down the hall — Tôi đã gặp ông ấy dưới sảnh'),
  ('Every hour', '/''evri ''auə/', 'Mỗi giờ', 'Make every hour of your life count — Hãy làm cho mỗi giờ trong đời bạn đều quý — giá'),
  ('Exposition', '/,ekspə''ziʃn/', 'Phơi bày', 'The book''s title is a very complete — exposition of the subject — Tựa đề cuốn sách đã nói lên rõ ràng chủ đề — của nó'),
  ('Favorite', '/''feivərit/', 'Được ưa thích', 'One of my favorite books is "Call me by — your name" written by André Aciman — Một trong những cuốn sách yêu thích của — tôi là "Gọi em bằng tên anh" viết bởi André — Aciman'),
  ('Helpful', '/''helpful/', 'Hữu ích', 'This instruction book is very helpful — Cuốn sách hướng dẫn này rất hữu ích'),
  ('If possible', '/if'' pɔsəbl/', 'Nếu có thể', 'If possible, I hope I had my own car — Nếu có thể, tôi ước tôi có một chiếc xe — riêng'),
  ('Internship', '/in''tə:nʃip/', 'Thực tập sinh', 'They encouraged students to apply for — internships from the 2nd years above — Họ khuyến khích sinh viên xin đi làm thực — tập sinh từ năm 2 trở lên'),
  ('Job application', '/ʤɔb ,æpli''keiʃn/', 'Đơn xin việc', 'Writing your job application carefully is one — way to attract the employers — Viết đơn xin việc cẩn thận cũng là một cách — để thu hút nhà tuyển dụng'),
  ('Last time', '/lɑ:st taim/', 'Lần cuối', 'Last time I saw Jane was on the — Independent Day — Lần cuối tôi gặp Jane là vào ngày Quốc — Khánh'),
  ('Later time', '/ˈleɪtə taim/', 'Sau đó', 'I meet him later time after Thanksgiving day — Tôi gặp anh ấy sau ngày lễ Tạ ơn'),
  ('Leave for', '/li:v ,fə/', 'Để lại cho', 'He got sick and left his work for me to help — him finish — Anh ấy đã bị ốm và để lại công việc cho tôi — làm giúp'),
  ('Look at', '/luk ət/', 'Nhìn vào', 'He''s now looking at me like we have known — each other before — Anh ấy đang nhìn tôi như thể chúng tôi — quen nhau từ trước'),
  ('Make a left', '/meik ei left/', 'Rẽ trái', 'Go straight ahead and then make a left, you — will see the gas station — Đi thẳng và rẽ trái rồi bạn sẽ thấy trạm xăng'),
  ('Module', '/ˈmɒdjuːl/', 'Bài học', 'Turn to page 136 and let''s begin module 6 — Mở đến trang 136 và bắt đầu bài 6 nào'),
  ('Mostly', '/''moustli/', 'Chủ yếu', 'I do love kids, they''re innocent and are — mostly undamaged by the troubles of the — world — Tôi rất yêu trẻ em, chúng thật hồn nhiên và — chủ yếu vẫn chưa bị tổn hại bởi những vấn — đề trong cuộc đời'),
  ('On the hour', '/ɔn ðə''auə/', 'Đúng giờ', 'He is always on the hour — Anh ấy luôn luôn đúng giờ'),
  ('Packaging machine', '/''pækidʤ mə''ʃi:n/', 'Máy đóng gói', 'Packaging machine completes all the — stages of the packaging process — Máy đóng gói hoàn thành tất cả các bước — của quy trình đóng gói sản phẩm'),
  ('Part', '/pɑ:t/', 'Bộ phận', 'The teacher asked us to divide the circle — into three equal parts — Giáo viên yêu cầu chúng tôi chia hình tròng — làm ba phần bằng nhau'),
  ('Per order', '/pə: ''ɔ:də/', 'Mỗi đơn hàng', 'You will get a 5% discount per order — Bạn sẽ nhận được khuyến mại 5% cho mỗi — đơn hàng')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 3 · Hội thoại ngắn (A2)', 'A2', 'TOEIC Part 3 · Hội thoại ngắn', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC Part 3 · Hội thoại ngắn (A2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('advertisement', '/ ædvərˈtaɪzmə ˌ nt/', 'Sự quảng cáo, tờ quảng cáo', 'Put an advertisement in the local paper — to sell your car. — Đặt 1 bài quảng cáo trên báo địa — phương để bán được xe'),
  ('issue', '/ˈɪʃuː/', 'Số báo(in ra),số phát hành', 'The article appeared in issue 25 — Bài báo xuất hiện trên số 25'),
  ('drop', '/drɑːp/', 'Giảm, rơi', 'Be careful not to drop that plate. — Cẩn thận đừng đánh rơi chiếc đĩa'),
  ('suitable', '/ˈsuːtəbl/', 'Phù hợp', 'This programme is not suitable for — children. — Chương trình không phù hợp cho trẻ em'),
  ('handle', '/ˈhændl/', 'Xử lý', 'A new man was appointed to handle the — crisis. — Một người mới được bổ nhiệm để xử lý — khủng hoảng'),
  ('split', '/splɪt/', 'Tách ra', 'She split the class into groups of four. — Cô ấy tách lớp học thành các nhóm 4 — người'),
  ('appropriate', '/əˈproʊpriət/', 'Thích hợp', 'Is now an appropriate time to make a — speech? — Bây giờ có phải là thời gian thích hợp để — phát biểu?'),
  ('average', '/ˈævərɪdʒ/', 'Trung bình', '40 hours is a fairly average working — week for most people. — 40 giờ là thời gian lao động trung bình — của phần lớn mọi người'),
  ('episode', '/ˈep.ə.soʊd/', 'Tập phim, từng phần', 'One of the funniest episodes in the book — occurs in Chapter 6. — Một trong những phần vui nhất của — cuốn sách xảy ra ở Chương 6'),
  ('encourage', '/ɪnˈkɜːrɪdʒ/', 'Khuyến khích', 'My parents have always encouraged me — in my choice of — Gia đình luôn động viên sự lựa chọn về — nghề nghiệp của tôi'),
  ('frame', '/freɪm/', 'Cái khung', 'I''m going to paint the door frame white. — Tôi định sơn khung cửa màu trắng'),
  ('passenger', '/ˈpæsɪndʒər/', 'Hành khách', 'All passengers for flight LH103 please — proceed to gate 16. — Tất cả hành khách chuyến bay LH103 — vui lòng tới cửa 16')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 4 · Bài nói ngắn (A2)', 'A2', 'TOEIC Part 4 · Bài nói ngắn', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC Part 4 · Bài nói ngắn (A2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Achieve', '/əˈtʃiːv/', 'Đạt được, giành được (do nỗ lực, khéo léo, dũng cảm...)', 'She finally achieved her ambition to visit — America. — Cuối cùng cô ấy đã đạt được tham vọng là — đến thăm nước Mỹ.'),
  ('Apparently', '/əˈper.ənt.li/', 'Nhìn bên ngoài, hình như', 'Apparently it''s going to rain. — Hình như trời sắp mưa'),
  ('Bake', '/beɪk/', 'Bỏ lò, nướng bằng lò', 'I baked a huge cake this morning, and the — kids scoffed the lot. — Tôi nướng một chiếc bánh khổng lồ sáng — nay, và bọn trẻ đã chế nhạo — rất nhiều.'),
  ('Complaint', '/kəmˈpleɪnt/', 'Sự khiếu nại, sự phàn nàn, sự kêu ca', 'The company has new procedures for — dealing with complaints. — Công ty có các thủ tục mới để giải quyết — khiếu nại.'),
  ('Director', '/daɪˈrek.tɚ/', 'Giám đốc', 'Has the director given you permission to do — that? — Giám đốc đã cho phép bạn làm điều đó — chưa?'),
  ('Disappointing', '/ dɪs.əˈpɔɪn.tɪŋ/', 'Thất vọng', 'What a disappointing result! — Thật là một kết quả đáng thất vọng!'),
  ('Especially', '/ɪˈspeʃ.əl.i/', 'Đặc biệt là, nhất là', 'The car is quite small, especially if you have — children. — Chiếc xe này là khá nhỏ, đặc biệt nếu bạn có — con.'),
  ('Explanation', '/ ek.spləˈneɪ.ʃən/', 'Sự thanh minh, lời giải thích', 'What was her explanation for why she was — late? — Lời giải thích cho lý do tại sao đến trễ của cô — ấy là gì?'),
  ('Extremely', '/ɪkˈstriːm.li/', 'Vô cùng, cực độ, cực kỳ', 'Looking after the kids is extremely tiring. — Chăm sóc những đứa trẻ cực kỳ mệt mỏi.'),
  ('Rating', '/ˈreɪ.tɪŋ/', 'Sự hâm mộ của công chúng (đối với một chương trình, đĩa hát...) thể hiện bằng số lượng người xem, người mua..', 'Our show has gone up in the ratings — Số người đến xem cuộc trình diễn của chúng — tôi đã tăng lên'),
  ('Anniversary', '/ æn.əˈvɝː.sɚ.i/', 'Ngày kỷ niệm; lễ kỷ niệm', 'We are planning a dinner to celebrate the — 50th anniversary of the founding — of the company. — Chúng tôi đang lên kế hoạch cho bữa tối để — kỷ niệm 50 năm ngày thành lập — công ty.'),
  ('Envelope', '/ˈɑːn.və.loʊp/', 'Phong bì', 'An envelope was waiting for me when I got — home. — Tôi có một chiếc phong bì đang đợi khi tôi về — nhà.'),
  ('Extra', '/ˈek.strə/', 'Cái thêm vào; khoản phải bổ sung', 'A sunroof is an optional extra on this model — of the car. — Một cửa mái là khoản có thể bổ sung vào mô — hình này của chiếc xe.'),
  ('Fully', '/ˈfʊl.i/', 'Đầy đủ, hoàn toàn', 'Have you fully recovered from your illness? — Bạn đã khỏi bệnh hoàn toàn chưa?'),
  ('Local', '/ˈloʊ.kəl/', 'Thuộc về địa phương, trong vùng', 'Our children all go to the local school. — Những đứa con của chúng tôi đều đến — trường trong vùng.'),
  ('Mark', '/mɑːrk/', 'Thể hiện sự tôn trọng bằng cách đánh dấu (kỷ niệm...)', 'Tomorrow''s parade will mark the 50th — anniversary of the battle. — Cuộc diễu hành ngày mai sẽ đánh dấu kỷ — niệm 50 năm của trận đánh.'),
  ('Original', '/əˈrɪdʒ.ən.əl/', 'Nguyên bản, bản gốc', 'Can you give me the original of your report? I — can''t read this copy. — Bạn có thể cho tôi bản gốc của báo cáo? Tôi — không thể đọc bản sao này.'),
  ('Plastic', '/ˈplæs.tɪk/', 'Chất dẻo; chất làm bằng chất dẻo', 'Those flowers aren''t real - they''re made of — plastic. — Những bông hoa này không phải hoa thật - — chúng được làm bằng nhựa.'),
  ('Recognize', '/ˈrek.əɡ.naɪz/', 'Công nhận, thừa nhận', 'I hadn''t seen her for 20 years, but I — recognized her immediately. — Tôi đã không gặp cô ấy trong 20 năm, nhưng — tôi đã nhận ra cô ấy ngay lập tức'),
  ('Square', '/skwer/', 'Hình vuông', 'Her face is square which is easy to — recognize her — Mặt cô ấy hình vuông và đó là điều khiến dễ — nhận ra cô ấy')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 5 · Hoàn thành câu (A2)', 'A2', 'TOEIC Part 5 · Hoàn thành câu', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC Part 5 · Hoàn thành câu (A2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Adult', '/əˈdʌlt/', 'Người hoặc động vật đã trưởng thành', 'An adult under Viet Nam law is someone — over 16 years old. — Người lớn theo luật của Việt Nam là người — trên 16 tuổi.'),
  ('Attractive', '/əˈtræk.tɪv/', 'Hấp dẫn, quyến rũ, có duyên (người)', 'We need to make the show attractive to a — wide range of people. — Chúng ta cần làm cho chương trình trở nên — hấp dẫn với nhiều người hơn.'),
  ('Banking', '/ˈbæŋ.kɪŋ/', 'Ngành ngân hàng', 'My college friend''s in banking — Người bạn học đại học của tôi làm trong — ngành ngân hàng'),
  ('Certain', '/ˈsɝː.tən/', 'Chắc, chắc chắn', 'Are you absolutely certain you gave them the — right number? — Bạn có chắc chắn rằng bạn đã cho họ đúng — số không?'),
  ('Degree', '/dɪˈɡriː/', 'Bằng cấp', 'This job demands a high degree of skill. — Công việc này đòi hỏi bằng cấp cao về kỹ — năng.'),
  ('Drawing', '/ˈdrɑː.ɪŋ/', 'Bức vẽ, bản vẽ', 'She gave me a beautiful drawing of — sunflowers — Cô ấy đưa tôi một bức vẽ hoa hướng dương — tuyệt đẹp'),
  ('Except', '/ɪkˈsept/', 'Ngoại trừ', 'The museum is open daily except Monday — Bảo tàng mở cửa hàng ngày ngoại trừ thứ — hai'),
  ('Feature', '/ˈfiː.tʃɚ/', 'Nét đặc biệt, điểm đặc trưng', 'An interesting feature of this city is the old — market. — Một nét đặc trưng thú vị của thành phố này — là phiên chợ cũ.'),
  ('Final', '/ˈfaɪ.nəl/', 'Cuối cùng', 'The game is in its final stages. — Trò chơi đang ở giai đoạn cuối cùng.'),
  ('Interest', '/ˈɪn.trɪst/', 'Sự quan tâm; sự thích thú', 'I''ve always had an interest in literature — Tôi luôn dành sự quan tâm đến văn học'),
  ('Latest', '/ˈleɪ.tɪst/', 'Mới nhất hoặc gần đây nhất', 'Have you seen her latest movie? — Bạn đã xem bộ phim mới nhất của cô ấy — chưa ?'),
  ('Natural', '/ˈnætʃ.ɚ.əl/', 'Thuộc tự nhiên, thiên nhiên', 'Floods and earthquakes are natural — disasters. — Lũ lụt và động đất là những thảm họa tự — nhiên.'),
  ('Portrait', '/ˈpɔːr.trɪt/', 'Chân dung', 'She requested an artist to paint a portrait of — her. — Cô ấy yêu cầu một họa sĩ vẽ chân dung cô — ấy.'),
  ('Professional', '/prəˈfeʃ.ən.əl/', 'Chuyên nghiệp', 'She''s a professional dancer — Cô áy là một vũ công chuyên nghiệp'),
  ('Recently', '/ˈriː.sənt.li/', 'Gần đây', 'Have you seen any good films recently? — Gần đây bạn có nhìn thấy cô ấy không ?'),
  ('Receptionist', '/rɪˈsep.ʃən.ɪst/', 'Nhân viên tiếp tân', 'Besides working online, her main job is — receptionist — Bên cạnh công việc online, nghề nghiệp — chính của cô ấy là nhân viên — tiếp tân'),
  ('Seek', '/siːk/', 'Tìm kiếm', 'Are you actively seeking jobs? — Bạn đang tích cực tìm kiếm việc làm sao ?'),
  ('Solution', '/səˈluː.ʃən/', 'Giải pháp', 'There''s no easy solution to this problem. — Không có giải pháp nào dễ dàng cho vấn đề — này.'),
  ('Staff', '/stæf/', 'Nhóm nhân viên', 'The staff are not very happy about the latest — pay increase. — Nhân viên không hài lòng về mức tăng lương — mới nhất.'),
  ('Trade', '/treɪd/', 'Thương mại, sự buôn bán, mậu dịch', 'Russia has just drawn up a trade agreement — with Viet Nam — Nga vừa mới đưa ra một hiệp định thương — mại với Việt Nam'),
  ('Traditional', '/trəˈdɪʃ.ən.əl/', '(Thuộc) truyền thống', 'The dancers were wearing traditional — Hungarian dress — Các vũ công mặc váy truyền thống của — Hungary'),
  ('Account', '/əˈkaʊnt/', 'Tài khoản', 'Mary drew some money out of her account — to pay for our trip. — Mary rút ra một khoản tiền trong tài khoản — của cô để trả cho chuyến đi — của chúng tôi.'),
  ('Alone', '/əˈləʊn/', 'Một mình, trơ trọi, cô độc, đơn độc', 'He likes being alone in the house. — Anh ấy thích ở một mình trong nhà.'),
  ('Beginner', '/bɪˈɡɪn.ɚ/', 'Người bắt đầu; người mới học', 'This judo class is for beginners only. — Lớp võ judo này chỉ dành cho người mới bắt — đầu'),
  ('Committee', '/kəˈmɪt.i/', 'Uỷ ban', 'The local council has just set up a committee — to study recycling. — Hội đồng địa phương vừa thành lập một ủy — ban để nghiên cứu tái chế.'),
  ('Host', '/hoʊst/', 'Dẫn (chương trình), đăng cai tổ chức', 'Which nation is hosting the Games this year — ? — Nước nào sẽ đăng cai tổ chức hội thi thể — thao năm nay?'),
  ('Instead', '/ɪnˈsted/', 'Để thay thế', 'There''s no coffee - would you like a cup of — tea instead? — Ở đây không có cà phê - bạn có muốn uống — trà thay thế không?'),
  ('Knowledge', '/ˈnɑː.lɪdʒ/', 'Kiến thức; sự giỏi về một lĩnh vực nào đó', 'Her knowledge of English grammar is very — extensive. — Kiến thức về ngữ pháp tiếng Anh của cô ấy — rất rộng.'),
  ('Nearly', '/ˈnɪr.li/', 'Không hoàn toàn; gần như; rất sát với', 'It''s been nearly three months since my last — haircut. — Đã gần ba tháng kể từ lần cắt tóc cuối cùng — của tôi.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 6 · Hoàn thành đoạn văn (A2)', 'A2', 'TOEIC Part 6 · Hoàn thành đoạn văn', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC Part 6 · Hoàn thành đoạn văn (A2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Response', '/ris''pɔns/', 'Đáp lại, hưởng ứng', 'The appeal meets with a warm response — Lời kêu gọi được hưởng ứng nhiệt liệt'),
  ('Scale', '/skeil/', 'Phạm vi, quy mô', 'They expand their company on a large scale — Họ mở rộng công ty với quy mô to'),
  ('Exhibition', '/,eksi''biʃn/', 'Triển lãm', 'How, he is planning to hold a solo exhibition — of his works — Ông ấy đang lên kế hoạch tổ chức một buổi — triển lãm cá nhân những tác phẩm của ông ấy'),
  ('Award', '/əˈwɔːd/', '(n) Giải thưởng (v) nhận giải', 'Carlos was awarded first prize in the essay — competition. — Caros đã được nhận giải nhất trong một cuộc — thi viết luận'),
  ('Further', '/''fə:ðə/', 'Thêm nữa, hơn nữa', 'I need further help from them — Tôi cần thêm sự giúp đỡ từ họ'),
  ('Anyway', '/ˈen.i.weɪ/', 'Dù thế nào thì, dù sao thì', 'Her parents were opposed to her giving up — her course, but she did it anyway. — Bố mẹ phản đối việc cô ấy bỏ học, nhưng cô — vẫn làm'),
  ('Realize', '/ˈrɪə.laɪz/', 'Thấy rõ, nhận thức', 'I realize how difficult it''s going to be, but we — must try. — Tôi thấy rõ điều đó sẽ khó khăn như thế nào, — nhưng chúng tôi phải cố gắng thôi'),
  ('Structure', '/ˈstrʌk.tʃər/', 'Cấu trúc', 'The structure of this protein is particularly — complex. — Cấu trúc của loại protein này đặc biệt phức — tạp')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 7 · Đọc hiểu văn bản (A2)', 'A2', 'TOEIC Part 7 · Đọc hiểu văn bản', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'TOEIC Part 7 · Đọc hiểu văn bản (A2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('enormous', '/ɪˈnɔːrməs/', 'To lớn', 'He earns an enormous salary. — Anh ấy đạt được 1 mức lương rất cao'),
  ('roughly', '/ˈrʌfli/', 'Gần chính xác', 'Sales are up by roughly 10%. — Doanh số tăng gần 10%'),
  ('wallet', '/ˈwɑː.lɪt/', 'Cái ví', 'My wallet was stolen this morning and — now I''ve lost my car keys. — Cái ví của tôi vừa bị mất sáng nay và giờ — tôi mất cả chìa khoá xe'),
  ('grace', '/ɡreɪs/', 'Làm duyên dáng thêm, tô điểm', 'We sat at a small table graced with a — vase of fresh flowers. — Chúng tôi ngồi ở 1 cái bàn nhỏ được tô — điểm bởi 1 bình hoa tươi'),
  ('reflect', '/rɪˈflekt/', 'Phản ánh, phản chiếu', 'His music reflects his interest in African — culture. — Âm nhạc của anh ấy phản ánh sự hứng — thú của anh ấy với văn hóa châu Phi')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A2 · Bộ 01', 'A2', 'Nền tảng A2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'Từ vựng cốt lõi CEFR A2 · Bộ 01' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('accident', '/ˈæksɪdənt/', 'Sự rủi ro, tai nạn, tai biến.', 'They traveled across the country without accident.'),
  ('advantage', '/ədˈvɑːntɪdʒ/', 'Sự thuận lợi, hoàn cảnh thuận lợi; mối lợi.', 'Having a large garden is a great advantage.'),
  ('adventure', '/ədˈventʃə(r)/', 'Phiêu lưu, mạo hiểm, liều.', 'They do not adventure into the deep forest.'),
  ('advertising', '/ˈædvətaɪzɪŋ/', 'Sự quảng cáo, nghề quảng cáo.', 'She chose advertising as her career.'),
  ('affect', '/əˈfekt/', 'Làm ảnh hưởng đến, làm tác động đến; chạm đến.', 'Frequent changes in weather affect my health quite often.'),
  ('airline', '/ˈeəlaɪn/', 'Công ty hàng không.', 'The airline canceled flights because of fog.'),
  ('amount', '/əˈmaʊnt/', 'Số lượng, số nhiều.', 'They bought a considerable amount of fresh fruit.'),
  ('ankle', '/ˈæŋkl/', 'Mắt cá chân.', 'She twisted her ankle on the stairs.'),
  ('app', NULL, 'ứng dụng', NULL),
  ('appear', '/əˈpɪə(r)/', 'Xuất hiện, hiện ra, ló ra.', 'Stars appear after the sun goes down.'),
  ('appearance', '/əˈpɪərəns/', 'Sự xuất hiện, sự hiện ra sự ló ra.', 'She made her first appearance on the stage.'),
  ('architect', '/ˈɑːkɪtekt/', 'Kiến trúc sư.', 'The architect drew a simple, strong house.'),
  ('argue', '/ˈɑːɡjuː/', 'Chứng tỏ, chỉ rõ.', 'The data argue for a simple solution.'),
  ('argument', '/ˈɑːɡjumənt/', 'Lý lẽ.', 'He presented a strong argument for the new policy.'),
  ('army', '/ˈɑːmi/', 'quân đội; lục quân', 'The army fought in Iraq.'),
  ('athlete', '/ˈæθliːt/', 'Vận động viên.', 'The athlete trained early every morning.'),
  ('attack', '/əˈtæk/', 'Sự tấn công, sự công kích.', 'The soldiers launched an attack on the fort.'),
  ('bean', '/biːn/', 'Đậu.', 'The bean appeared in the report.'),
  ('belong', '/bɪˈlɒŋ/', 'Thuộc về, của, thuộc quyền sở hữu.', 'This book belongs to me.'),
  ('belt', '/belt/', 'Dây lưng, thắt lưng.', 'He wore a brown belt.'),
  ('birth', '/bɜːθ/', 'Sự sinh đẻ.', 'The birth of a baby is a joyful event.'),
  ('biscuit', '/ˈbɪskɪt/', 'Bánh quy, bích quy.', 'I ate a biscuit with my tea.'),
  ('blood', '/blʌd/', 'Máu, huyết.', 'Blood was on the bandage.'),
  ('boil', '/bɔɪl/', 'Nhọt, đinh.', 'A boil on his arm hurt badly.'),
  ('bone', '/bəʊn/', 'Xương.', 'He was cold to the bone this morning.'),
  ('boss', '/bɒs/', 'Ông chủ, thủ trưởng.', 'My boss gave me a shorter schedule.'),
  ('bowl', '/ˈboʊl/', 'Cái bát.', 'She filled the bowl with rice.'),
  ('brain', '/breɪn/', 'Óc, não.', 'My brain needs a rest after that long test.'),
  ('bridge', '/brɪdʒ/', 'Brit.', 'The bridge in the sentence means British English.'),
  ('brush', '/brʌʃ/', 'Bàn chải.', 'Use a brush to clean your shoes.'),
  ('businessman', '/ˈbɪznəsmæn/', 'Nhà kinh doanh, thương gia.', 'The businessman met the client after lunch.'),
  ('button', '/ˈbʌtn/', 'Cái khuy, cái cúc (áo).', 'A button fell off my shirt.'),
  ('camp', '/kæmp/', 'Trại, chỗ cắm trại, hạ trại.', 'We set up camp near the river.'),
  ('can', '/kən/', 'Bình, bi đông, lon, ca (đựng nước).', 'He filled the can with cold water.'),
  ('care', '/keə(r)/', 'Sự chăm sóc, sự chăm nom, sự giữ gìn, sự bảo dưỡng.', 'The children are in my care now.'),
  ('carpet', '/ˈkɑːpɪt/', 'Tấm thảm.', 'They laid a red carpet on the floor.'),
  ('cartoon', '/kɑːrˈtuːn/', 'Tranh đả kích, tranh biếm hoạ ((thường) về chính trị).', 'The cartoon made everyone laugh.'),
  ('case', '/keɪs/', 'Trường hợp, cảnh ngộ, hoàn cảnh, tình thế.', 'In his case, the situation is quite difficult.'),
  ('cash', '/kæʃ/', 'Tiền, tiền mặt.', 'I do not have any cash in my wallet.'),
  ('castle', '/ˈkɑːsl/', 'Thành trì, thành quách.', 'The castle stood on the hill.'),
  ('cause', '/kɔːz/', 'Nguyên nhân, nguyên do, căn nguyên.', 'We must study the cause and effect of this problem.'),
  ('celebrate', '/ˈselɪbreɪt/', 'Kỷ niệm, làm lễ kỷ niệm.', 'We celebrate her birthday every summer.'),
  ('celebrity', '/səˈlɛbrəti/', 'Sự nổi danh, sự nổi tiếng, danh tiếng.', 'The celebrity appeared in the report.'),
  ('chance', '/tʃɑːns/', 'Sự may rủi, sự tình cờ.', 'We met each other by chance today.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A2 · Bộ 02', 'A2', 'Nền tảng A2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'Từ vựng cốt lõi CEFR A2 · Bộ 02' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('character', '/ˈkærəktə(r)/', 'Tính nết, tính cách; cá tính.', 'Her character is calm and kind.'),
  ('charity', '/ˈtʃærəti/', 'từ thiện, lòng nhân ái', 'The group, a Catholic charity that runs schools on Indian reservations, collected nearly $17 million from the public.'),
  ('chat', '/tʃæt/', 'Bàn chuyện, tán gẫu, trò chuyện', 'We chat about our day every morning.'),
  ('check', '/tʃɛk/', 'Như cheque', 'Please write the check before you leave.'),
  ('chemistry', '/ˈkemɪstri/', 'Ngành hoá học; môn hoá học, hoá học.', 'Chemistry is my favorite subject in high school.'),
  ('choice', '/tʃɔɪs/', 'Sự lựa, sự chọn, sự lựa chọn.', 'You have a wide choice of colors here.'),
  ('church', '/tʃɜːtʃ/', 'Nhà thờ.', 'The old church stands on the street corner.'),
  ('cigarette', '/ˌsɪɡəˈret/', 'Điếu thuốc lá.', 'He dropped his cigarette in the ashtray.'),
  ('circle', '/ˈsɜːkl/', 'Đường tròn, vòng tròn.', 'Please draw a perfect circle on this paper.'),
  ('climate', '/ˈklaɪmət/', 'Khí hậu, thời tiết.', 'They moved to a city with a dry climate.'),
  ('cloud', '/klaʊd/', 'Mây, đám mây.', 'A cloud hid the moon tonight.'),
  ('coach', '/kəʊtʃ/', 'Xe ngựa bốn bánh ((thường) bốn ngựa).', 'The coach rolled slowly along the dusty road.'),
  ('coast', '/kəʊst/', 'Bờ biển.', 'We walked along the coast at sunset.'),
  ('collect', '/kəˈlekt/', 'Tập hợp lại.', 'Please collect the toys before dinner.'),
  ('comedy', '/ˈkɒmədi/', 'Kịch vui, hài kịch.', 'We watched a comedy after dinner.'),
  ('communicate', '/kəˈmjuːnɪkeɪt/', 'Truyền; truyền đạt, thông tri.', 'Please communicate the news to the whole team.'),
  ('community', '/kəˈmjuːnəti/', 'cộng đồng', 'Most Libyan policemen were members of the community where they worked.'),
  ('compete', '/kəmˈpiːt/', 'đua tranh, ganh đua, cạnh tranh, tranh tài.', 'Many companies compete with each other for customers.'),
  ('complain', '/kəmˈpleɪn/', 'Kêu ca, kêu, phàn nàn, than phiền; oán trách.', 'I complain when the room is too noisy.'),
  ('connect', '/kəˈnekt/', 'Nối, nối lại, chấp nối, câu thông.', 'To connect the ammeter, attach its red lead to the connecting wire on the positive side.'),
  ('contain', '/kənˈteɪn/', 'Chứa đựng, bao hàm, gồm có, bao gồm.', 'This box can contain many small items.'),
  ('context', '/ˈkɒntekst/', 'Văn cảnh, ngữ cảnh, mạch văn.', 'You must consider the context before making a judgment.'),
  ('continent', '/ˈkɒntɪnənt/', 'Tiết độ, điều độ.', 'She stayed continent during the long trip.'),
  ('cook', '/kʊk/', 'Đầu bếp, cấp dưỡng, anh nuôi.', 'The cook prepared rice for the whole team.'),
  ('cooker', '/ˈkʊkə(r)/', 'Lò, bếp, nồi nấu.', 'She bought a new electric cooker today.'),
  ('copy', '/ˈkɒpi/', 'Bản sao, bản chép lại.', 'Please provide me with a certified copy.'),
  ('corner', '/ˈkɔːnə(r)/', 'Góc (tường, nhà, phố... ).', 'Please meet me at the corner of the street.'),
  ('couple', '/ˈkʌpl/', 'Đôi, cặp.', 'A couple of girls are waiting for us.'),
  ('credit', '/ˈkredɪt/', 'Sự cho vay, cho thiếu, cho chịu.', 'I decided to buy this new sofa on credit.'),
  ('crime', '/kraɪm/', 'Một hành vi phạm pháp.', 'Stealing a bike is a crime.'),
  ('cross', '/krɒs/', 'Cây thánh giá; dấu chữ thập (làm bằng tay phải để cầu khẩn hoặc tỏ vẻ thành kính đối với Chúa); đài thập ác (đài kỷ niệm trên có chữ thập).', 'They placed a wooden cross on the hill.'),
  ('crowd', '/kraʊd/', 'Đám đông.', 'I got lost in the large crowd.'),
  ('cupboard', '/ˈkʌbəd/', 'Tủ (có ngăn), tủ búp phê.', 'Please put the plates inside the kitchen cupboard.'),
  ('cycle', '/ˈsaɪkl/', 'Chu kỳ, chu trình.', 'A frequency of two hertz means that each cycle has a period of half a second.'),
  ('danger', '/ˈdeɪndʒə(r)/', 'Sự nguy hiểm, mối hiểm nghèo.', 'You are in danger if you go alone now.'),
  ('data', '/ˈdeɪtə/', '(Thường dùng như số ít) số liệu, dữ kiện, tài liệu, cứ liệu (cung cấp những điều cần thiết).', 'Each data point in the plot represents one pair of readings from the raw data, with the processed data shown separately.'),
  ('death', '/deθ/', 'Sự chết; cái chết.', 'The old man died a natural death.'),
  ('dentist', '/ˈdentɪst/', 'Nha sĩ, thầy thuốc chữa răng.', 'The dentist checked her teeth carefully.'),
  ('depend', '/dɪˈpend/', 'Phụ thuộc, tuỳ thuộc, tuỳ thuộc.', 'Our success does not depend on the weather today.'),
  ('desert', '/ˈdezət/', 'Công lao, giá trị.', 'His hard work deserves a reward equal to desert.'),
  ('designer', '/dɪˈzaɪnə(r)/', 'Người phác hoạ, người vẽ kiểu, người phác thảo cách trình bày (một quyển sách... ), người trang trí (sân khấu... ), người thiết kế (vườn, công viên... ).', 'The designer sketched a bright room.'),
  ('destroy', '/dɪˈstrɔɪ/', 'Phá, phá hoại, phá huỷ, tàn phá, tiêu diệt.', 'Strong wind can destroy a weak roof.'),
  ('detective', '/dɪˈtektɪv/', 'Để dò ra, để tìm ra, để khám phá ra, để phát hiện ra; trinh thám.', 'I enjoyed reading a very exciting detective novel.'),
  ('device', '/dɪˈvaɪs/', 'Phương sách, phương kế; chước mưu.', 'The teacher used a simple device to open the jar.'),
  ('diary', '/ˈdaɪəri/', 'Sổ nhật ký.', 'She wrote every day in her diary.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A2 · Bộ 03', 'A2', 'Nền tảng A2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'Từ vựng cốt lõi CEFR A2 · Bộ 03' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('direction', '/dəˈrekʃn/', 'Sự điều khiển, sự chỉ huy, sự cai quản.', 'He took over the direction of the company.'),
  ('disagree', '/ˌdɪsəˈɡriː/', 'Khác, không giống, không khớp.', 'Do these two accounts disagree on the price?'),
  ('disappear', '/ˌdɪsəˈpɪə(r)/', 'Biến đi, biến mất.', 'The clouds disappear after sunrise.'),
  ('disaster', '/dɪˈzɑːstə(r)/', 'Tai hoạ, thảm hoạ, tai ách.', 'The heavy rain caused a terrible disaster.'),
  ('discover', '/dɪˈskʌvə(r)/', 'Khám phá ra, tìm ra, phát hiện ra, nhận ra.', 'We discovered a new path behind the hill.'),
  ('discovery', '/dɪˈskʌvəri/', 'Sự khám phá ra, sự tìm ra, sự phát hiện ra.', 'The discovery changed how we saw the town.'),
  ('discussion', '/dɪˈskʌʃn/', 'Sự thảo luận, sự bàn cãi, sự tranh luận; cuộc thảo luận, cuộc bàn cãi, cuộc tranh luận.', 'The topic is currently under discussion by the board.'),
  ('disease', '/dɪˈziːz/', 'Bệnh, bệnh tật.', 'A cold often grows into a worse disease.'),
  ('distance', '/ˈdɪstəns/', 'Khoảng cách, tầm xa.', 'After walking a distance of ten metres back to her starting position, her total displacement was zero despite the distance travelled.'),
  ('document', '/ˈdɒkjumənt/', 'Văn kiện; tài liệu, tư liệu.', 'Please sign the document before you leave.'),
  ('download', '/ˌdaʊnˈləʊd/', 'Nạp xuống; viễn nạp.', 'The download finished before lunch.'),
  ('drama', '/ˈdrɑːmə/', 'Kịch; tuồng (cổ).', 'The courtroom drama stars Melissa Gilbert as a young lawyer.'),
  ('dream', '/driːm/', 'Giấc mơ, giấc mộng.', 'I saw a strange bird in my dream.'),
  ('drive', '/draɪv/', 'Cuộc đi xe, cuộc đi chơi bằng xe.', 'Would you like to go for a drive?'),
  ('drug', '/drʌɡ/', 'Thuốc, dược phẩm.', 'The drug played a key role.'),
  ('earn', '/ɜːn/', 'Kiếm được (tiền... ); giành được (phần thưởng, sự khen ngợi... ).', 'She works very hard to earn a good living.'),
  ('earth', '/ɜːθ/', 'Đất, đất liền, mặt đất.', 'The soil was soft and dark earth.'),
  ('education', '/ˌedʒuˈkeɪʃn/', 'Sự giáo dục, sự cho ăn học.', 'Education can change a child''s future.'),
  ('effect', '/ɪˈfekt/', 'Kết quả.', 'Cause and effect are important in science.'),
  ('electricity', '/ɪˌlekˈtrɪsəti/', 'điện; điện năng', 'The experiments on electricity began with the electric charge carried by the rubbed rod.'),
  ('employ', '/ɪmˈplɔɪ/', 'Sự dùng (người).', 'The company has little employ today.'),
  ('employer', '/ɪmˈplɔɪə(r)/', 'Chủ.', 'The employer provides health insurance for all staff.'),
  ('ending', '/ˈendɪŋ/', 'Sự kết thúc, sự chấm dứt.', 'The ending of the story felt rushed.'),
  ('energy', '/ˈenədʒi/', 'Nghị lực, sinh lực.', 'She has the energy to finish her work early.'),
  ('engine', '/ˈendʒɪn/', 'Máy động cơ.', 'In the model engine, the working substance returns to its initial state, and the thermal efficiency compares net work with heat drawn from the heat reservoir.'),
  ('engineer', '/ˌendʒɪˈnɪə(r)/', 'Kỹ sư, công trình sư.', 'The engineer fixed the bridge design.'),
  ('enter', '/ˈentə(r)/', 'Đi vào.', 'Please enter through the front door.'),
  ('environment', '/ɪnˈvaɪrənmənt/', 'Môi trường, hoàn cảnh, những vật xung quanh.', 'A quiet environment helps me study.'),
  ('error', '/ˈerə(r)/', 'Sự sai lầm, sự sai sót, lỗi; ý kiến sai lầm; tình trạng sai lầm.', 'Please double check your work to avoid any error.'),
  ('essay', '/ˈeseɪ/', 'Sự làm thử; sự làm cố gắng.', 'This essay will test your writing skill.'),
  ('evidence', '/ˈevɪdəns/', 'Tính hiển nhiên; tính rõ ràng, tính rõ rệt.', 'His guilt was in evidence during the trial.'),
  ('exist', '/ɪɡˈzɪst/', 'Tồn tại, sống.', 'Small shops still exist in this town.'),
  ('expression', '/ɪkˈspreʃn/', 'Sự vắt, sự ép, sự bóp.', 'The chef used strong expression to make juice.'),
  ('fail', '/feɪl/', 'Sự hỏng thi.', 'His fail in math upset him.'),
  ('fall', '/fɔːl/', 'Sự rơi, sự ngã; sự rụng xuống (lá); sự rũ xuống; sự hạ.', 'The fall hurt his knee.'),
  ('fan', '/fæn/', 'Người hâm mộ, người say mê.', 'I am a fan of quiet music.'),
  ('farming', '/ˈfɑːmɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của farm.', 'They were farming near the river.'),
  ('fear', '/fɪə(r)/', 'Sự sợ, sự sợ hãi.', 'She lived in constant fear during the war.'),
  ('fiction', '/ˈfɪkʃn/', 'Điều hư cấu, điều tưởng tượng.', 'The story was fiction, not fact.'),
  ('field', '/fiːld/', 'Đồng ruộng, cánh đồng.', 'The cows were in the field.'),
  ('fight', '/faɪt/', 'Sự đấu tranh, sự chiến đấu; trận đánh, cuộc chiến đấu.', 'They were ready to give fight against the enemy.'),
  ('figure', '/ˈfɪɡə(r)/', 'Hình dáng.', 'She exercises every day to keep her figure.'),
  ('finger', '/ˈfɪŋɡə(r)/', 'Ngón tay.', 'She raised one finger to ask a question.'),
  ('fishing', '/ˈfɪʃɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của fish.', 'She is fishing near the river bank.'),
  ('flu', '/fluː/', ', (viết tắt) của influenza, bệnh cúm ((cũng) flue).', 'Many people get the flu during winter.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A2 · Bộ 04', 'A2', 'Nền tảng A2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'Từ vựng cốt lõi CEFR A2 · Bộ 04' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('focus', '/ˈfəʊkəs/', 'Tiêu điểm.', 'The reflected rays meet at a focus just in front of the mirror.'),
  ('forest', '/ˈfɒrɪst/', 'Rừng.', 'We walked deep into the forest.'),
  ('fork', '/fɔːk/', 'Cái nĩa, cái xiên (để xiên thức ăn).', 'I need a fork to eat my salad.'),
  ('fridge', '/frɪdʒ/', 'Tủ ướp lạnh ((viết tắt) của refrigerator).', 'I''ll get some cheese from the fridge.'),
  ('frog', '/frɒɡ/', 'Con ếch, con nhái, con ngoé.', 'The Frog in the Well.'),
  ('furniture', '/ˈfɜːnɪtʃə(r)/', 'Vật dụng trong nhà.', 'We moved the furniture before painting.'),
  ('gallery', '/ˈɡæləri/', 'Phòng trưng bày tranh tượng.', 'We spent an hour in the art gallery.'),
  ('gap', '/ɡæp/', 'Lỗ hổng, kẽ hở.', 'There is a small gap in the wooden fence.'),
  ('gas', '/ɡæs/', 'Khí.', 'In the sealed vessel, the vapour above the liquid is water in the gas phase.'),
  ('gate', '/ɡeɪt/', 'Cổng.', 'Please close the gate behind you.'),
  ('gift', '/ɡɪft/', 'Sự ban cho, sự cho, sự tặng.', 'I received a beautiful gift from my mother.'),
  ('god', '/ɡɒd/', 'Thần.', 'He believed in the god of wine.'),
  ('golf', '/ɡɒlf/', 'Môn đánh gôn.', 'He learned golf from his older brother.'),
  ('government', '/ˈɡʌvənmənt/', 'Sự cai trị, sự thống trị.', 'Government requires strong leadership to succeed.'),
  ('grass', '/ˈɡrɑːs/', 'Cỏ.', 'The green grass feels soft under my feet.'),
  ('greet', '/ɡriːt/', 'Chào, chào hỏi, đón chào.', 'You should greet your guests with a warm smile.'),
  ('ground', '/ɡraʊnd/', 'Dạng quá khứ đơn và phân từ quá khứ của grind.', 'The machine ground the coffee beans into powder.'),
  ('guest', '/ɡest/', 'Khách.', 'The guest enjoyed the quiet room.'),
  ('gun', '/ɡʌn/', 'Súng.', 'The gun was locked in a cabinet.'),
  ('guy', '/ˈɡɑɪ/', 'Dây, xích.', 'Tie the guy tightly before the wind rises.'),
  ('hall', '/hɔːl/', 'Phòng lớn, đại sảnh (trong các lâu đài).', 'We met in the school hall before class.'),
  ('headache', '/ˈhedeɪk/', 'Chứng nhức đầu.', 'I have a terrible headache from working all night.'),
  ('heart', '/hɑːt/', 'Tim.', 'The human heart pumps blood to the body.'),
  ('heat', '/hit/', 'Hơi nóng, sức nóng; sự nóng.', 'The heat made the room feel heavy.'),
  ('height', '/haɪt/', 'Chiều cao, bề cao; độ cao.', 'He is about one hundred eighty centimeters in height.'),
  ('hero', '/ˈhɪərəʊ/', 'Người anh hùng.', 'The firefighter was a true hero.'),
  ('hide', '/haɪd/', 'Da sống (chưa thuộc, mới chỉ cạo và rửa).', 'We sold the hide after cleaning it.'),
  ('hill', '/hɪl/', 'Đồi.', 'The small hill is covered in green grass.'),
  ('hit', '/hɪt/', 'Đòn, cú đánh trúng (đấm, bắn, ném).', 'He landed a clever hit on the target.'),
  ('hockey', '/ˈhɒki/', 'Môn bóng gậy cong, khúc côn cầu.', 'They played hockey on the frozen pond.'),
  ('hole', '/həʊl/', 'Lỗ, lỗ thủng; lỗ trống; lỗ khoan.', 'A donor supplies an electron, while an acceptor produces a mobile hole.'),
  ('hope', '/həʊp/', 'Hy vọng.', 'The situation seems to be beyond hope now.'),
  ('illness', '/ˈɪlnəs/', 'Sự đau yếu, sự ốm.', 'Her illness kept her home for a week.'),
  ('image', '/ˈɪmɪdʒ/', 'Hình, hình ảnh, ảnh (trong gương... ).', 'A plane mirror produces an upright virtual image behind the surface.'),
  ('industry', '/ˈɪndəstri/', 'Công nghiệp.', 'The heavy industry provides many jobs for locals.'),
  ('injury', '/ˈɪndʒəri/', 'Sự làm hại, sự làm tổn hại, sự làm hỏng.', 'Poor posture can cause injury over time.'),
  ('insect', '/ˈɪnsekt/', 'Sâu bọ, côn trùng.', 'A small insect flew into the room.'),
  ('instruction', '/ɪnˈstrʌkʃn/', 'Sự dạy.', 'The teacher gave clear instruction.'),
  ('instructor', '/ɪnˈstrʌktə(r)/', 'Người dạy, thầy giáo.', 'Our instructor explained the lesson slowly.'),
  ('introduction', '/ˌɪntrəˈdʌkʃn/', 'Sự giới thiệu, lời giới thiệu.', 'Please give a short introduction first.'),
  ('invent', '/ɪnˈvent/', 'Phát minh, sáng chế.', 'Scientists invent new tools to save time.'),
  ('invention', '/ɪnˈvenʃn/', 'Sự phát minh, sự sáng chế; vật phát minh, vật sáng chế; sáng kiến.', 'That simple invention saved a lot of time.'),
  ('invitation', '/ˌɪnvɪˈteɪʃn/', 'lời mời; giấy mời', 'The wedding invitations were mailed a week ago.'),
  ('invite', '/ɪnˈvaɪt/', 'Mời.', 'I would like to invite you to dinner.'),
  ('involve', '/ɪnˈvɒlv/', 'Gồm, bao hàm.', 'Good training will involve careful practice.'),
  ('jam', '/dʒæm/', 'Mứt lỏng.', 'She spread jam on warm toast.'),
  ('jazz', '/dʒæz/', 'Nhạc ja.', 'The band played jazz all night.'),
  ('jewellery', '/ˈdʒuːəlri/', 'Đồ châu báu; đồ nữ trang, đồ kim hoàn (nói chung).', 'The jewellery appeared in the report.'),
  ('joke', '/dʒəʊk/', 'Lời nói đùa, câu nói đùa.', 'He decided to crack a joke during dinner.'),
  ('journalist', '/ˈdʒɜːnəlɪst/', 'Nhà báo.', 'The journalist asked many clear questions.'),
  ('jump', '/dʒʌmp/', 'Sự nhảy, bước nhảy.', 'He won a gold medal in the long jump.'),
  ('kid', '/kɪd/', 'Con dê non.', 'The kid ate grass near the barn.'),
  ('kill', '/kɪl/', 'Giết, giết chết, làm chết, diệt ((nghĩa đen) & (nghĩa bóng)).', 'I need to find something to kill my time.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A2 · Bộ 05', 'A2', 'Nền tảng A2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'Từ vựng cốt lõi CEFR A2 · Bộ 05' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('king', '/kɪŋ/', 'Vua, quốc vương.', 'The king wore a gold crown.'),
  ('knee', '/niː/', 'Đầu gối.', 'The water reached up to my knee in the pool.'),
  ('knife', '/naɪf/', 'Con dao.', 'The knife cut through the apple easily.'),
  ('lab', '/læb/', 'Phòng thí nghiệm; phòng pha chế.', 'The sample was tested in the lab.'),
  ('lady', '/ˈleɪdi/', 'Vợ, phu nhân.', 'She is a lady of great wealth and grace.'),
  ('lake', '/leɪk/', 'Chất màu đỏ tía (chế từ sơn).', 'The artist used lake to make the fabric red.'),
  ('lamp', '/læmp/', 'Đèn.', 'Turn on the electric lamp to see better.'),
  ('laptop', '/ˈlæptɒp/', 'Máy tính laptop, máy tính xách tay.', 'I write notes on my laptop every day.'),
  ('laughter', '/ˈlɑːftə(r)/', 'Sự cười, tiếng cười.', 'The room was filled with loud laughter.'),
  ('law', '/lɔː/', 'luật; quy luật, định luật; điều lệ, phép tắc.', 'The law protects the rights of every citizen.'),
  ('lawyer', '/ˈlɔːjə(r)/', 'Luật sư.', 'The lawyer gave clear advice about the contract.'),
  ('leader', '/ˈliːdə(r)/', 'Lãnh tụ, người lãnh đạo, người chỉ huy, người hướng dẫn, người chỉ đạo.', 'She is a strong leader in our class.'),
  ('learning', '/ˈlɜːnɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của learn.', 'Learning new words takes daily practice.'),
  ('lecture', '/ˈlektʃə(r)/', 'Bài diễn thuyết; bài lên lớp; bài thuyết trình; bài nói chuyện.', 'The lecture covered basic grammar.'),
  ('lemon', '/ˈlɛmən/', 'Cá bơn lêmon.', 'The fish market sold a fresh lemon.'),
  ('lend', '/lend/', 'Cho vay, cho mượn.', 'Can you lend me your pen for a moment?'),
  ('lifestyle', '/ˈlaɪfstaɪl/', 'lối sống', 'His lifestyle was not a good example for young people.'),
  ('lift', '/lɪft/', 'Sự nâng lên, sự nhấc lên; sự nâng cao, sự nhấc cao.', 'The lift made the box easy to carry.'),
  ('listener', '/ˈlɪsənə(r)/', 'Người nghe, thính giả.', 'You need to be a good listener today.'),
  ('lock', '/lɒk/', 'Khóa, ổ khóa.', 'Please put the jewelry under lock and key.'),
  ('look', '/ˈlʊk/', 'Cái nhìn, cái ngó, cái dòm.', 'Can I have a look at your new car?'),
  ('lorry', '/ˈlɒri/', 'Xe tải ((cũng) motor lorry).', 'The lorry carried boxes to the store.'),
  ('luck', '/lʌk/', 'Vận, sự may rủi.', 'I wish you good luck with your new job.'),
  ('mail', '/meɪl/', 'Áo giáp.', 'The knight cleaned his heavy mail.'),
  ('manager', '/ˈmænɪdʒə(r)/', 'Người quản lý, quản đốc, giám đốc; người trông nom; người nội trợ.', 'The manager checked every room before closing.'),
  ('manner', '/ˈmænə(r)/', 'Cách, lối, kiểu.', 'Her manner was calm and friendly.'),
  ('marry', '/ˈmæri/', 'Cưới (vợ), lấy (chồng).', 'They plan to marry next spring.'),
  ('mathematics', '/ˌmæθəˈmætɪks/', 'Môn toán, toán học.', 'She is studying pure mathematics at the university.'),
  ('maths', '/mæθs/', 'Môn toán, toán học.', 'Maths helps children solve daily problems.'),
  ('memory', '/ˈmeməri/', 'Sự nhớ, trí nhớ, ký ức.', 'I have a very good memory for names.'),
  ('mind', '/maɪnd/', 'Tâm, tâm trí, tinh thần.', 'A healthy body requires a healthy mind.'),
  ('mirror', '/ˈmɪrə(r)/', 'Gương.', 'A plane mirror gives specular reflection, while a rough coating on the mirror produces diffuse reflection.'),
  ('monkey', '/ˈmʌŋki/', 'Con khỉ.', 'The monkey climbed the tree quickly.'),
  ('moon', '/muːn/', 'Mặt trăng.', 'The moon looks very bright tonight.'),
  ('movement', '/ˈmuːvmənt/', 'Sự chuyển động, sự vận động, sự cử động, sự hoạt động.', 'The statue remained perfectly still without any movement.'),
  ('nature', '/ˈneɪtʃə(r)/', 'Tự nhiên, thiên nhiên, tạo hóa.', 'We must respect the power of nature around us.'),
  ('neck', '/nek/', 'Cổ (người, súc vật; chai, lọ).', 'Be careful not to break your neck.'),
  ('need', '/niːd/', 'Sự cần.', 'We can help each other if need be.'),
  ('noise', '/nɔɪz/', 'Tiếng; tiếng ồn, tiếng om sòm, tiếng huyên náo.', 'The soundproofing reduced street noise before it reached the listener''s eardrum, improving conditions for hearing tests.'),
  ('nut', '/nʌt/', 'Quả hạch.', 'He cracked a nut with a stone.'),
  ('ocean', '/ˈəʊʃn/', 'Đại dương, biển.', 'The blue ocean looks beautiful from the shore.'),
  ('officer', '/ˈɒfɪsə(r)/', 'Sĩ quan.', 'The police officer helped the old lady.'),
  ('oil', '/ɔɪl/', 'Dầu.', 'Oil floats easily on top of water.'),
  ('opportunity', '/ˌɒpəˈtjuːnəti/', 'cơ hội; dịp thuận lợi', 'Sleep provides an opportunity for the body to repair itself.'),
  ('organization', '/ˌɔrɡənəˈzeɪʃən/', 'Sự tổ chức, sự cấu tạo.', 'The organization helps the poor every year.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A2 · Bộ 06', 'A2', 'Nền tảng A2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'Từ vựng cốt lõi CEFR A2 · Bộ 06' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('oven', '/ˈʌvn/', 'Lò (để hấp bánh, để dùng trong thí nghiệm hoá học).', 'The bread baked slowly in the oven.'),
  ('owner', '/ˈəʊnə(r)/', 'Người chủ, chủ nhân.', 'The owner locked the door at night.'),
  ('pain', '/peɪn/', 'Sự đau đớn, sự đau khổ (thể chất, tinh thần).', 'I feel a sharp pain in my shoulder.'),
  ('painter', '/ˈpeɪntə(r)/', 'Thợ sơn, hoạ sĩ.', 'The painter fixed the wall before lunch.'),
  ('palace', '/ˈpæləs/', 'Cung điện, lâu đài.', 'They toured the palace on a sunny morning.'),
  ('pants', '/pænts/', 'Động từ chia ở ngôi thứ ba số ít của pant', 'He pants when he runs too fast.'),
  ('parking', '/ˈpɑːkɪŋ/', 'hiện tại phân từ của park', 'He is parking the car now.'),
  ('pattern', '/ˈpætn/', 'Kiểu mẫu, gương mẫu.', 'She follows a pattern of virtues.'),
  ('pay', '/peɪ/', 'Trả (tiền lương... ); nộp, thanh toán.', 'I need to pay my monthly rent today.'),
  ('peace', '/piːs/', 'Hoà bình, thái bình, sự hoà thuận.', 'We all want peace in our beautiful world.'),
  ('penny', '/ˈpeni/', 'Đồng xu penni (1 qoành 2 silinh).', 'She found a penny under the table.'),
  ('permission', '/pəˈmɪʃn/', 'Sự cho phép, sự chấp nhận.', 'I need permission from my teacher to leave early.'),
  ('personality', '/ˌpɜːsəˈnæləti/', 'tính cách; nhân cách', 'My teacher complained to me about my personality.'),
  ('pet', '/pet/', 'Cơn giận, cơn giận dỗi.', 'She was in a pet after the long day.'),
  ('petrol', '/ˈpetrəl/', 'Dầu xăng.', 'The car needs more petrol.'),
  ('physics', '/ˈfɪzɪks/', 'Vật lý học.', 'In physics class, we used classical physics to predict the path of a falling ball.'),
  ('pilot', '/ˈpaɪlət/', 'Hoa tiêu.', 'The deep-sea pilot guided the large ship safely.'),
  ('planet', '/ˈplænɪt/', 'Hành tinh.', 'Mars is a rocky planet in our solar system.'),
  ('plate', '/pleɪt/', 'Bản, tấm phiếu, lá (kim loại).', 'Please check the battery plate for more information.'),
  ('platform', '/ˈplætfɔːm/', 'Nền, bục, bệ.', 'The speaker stood on a small platform.'),
  ('pocket', '/ˈpɒkɪt/', 'Túi (quần áo).', 'Put your keys inside your jacket pocket.'),
  ('pollution', '/pəˈluːʃn/', 'Sự làm ô uế, sự ô nhiễm, sự làm mất thiêng liêng.', 'Air pollution is a serious global problem.'),
  ('population', '/ˌpɒpjuˈleɪʃn/', 'Số dân, dân số.', 'The population is growing. (Dân số đang tăng.'),
  ('possession', '/pəˈzeʃn/', 'Quyền sở hữu; sự chiếm hữu.', 'They are in possession of the land.'),
  ('possibility', '/ˌpɒsəˈbɪləti/', 'khả năng; triển vọng', 'There is a real possibility of war.'),
  ('poster', '/ˈpəʊstə(r)/', 'Áp phích; quảng cáo.', 'The poster on the wall announced the show.'),
  ('power', '/ˈpaʊə(r)/', 'Khả năng, tài năng, năng lực.', 'I will help you to the utmost of my power.'),
  ('president', '/ˈprezɪdənt/', 'Chủ tịch (buổi họp, hội nước... ).', 'The president will give a speech at noon.'),
  ('printer', '/ˈprɪntə(r)/', 'Thợ in.', 'The printer fixed the page quickly.'),
  ('prison', '/ˈprɪzn/', 'Nhà tù, nhà lao, nhà giam.', 'The thief was sent to prison for three years.'),
  ('prize', '/praɪz/', 'Giải thưởng, phần thưởng.', 'She won the first prize in the competition.'),
  ('professor', '/prəˈfesə(r)/', 'Giáo sư (đại học).', 'The professor gave a very long lecture.'),
  ('program', '/ˈprəʊɡræm/', 'Chương trình (công tác, biểu diễn văn nghệ... ).', 'The television program starts at eight o''clock tonight.'),
  ('pronounce', '/prəˈnaʊns/', 'Tuyên bố.', 'The doctor will pronounce a patient out of danger soon.'),
  ('provide', '/prəˈvaɪd/', 'Chuẩn bị đầy đủ, dự phòng.', 'Please provide assistance to the new students.'),
  ('pub', '/pʌb/', 'Quán rượu, tiệm rượu.', 'We met at the pub after work.'),
  ('publish', '/ˈpʌblɪʃ/', 'Công bố; ban bố (sắc lệnh... ).', 'They plan to publish the book next month.'),
  ('purpose', '/ˈpɜːpəs/', 'Mục đích, ý định.', 'What is your purpose for visiting our office?'),
  ('queen', '/ˈkwin/', 'Nữ hoàng, bà hoàng, bà chúa ((nghĩa đen) & (nghĩa bóng)).', 'The queen wore a beautiful gold crown.'),
  ('race', '/reɪs/', 'Nòi.', 'They discussed the race today.'),
  ('railway', '/ˈreɪlweɪ/', 'Đường sắt, đường xe lửa, đường ray.', 'The railway runs across the valley.'),
  ('react', '/riˈækt/', 'Tác động trở lại, ảnh hưởng trở lại, phản ứng lại.', 'Hot weather can react quickly to metal tools.'),
  ('receive', '/rɪˈsiːv/', 'Nhận, lĩnh, thu.', 'Did you receive the news about the party?'),
  ('reception', '/rɪˈsepʃn/', 'Sự nhận, sự thu nhận, sự lĩnh.', 'Their warm reception made us feel welcome.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A2 · Bộ 07', 'A2', 'Nền tảng A2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'Từ vựng cốt lõi CEFR A2 · Bộ 07' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('recipe', '/ˈresəpi/', 'Công thức (bánh, món ăn, thuốc pha chế).', 'This recipe uses only five simple ingredients.'),
  ('recommend', '/ˌrekəˈmend/', 'Giới thiệu, tiến cử (người, vật... ).', 'can you recommend me a good English dictionary?'),
  ('recording', '/rɪˈkɔːdɪŋ/', 'hiện tại phân từ của record', 'He is recording the lesson for later.'),
  ('recycle', '/ˌriːˈsaɪkl/', 'Tái sinh (vật liệu đã dùng để dùng lại).', 'We recycle paper to save resources.'),
  ('refuse', '/rɪˈfjuːz/', 'Đồ thừa, đồ thải, đồ bỏ đi; rác rưởi.', 'Please throw the refuse into the bin.'),
  ('region', '/ˈriːdʒən/', 'Vùng, miền.', 'They live in a beautiful mountainous region.'),
  ('relationship', '/rɪˈleɪʃnʃɪp/', 'Mối quan hệ, mối liên hệ.', 'We need to improve the relationship between departments.'),
  ('reply', '/rɪˈplɑɪ/', 'Câu trả lời, lời đáp.', 'I received your reply in the mail today.'),
  ('researcher', '/rɪˈsɜːtʃɜː/', 'Nhà nghiên cứu.', 'The researcher studied birds in the forest.'),
  ('rest', '/rest/', 'Sự nghỉ ngơi; lúc nghỉ ngơi; giấc ngủ.', 'They took a day of rest at the beach.'),
  ('ride', '/ˈrɑɪd/', 'Sự đi chơi, cuộc đi chơi (bằng ngựa, xe đạp, xe ô tô, xe buýt, xe lửa...).', 'We went for a long ride in the park.'),
  ('ring', '/rɪŋ/', 'Cái nhẫn.', 'The church bells made a loud ring.'),
  ('rock', '/rɒk/', 'Đá.', 'The mountain side is made of solid rock.'),
  ('role', '/rəʊl/', 'Vai, vai trò.', 'She played the leading role in the new play.'),
  ('roof', '/ruːf/', 'Mái nhà, nóc.', 'The workers are repairing the old tiled roof.'),
  ('route', '/ruːt/', 'Tuyến đường, đường đi.', 'We are currently en route to the city.'),
  ('rubbish', '/ˈrʌbɪʃ/', 'Vật bỏ đi, rác rưởi.', 'Take out the rubbish before you go to bed.'),
  ('runner', '/ˈrʌnə(r)/', 'Người tuỳ phái (ở ngân hàng).', 'The runner carried the papers upstairs.'),
  ('running', '/ˈrʌnɪŋ/', 'Cuộc chạy đua.', 'They decided to take up the running for health.'),
  ('sailing', '/ˈseɪlɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của sail.', 'We are sailing across the lake today.'),
  ('sale', '/ˈseɪəl/', 'Sự bán.', 'This beautiful dress is now on sale.'),
  ('sauce', '/sɔːs/', 'Nước xốt.', 'Please pour some tomato sauce on my pasta.'),
  ('save', '/seɪv/', 'Sự phá bóng cứu nguy (chặn không cho đối phương ghi bàn) (bóng đá).', 'The keeper made a brilliant save.'),
  ('scene', '/siːn/', 'Nơi xảy ra.', 'The police arrived at the scene of strife.'),
  ('score', '/skɔː(r)/', 'Sổ điểm, sổ bán thắng.', 'The team managed to make a good score.'),
  ('screen', '/skriːn/', 'Bình phong, màn che.', 'A large screen of trees blocked our view.'),
  ('season', '/ˈsiːzn/', 'Mùa (trong năm).', 'Winter is my favorite season of the year.'),
  ('seat', '/siːt/', 'Ghế; vé chỗ ngồi, chỗ ngồi.', 'I would like to book a seat on the plane.'),
  ('secretary', '/ˈsekrətri/', 'Thư ký, bí thư.', 'She works as a private secretary for the director.'),
  ('series', '/ˈsɪəriːz/', 'Loạt, dãy, chuỗi, đợt.', 'I bought a series of old books.'),
  ('serve', '/sɜːv/', 'Cú giao bóng; lượt giao bóng (quần vợt... ).', 'Whose serve is it in this tennis match?'),
  ('shape', '/ʃeɪp/', 'Hình, hình dạng, hình thù.', 'This round table is perfectly spherical in shape.'),
  ('sheet', '/ʃiːt/', 'Khăn trải giường.', 'He changed the sheet on the bed.'),
  ('shoulder', '/ˈʃəʊldə(r)/', 'Vai.', 'We stood shoulder to shoulder during the storm.'),
  ('shout', '/ʃaʊt/', 'Tiếng kêu; sự la hét, sự hò hét.', 'A loud shout came from the yard.'),
  ('side', '/saɪd/', 'Mặt, bên.', 'The right side of the cloth is very soft.'),
  ('singing', '/ˈsɪŋɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của sing.', 'She is singing softly in the kitchen.'),
  ('sir', '/sɜː(r)/', 'Thưa ông, thưa ngài, thưa tiên sinh; (quân sự) thưa thủ trưởng.', 'Yes, sir, I can help you now.'),
  ('size', '/saɪz/', 'Kích thước, độ lớn.', 'What is the size of this large box?')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A2 · Bộ 08', 'A2', 'Nền tảng A2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'Từ vựng cốt lõi CEFR A2 · Bộ 08' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('skiing', '/ˈskiːɪŋ/', 'hiện tại phân từ của ski', 'He is skiing with his friends today.'),
  ('skin', '/skɪn/', 'Da, bì.', 'The snake has smooth skin on its body.'),
  ('sky', '/skaɪ/', 'bầu trời', 'The night sky was full of stars.'),
  ('sleep', '/sliːp/', 'Giấc ngủ; sự ngủ.', 'A long sleep is good for your health.'),
  ('smartphone', '/ˈsmɑːtfəʊn/', 'Điện thoại thông minh (smartphone).', 'Almost everyone carries a smartphone to communicate and browse the web today.'),
  ('smell', '/smel/', 'Mùi (hương), mùi vị, hơi; đặc tính, tính chất mà con người và động vật nhận ra khi dùng hay sử dụng mũi hoặc khứu giác của mình', 'The smell of bread filled the kitchen.'),
  ('smile', '/smaɪl/', 'Nụ cười; vẻ mặt tươi cười.', 'She had a beautiful smile on her face.'),
  ('smoke', '/sməʊk/', 'Khói.', 'A thick column of smoke rose into the air.'),
  ('smoking', '/ˈsməʊkɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của smoke.', 'Smoking is not allowed in the room.'),
  ('soap', '/səʊp/', 'Xà phòng.', 'Please pass the soap near the sink.'),
  ('soccer', '/ˈsɒkə(r)/', 'Môn bóng đá.', 'We played soccer after school yesterday.'),
  ('society', '/səˈsaɪəti/', 'xã hội', 'The word society is used in English.'),
  ('sock', '/sɒk/', 'Bít tất ngắn cổ.', 'My sock has a hole.'),
  ('soldier', '/ˈsəʊldʒə(r)/', 'Lính, quân lính, binh sĩ, quân nhân.', 'A brave soldier fought for his country''s freedom.'),
  ('speaker', '/ˈspiːkə(r)/', 'Người nói, người diễn thuyết.', 'The speaker stood up and began to talk.'),
  ('speech', '/spiːtʃ/', 'Khả năng nói, năng lực nói.', 'He lost the power of speech recently.'),
  ('speed', '/spiːd/', 'Sự mau lẹ; tốc độ, tốc lực.', 'The speed recorded by the radar gun is the car''s instantaneous speed at that moment.'),
  ('spider', '/ˈspaɪdə(r)/', 'Con nhện.', 'A spider waited quietly in the corner.'),
  ('spoon', '/spuːn/', 'Cái thìa.', 'Please pass me a spoon for the soup.'),
  ('stair', '/steə(r)/', 'Bậc thang.', 'He sat on the top stair.'),
  ('stamp', '/stæmp/', 'Tem.', 'She saw the stamp yesterday.'),
  ('start', '/stɑːt/', 'Lúc bắt đầu, buổi đầu.', 'It was difficult work at the start.'),
  ('stay', '/steɪ/', 'Dây néo (cột buồm... ).', 'The mast needed a strong stay.'),
  ('steal', '/stiːl/', 'Ăn cắp, ăn trộm.', 'Do not steal my pen again.'),
  ('step', '/step/', 'Bước, bước đi; bước khiêu vũ.', 'Please take one step forward into the room.'),
  ('stomach', '/ˈstʌmək/', 'Dạ dày.', 'My stomach felt full after lunch.'),
  ('stone', '/stəʊn/', 'Đá.', 'The old wall is as hard as a stone.'),
  ('storm', '/stɔːm/', 'Dông tố, cơn bão.', 'The storm brought heavy rain and strong winds.'),
  ('stress', '/stres/', 'Sự căng thẳng.', 'Too much stress can hurt your sleep.'),
  ('succeed', '/səkˈsiːd/', 'Kế tiếp, tiếp theo.', 'She succeeded her brother in the role.'),
  ('support', '/səˈpɔːt/', 'Sự ủng hộ.', 'She gave her full support to the new plan.'),
  ('suppose', '/səˈpəʊz/', 'Giả sử, giả thiết, giả định.', 'Suppose we leave early tomorrow.'),
  ('surprise', '/səˈpraɪz/', 'Sự ngạc nhiên.', 'His surprise was visible on his face.'),
  ('symbol', '/ˈsɪmbl/', 'Vật tượng trưng.', 'The dove is a common symbol of peace.'),
  ('tablet', '/ˈtæblət/', 'Tấm, bản, thẻ, phiến (bằng gỗ, ngà để viết, khắc).', 'He wrote the date on the tablet.'),
  ('task', '/tɑːsk/', 'Nhiệm vụ, nghĩa vụ, phận sự.', 'Cleaning the entire house is a difficult task.'),
  ('teaching', '/ˈtiːtʃɪŋ/', 'Sự dạy, sự giảng dạy; sự dạy bảo.', 'Teaching takes patience and clear speech.'),
  ('technology', '/tekˈnɒlədʒi/', 'Kỹ thuật; kỹ thuật học.', 'Technology changes the way we study.'),
  ('temperature', '/ˈtemprətʃə(r)/', 'Nhiệt độ.', 'By the zeroth law of thermodynamics, the thermometer can compare samples in thermal equilibrium with it at the same temperature.'),
  ('term', '/tɜːm/', 'Hạn, giới hạn, định hạn.', 'They set a strict term for all future expenses.'),
  ('thief', '/θiːf/', 'Kẻ trộm, kẻ cắp.', 'A thief took my bicycle from the yard.'),
  ('thinking', '/ˈθɪŋkɪŋ/', 'Sự suy nghĩ, sự nghĩ ngợi, sự trầm tư.', 'Her thinking was calm and clear during the test.'),
  ('third', '/θɜːd/', 'Thứ ba.', 'We will meet on the third day of next week.'),
  ('thought', '/θɔːt/', 'ý nghĩ', 'That thought stayed with him all day.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR A2 · Bộ 09', 'A2', 'Nền tảng A2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'A2' AND TenBo = 'Từ vựng cốt lõi CEFR A2 · Bộ 09' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('throw', '/θrəʊ/', 'Sự ném, sự vứt, sự quăng, sự liệng.', 'One throw sent the ball over the fence.'),
  ('tie', '/taɪ/', 'Dây buộc, dây cột, dây trói; dây giày.', 'Use a tie to hold the boxes shut.'),
  ('tip', '/tɪp/', 'Tiền boa.', 'He left a small tip on the table.'),
  ('tool', '/tuːl/', 'Dụng cụ, đồ dùng.', 'This tool can cut wood neatly.'),
  ('tour', '/tʊə(r)/', 'Cuộc đi, cuộc đi du lịch.', 'They went on a tour round the world.'),
  ('tourism', '/ˈtʊərɪzəm/', 'Sự du lịch.', 'Tourism supports many small shops here.'),
  ('towel', '/ˈtaʊəl/', 'Khăn lau; khăn tắm.', 'He grabbed a towel after swimming.'),
  ('tower', '/ˈtaʊə(r)/', 'Tháp.', 'The old clock tower stands in the center.'),
  ('track', '/træk/', 'Dấu, vết.', 'The car left a clear track in the mud.'),
  ('tradition', '/trəˈdɪʃn/', 'Sự truyền miệng, truyền khẩu (truyện cổ tích, phong tục tập quán... từ đời nọ qua đời kia).', 'That recipe lives on through family tradition.'),
  ('trainer', '/ˈtreɪnə(r)/', 'Người dạy (súc vật).', 'The trainer taught the dog to sit.'),
  ('traveller', '/ˈtrævlər/', 'Người đi du lịch, người du hành.', 'The traveller carried a small bag.'),
  ('trouble', '/ˈtrʌbl/', 'Điều lo lắng, điều phiền muộn.', 'I am in big trouble because of my mistake.'),
  ('truck', '/trʌk/', 'Sự trao đổi, sự đổi chác.', 'The truck was fair and simple.'),
  ('understanding', '/ˌʌndəˈstændɪŋ/', 'Sự hiểu biết, sự am hiểu.', 'She has a profound understanding of ancient history.'),
  ('uniform', '/ˈjuːnɪfɔːm/', 'Đồng dạng, cùng một kiểu, giống nhau.', 'All students must wear a uniform to school.'),
  ('unit', '/ˈjuːnɪt/', 'Một, một cái.', 'One unit is enough for this lesson.'),
  ('use', '/juːz/', 'Sự dùng; cách dùng.', 'We should put these tools to use.'),
  ('user', '/ˈjuːzə(r)/', 'Người dùng, người hay dùng.', 'Every telephone user should know how to stay safe.'),
  ('valley', '/ˈvæli/', 'Thung lũng.', 'The village sits in a green valley.'),
  ('van', '/væn/', 'Tiền đội, quân tiên phong.', 'The van led the soldiers forward.'),
  ('virus', '/ˈvaɪrəs/', 'Virut.', 'The scientist studied the virus under a microscope.'),
  ('voice', '/vɔɪs/', 'Tiếng, tiếng nói, giọng nói ((nghĩa đen) & (nghĩa bóng)).', 'She spoke in a very loud voice.'),
  ('wait', '/weɪt/', 'Sự chờ đợi; thời gian chờ đợi.', 'There was a long wait at the airport.'),
  ('war', '/wɔː(r)/', 'Chiến tranh.', 'They must avoid an aggressive war.'),
  ('wash', '/wɒʃ/', 'Sự tắm rửa, sự tắm gội, sự rửa ráy.', 'I need to have a wash before we go out.'),
  ('washing', '/ˈwɒʃɪŋ/', 'hiện tại phân từ của wash', 'She is washing the dishes now.'),
  ('wave', '/weɪv/', 'Sóng, làn sóng ((nghĩa đen) & (nghĩa bóng)).', 'Each bead moves locally as the wave passes, although the wave motion extends along the whole string.'),
  ('web', '/web/', 'Vi dệt; tấm vi.', 'A spider spun a web in the corner.'),
  ('wedding', '/ˈwedɪŋ/', 'hiện tại phân từ của wed', 'They are wedding the two families.'),
  ('weight', '/weɪt/', 'Trọng lượng, sức nặng.', 'The astronauts feel weightless in orbit, and this weightlessness makes a scale read zero apparent weight even though Earth''s pull still gives them weight.'),
  ('wind', '/waɪnd/', 'Gió.', 'The north wind blew very hard last night.'),
  ('winner', '/ˈwɪnə(r)/', 'Người được cuộc, người thắng; con vật thắng trong cuộc đua (ngựa... ).', 'She was the clear winner in the race.'),
  ('wish', '/wɪʃ/', 'Lòng mong muốn, lòng ao ước; lòng thèm muốn.', 'It was my secret wish to travel alone.'),
  ('wood', '/wʊd/', 'Gỗ.', 'This table is made of high quality wood.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Accounting', 'B1', 'Accounting', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Accounting' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('accounting', '/ə''kauntiɳ/', 'Công việc kế toán', 'Good accounting is needed in all businesses. — Việc kế toán tốt là cần thiết cho mọi công việc làm ăn.'),
  ('accountant', '/əˈkaʊnt(ə)nt/', 'Kế toán viên', 'He is not sure if he owes tax on this, but is meeting his accountant this week to discuss the issue. — Ông ấy không chắc nếu ông nợ thuế về điều này, nhưng sẽ gặp kế toán của mình trong tuần này để thảo luận về vấn đề này.'),
  ('build up', '/''bildʌp/', 'Xây dựng dần lên', 'The firm has to build up a solid reputation for itself. — Công ty phải xây dựng dần lên danh tiếng vững chắc cho chính mình.'),
  ('debt', '/det/', 'Nợ, món nợ', 'The banks are worried about your increasing debt. — Các ngân hàng lo lắng về khoản nợ đang gia tăng của anh.'),
  ('outstanding', '/aut''stændiɳ/', 'Còn tồn tại, chưa giải quyết xong, chưa trả nợ', 'She has outstanding debts of over £500. — Cô ấy còn khoản nợ hơn 500 triệu bảng Anh.'),
  ('profitably', '/ˌprɒfɪtəˈbɪləti/', 'Có lợi, có ích, sinh lãi, sinh lợi', 'We invested in the stock market profitably. — Công ty đã đầu tư sinh lợi vào thị trường chứng khoán.'),
  ('reconcile', '/''rekənsail/', 'Chỉnh lý, làm cho phù hợp/nhất trí, hòa giải', 'The accountant found the error when she reconcile the account. — Nhân viên kế toán tìm ra lỗi khi cô ấy chỉnh lý tài khoản (sửa lại tài khoản cho đúng).'),
  ('turnover', '/ˈtɜːnəʊvə(r)/', 'Doanh số, doanh thu', 'An annual turnover of $75 million. — Doanh thu hàng năm là $ 75.000.000.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Airlines', 'B1', 'Airlines', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Airlines' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('deal with', '/diːl wɪð/', 'Giải quyết, đối phó, xử lý; bàn về cái gì, thỏa thuận về cái gì', 'Ticket agents must courteously deal with irate customers. — Đại lý bán vé phải đối xử nhã nhặn với những khách hàng nổi giận.'),
  ('destination', '/,desti''neiʃn/', 'Nơi đến, nơi tới, đích đến, mục đích', 'The next destination is Ha Long bay. — Điểm đến tiếp theo là vịnh Hạ Long.'),
  ('distinguish', '/dis''tiɳgwiʃ/', 'Phân biệt, nhận ra, nhận biết; phân thành, chia thành, xếp thành loại', 'We must distinguish between two kinds of holidays. — Chúng ta phải phân biệt giữa hai loại lễ.'),
  ('economize', '/i:''kɔnəmaiz/', 'Tiết kiệm, giảm chi', 'My travel agent knows I like to economize and always looks out for the best prices for me. — Người đại lý du lịch của tôi biết tôi thích tiết kiệm và luôn tìm cho tôi giá tốt nhất.'),
  ('equivalent', '/i''kwivələnt/', 'Tương đương', 'The food the airline serves in business class is equivalent to that served in first class. — Đồ ăn mà hãng hàng không phục vụ cho vé hạng thường thì tương đương với đồ ăn được phục vụ cho vé hạng nhất.'),
  ('expense', '/iks''pens/', 'Chi phí', 'Buying a new house needs a lot of expense. — Mua một ngôi nhà mới cần rất nhiều chi phí.'),
  ('extend', '/iks''tend/', 'Gia hạn, kéo dài (thời hạn...)', 'There are plans to extend the subway line in this city. — Có kế hoạch để mở rộng đường tàu điện ngầm trong thành phố này.'),
  ('prospective', '/prəˈspektɪv/', '(thuộc) tương lai, triển vọng; về sau, sắp tới', 'I narrowed my list of prospective destinations to my three top choices. — Tôi rút gọn danh sách các điểm đến triển vọng đối với tôi xuống còn 3 chọn lựa.'),
  ('substantially', '/səb''stænʃəli/', 'Về thực chất, về bản chất, về cơ bản; lớn lao, đáng kể', 'The airline I work for had a substantially higher rating for customer satisfaction than our competitors had. — Hãng hàng không mà tôi đang làm việc có thứ hạng về sự hài lòng của khách hàng cao hơn đáng kể thứ hạng mà các đối thủ có.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Apply and Interviewing', 'B1', 'Apply and Interviewing', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Apply and Interviewing' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('be ready for', NULL, 'Sẵn sàng cho', 'Thanks to her careful research, the applicant felt that she was ready for the interview with the director of the program. — Nhờ sự nghiên cứu cẩn thận của mình, người xin việc thấy rằng cô ta đã sẵn sàng cho cuộc phỏng vấn với người giám đốc của chương trình.'),
  ('call in', '/A/', 'Yêu cầu, mời tới', 'The HR manager called in all the qualified applicants for a 2nd interview. — Giám đốc nhân sự mời tất cả các ứng viên đủ điều kiện cho một cuộc phỏng vấn lần 2.'),
  ('confidence', '/''kɔnfidəns/', 'Sự tin tưởng, sự tin cậy', 'I have confidence in Mai because she is my close friend. — Tôi tin tưởng Mai vì cô ấy là bạn thân của tôi.'),
  ('constantly', '/''kɔnstəntli/', 'Luôn luôn, liên tục, liên miên', 'The company is constantly looking for highly trained employees. — Công ty không ngừng tìm kiếm những nhân viên được đào tạo tốt.'),
  ('follow up', '/fˈɒləʊ ˈʌp/', '(v) theo sau, bám riết', 'Always follow up an interview with a thank-you note — Luôn bám sát một cuộc phỏng vấn với một lá thư cám ơn ngắn.'),
  ('hesitant', '/''hezitənt/', 'Do dự, lưỡng lự, ngập ngừng', 'Marla was hesitant about negotiating a higher salary. — Marla lưỡng lự về việc thương lượng một mức lương cao hơn.'),
  ('present', '/pri''zent/', 'Đưa ra, bày tỏ, giới thiệu', 'He presented the report to his colleagues at the meeting. — Anh ta đã trình bày bản báo cáo của mình với đồng nghiệp ở cuộc họp.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Banking', 'B1', 'Banking', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Banking' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('balance', '/''bæləns/', 'Quyết toán', 'It took him over an hour to balance his checkbook. — Nó lấy mất của anh hơn một tiếng đồng hồ để quyết toán tập chi phiếu.'),
  ('cautiously', '/ˈkɔːʃəsli/', '‹một cách› thận trọng, cẩn thận', 'Act cautiously when signing contracts and read them thoroughly first. — Hành động thận trọng khi ký các hợp đồng và trước hết hãy đọc chúng kỹ lưỡng.'),
  ('deduct', '/di''dʌkt/', 'Lấy đi, trừ đi, khấu trừ', 'By deducting the monthly fee from her checking account, Yi was able to make her account balance. — Do việc khấu trừ tiền thù lao hàng tháng vào tài khoản vãng lai, Yi đã có thể thực hiện cân bằng thu chi tài khoản của mình.'),
  ('dividend', '/''dividend/', 'Tiền lãi cổ phần, tiền được cuộc, cái bị chia, số bị chia (toán)', 'The dividend was calculated and distributed to the group. — Cổ tức được tính toán và phân bổ theo nhóm.'),
  ('down payment', '/daʊn ˈpeɪmənt/', 'Phần tiền trả trước ban đầu', 'By making a large down payment, the couple saved a great deal in mortgage interest. — Bằng việc trả trước một phần lớn, đôi vợ chồng tiết kiệm được một khoản lãi cầm cố cao.'),
  ('restricted', '/ris''triktid/', 'Bị hạn chế, bị giới hạn', 'Access to the safe deposit box vault is restricted to key holders. — Việc vào hầm két bạc được hạn chế trong những người giữ chìa khóa.'),
  ('signature', '/''signitʃə/', 'Chữ ký, ký hiệu, dấu hiệu', 'The customer''s signature was kept on file for identification purposes. — Chữ ký của khách hàng được lưu trên file nhằm mục đích nhận dạng.'),
  ('take out', '/A/', 'Rút (tiền)', 'When can I take money out of bank? — Khi nào tôi có thể rút tiền khỏi ngân hàng'),
  ('transaction', '/træn''zækʃn/', 'Sự giao dịch, công việc kinh doanh', 'Banking transaction will appear on your monthly statement. — Giao dịch ngân hàng sẽ xuất hiện trong thông báo tài khoản ngân hàng mỗi tháng.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Board Meeting & Committees', 'B1', 'Board Meeting & Committees', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Board Meeting & Committees' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('adhere to', '/ədˈhɪə(r) tə/', 'Tuân thủ, giữ vững', 'The chairman never wants to adhere to his own rules. — Vị chủ tịch chẳng bao giờ muốn giữ vững những quy tắc của riêng ông ta.'),
  ('agenda', '/ə´dʒendə/', 'Đề tài thảo luận, chương trình nghị sự', 'Newspapers have been accused of trying to set the agenda for the government. — Báo chí đã bị buộc tội cố gắng thiết lập chương trình nghị sự của chính phủ.'),
  ('bring up', '/brɪŋ ʌp/', 'Đưa ra', 'Can you bring up the main menu again? — Bạn có thể đưa lại thực đơn cho tôi xem được không ?'),
  ('conclude', '/kən''klu:d/', 'Kết luận, quyết định', 'After long discussions, the board has concluded that the project has to be canceled. — Sau những cuộc tranh luận dài, ủy ban đã kết luận rằng dự án phải bị hủy bỏ.'),
  ('go ahead', '/ɡəʊ əˈhed /', 'Sự được phép (làm gì)', 'The manager was just waiting for the go ahead from her boss before mailing the report. — Người trưởng phòng đang chờ sự cho phép từ sếp của cô ta trước khi gửi báo cáo.'),
  ('periodically', '/ˌpɪəriˈɒdɪkli/', 'Định kỳ, thường kỳ, chu kỳ', 'The group tried to meet periodically. — Nhóm đã cố gắng gặp gỡ định kỳ.'),
  ('progress', '/ˈprəʊɡrɛs/', 'Sự tiến bộ, sự tiến triển', 'The doctor said that he was making good progress after the surgery. — Bác sỹ nói rằng anh ấy đang có tiến triển tốt sau cuộc phẫu thuật.'),
  ('waste', '/weɪst/', 'Lãng phí', 'Don''t waste your money on that game. — Đừng lãng phí tiền của bạn vào trò chơi đó.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Business Planning', 'B1', 'Business Planning', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Business Planning' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('demonstrate', '/''demənstreit/', 'Bày tỏ, biểu lộ, cho thấy; chứng minh, giải thích', 'Let me demonstrate to you some of the difficulties we are facing. — Hãy để tôi trình bày cho bạn một số khó khăn mà chúng ta đang phải đối mặt.'),
  ('primarily', '/''praimərili/', 'Trước hết, đầu tiên; chính, chủ yếu, quan trọng nhất', 'The developers are thinking primarily of how to enter the South American market. — Những nhà phát triển quan tâm nhất đến việc làm sao để xâm nhập thị trường Nam Mỹ.'),
  ('risk', '/rɪsk/', 'Nguy cơ, sự nguy hiểm, sự rủi ro', 'The primary risk for most start-up businesses is insufficient capital. — Nguy cơ lớn nhất đối với hầu hết các cuộc khởi nghiệp là thiếu vốn.'),
  ('substitution', '/,sʌbsti''tju:ʃn/', 'Sự đổi, sự thay thế', 'Your substitution of fake names for real ones makes the document seem insincere. — Việc anh lấy tên giả thay cho tên thật khiến cho tài liệu có vẻ như không thành thật.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Car Rentals', 'B1', 'Car Rentals', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Car Rentals' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('confusion', '/kən''fju:ʤn/', 'Sự bối rối, sự nhầm lẫn', 'To avoid any confusion about renting the car, Yolanda asked her travel agent to make the arrangements on her behalf. — Để tránh bất kỳ nhầm lẫn nào trong việc thuê xe, Yolanda đã yêu cầu người đại lý du lịch thực hiện dàn xếp thay mặt cho cô ấy.'),
  ('disappoint', '/,disə''pɔint/', 'Làm thất vọng', 'Leila was disappointed to discover that no rental cars were available the weekend she wished to travel. — Leila thất vọng khi phát hiện ra rằng không có xe thuê vào dịp cuối tuần mà cô muốn đi du lịch.'),
  ('intend', '/in''tend/', 'Có ý định, có mục đích', 'Do you intend to return the car to this location or to another location? — Anh định quay xe về chỗ này hay là chạy đến chỗ khác?'),
  ('license', '/''laisəns/', 'Giấy phép, chứng chỉ, bằng', 'A driver''s license allows you to operate a motor vehicle legally. — Giấy phép lái xe hạng A cho phép bạn lái xe mô tô một cách hợp pháp.'),
  ('tempt', '/tempt/', 'Xúi giục, cám dỗ', 'I am tempted by the idea of driving across the country instead of flying. — Tôi bị cám dỗ bởi ý tưởng lái xe xuyên qua đất nước thay vì đi máy bay.'),
  ('tier', '/''taiə/', 'Tầng, lớp, hạng', 'If you are on a budget, I suggest you think about renting a car from our lowest tier. — Nếu anh chỉ có một số tiền nhỏ, tôi đề nghị anh hãy suy nghĩ về việc thuê một chiếc xe thuộc hạng thấp nhất của chúng tôi.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Computers and the Internet', 'B1', 'Computers and the Internet', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Computers and the Internet' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('access', '/ˈækses/', 'Quyền truy cập, sự tiếp cận', 'I cannot easily get access to the Internet. — Tôi không thể dễ dàng có được quyền truy cập vào Internet.'),
  ('allocate', '/ˈæləkeɪt/', 'Cấp cho, phân phối', 'The office manager did not allocate enough money to purchase software. — Người quản lý văn phòng không cấp đủ tiền để mua sắm phần mềm.'),
  ('delete', '/di''li:t/', 'Xóa đi, bỏ đi', 'The technicians deleted all the data on the disk accidentally. — Kỹ thuật viên đã vô tình xóa mọi dữ liệu trên đĩa.'),
  ('failure', '/''feiljə/', 'Trượt, thất bại', 'The success or failure of the plan depends on you. — Kế hoạch thành công hay thất bại là phụ thuộc vào bạn.'),
  ('figure out', '/ˈfɪɡə/', 'Đoán ra, giải ra', 'By examining all of the errors, the technicians were able to figure out how to fix the problem. — Bằng cách xem xét mọi lỗi, các kỹ thuật viên đã có thể tìm ra cách để sửa chữa các sự cố.'),
  ('ignore', '/ig''nɔ:/', 'Bỏ qua, phớt lờ', 'He ignored all the things she said. — Anh ấy phớt lờ tất cả những gì cô ấy nói.'),
  ('shut down', '/ʃʌt/', 'Tắt máy, ngừng hoạt động', 'Please shut down the computer before you leave. — Vui lòng tắt máy trước khi bạn ngừng làm việc.'),
  ('warning', '/''wɔ:niɳ/', 'Sự cảnh báo', 'The red flashing light gives a warning to users that the battery is low. — Ánh sáng nhấp nháy màu đỏ đưa ra sự cảnh báo với người dùng rằng pin bị cạn.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Conference', 'B1', 'Conference', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Conference' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('arrangement', '/ə''reindʤmənt/', 'Sự sắp xếp', 'The travel arrangements were taken care of by Sara, Mr. Billing''s capable assistant. — Việc thu xếp chuyến đi được chịu trách nhiệm bởi Sara, trợ lý có năng lực của ông Billing.'),
  ('attend', '/ə''tend/', 'Tham dự, có mặt', 'We expect more than 100 members to attend the annual meeting. — Chúng tôi hy vọng hơn 100 thành viên đến tham dự cuộc họp thường niên.'),
  ('get in touch', '/ɡɛt ɪn tʌtʃ/', 'Liên lạc với', 'As soon as we arrive at the hotel, we will get in touch with the manager about the unexpected guests. — Ngay khi chúng tôi đến khách sạn, chúng tôi sẽ liên hệ với giám đốc về những vị khách không mời mà đến.'),
  ('location', '/lou''keiʃn/', 'Vị trí', 'The location of the meeting was changed from the Red Room to the Green Room. — Vị trí họp đã được thay đổi từ phòng Đỏ sang phòng Xanh.'),
  ('overcrowded', '/əʊvəˈkraʊdɪd/', 'Chật ních, đông nghịt', 'Too many poor people are living in overcrowded conditions. — Có quá nhiều người nghèo đang sống trong điều kiện chật chội.'),
  ('register', '/''redʤistə/', 'Đăng ký', 'You can register this mail for an additional $2.2. — Anh ấy có thể gửi đảm bảo thư này với một khoản 2.2 đô-la phí bổ sung.'),
  ('select', '/si''lekt/', 'Chọn lựa, chọn lọc', 'They were selected to match her clothes. — Chúng đã được chọn để hợp với trang phục của cô ấy.'),
  ('session', '/''seʃn/', 'Kỳ họp, buổi họp', 'The morning sessions tend to fill up first, so sign up early. — Các phiên họp sáng có khuynh hướng kín chỗ trước hết, vì vậy hãy đăng ký sớm.'),
  ('take part in', '/teɪk pɑːt ɪn/', 'Tham dự, tham gia', 'We could not get enough people to take part in the meeting, so we canceled it. — Chúng tôi không có đủ người tham dự cuộc họp, vì vậy chúng tôi hủy bỏ nó.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Contracts', 'B1', 'Contracts', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Contracts' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('abide by', '/ə''baid/', 'Tôn trọng, tuân theo, giữ (lời)', 'The two parties agreed to abide by the judge''s decision. — Hai bên đã đồng ý tuân theo quyết định của tòa án.'),
  ('agreement', '/ə''gri:mənt/', 'Sự đồng ý, thỏa thuận với nhau', 'According to the agreement, the caterer will also supply the flowers for the event. — Theo như thỏa thuận, nhà cung cấp lương thực thực phẩm cũng sẽ cung cấp hoa cho sự kiện.'),
  ('cancellation', '/,kænse''leiʃn/', 'Sự bãi bỏ, hủy bỏ', 'The cancellation of her flight caused her problems for the rest of the week. — Việc hủy chuyến bay đã gây cho cô ấy nhiều vấn đề trong những ngày còn lại của tuần.'),
  ('determine', '/di''tə:min/', 'Xác định, định rõ', 'After reading the contract, I was still unable to determine if our company was liable for back wages. — Sau khi đọc hợp đồng, tôi vẫn không thể biết được liệu rằng công ty của chúng tôi có phải chịu trách nhiệm hoàn trả lại lương không.'),
  ('engage', '/in''geidʤ/', 'Thu hút (sự chú ý…), giành được (tình cảm…)', 'He really wants to engage his classmates, but he doesn''t know how to do that. — Cậu ấy thực sự muốn giành được cảm tình của các bạn cùng lớp, nhưng cậu ấy không biết cách làm thế nào.'),
  ('obligate', '/''ɔbligeit/', 'Bắt buộc, ép buộc', 'The contractor was obligated by the contract to work 40 hours a week. — Nhà thầu buộc phải làm việc 40 tiếng mỗi tuần.'),
  ('resolve', '/ri''zɔlv/', 'Giải quyết', 'The manager resolved to clean out all the files at the end of the week. — Cuối tuần, người quản lý đã giải quyết bằng cách xóa sạch tất cả các dữ liệu.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Cooking As A Career', 'B1', 'Cooking As A Career', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Cooking As A Career' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('accustom to', '/əˈkʌstəm tu:/', 'Làm cho quen, tập cho quen', 'Chefs must accustom themselves to working long hours. — Các đầu bếp phải tự làm quen với việc nấu nướng trong nhiều giờ.'),
  ('apprentice', '/ə''prentis/', 'Người học việc, người mới vào nghề', 'The cooking school has an apprentice program that places students in restaurants to gain work experience. — Trường dạy nấu ăn có một chương trình học nghề là đưa học viên đến các nhà hàng để lấy kinh nghiệm làm việc.'),
  ('culinary', '/''kʌlinəri/', 'Việc bếp núc', 'The chef was widely known for his culinary artistry. — Người đầu biết được biết đến rộng rãi về nghệ thuật thuật ẩm thực của ông ấy.'),
  ('demand', '/dɪˈmɑːnd/', 'Nhu cầu', 'Higher prices reduce demand. — Giá cao hơn làm giảm nhu cầu.'),
  ('influx', '/''inflʌks/', 'Sự chảy vào, sự tràn vào', 'Due to the rise in popularity of cooking as a career, cooking schools report an influx of applications. — Vì việc gia tăng sự phổ biến của nghề nấu ăn, các trường dạy nấu ăn báo cáo một dòng chảy các đơn xin nhập học.'),
  ('profession', '/prəˈfeʃən/', 'Nghề nghiệp', 'Cooking is considered as much a profession as law or medicine. — Nấu ăn được xem là một nghề nghiệp cũng như là nghề luật hay nghề y.'),
  ('relinquish', '/ri''liɳkwiʃ/', 'Từ bỏ, buông thả', 'After Claude married Kiki, he had to relinquish his exclusive hold on the kitchen and learn to share the joys of cooking. — Sau khi Claude lấy Kiki, anh ta đã phải từ bỏ độc quyền nắm giữ nhà bếp và biết chia sẻ niềm vui nấu nướng.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Correspondence', 'B1', 'Correspondence', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Correspondence' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('beforehand', '/bi''fɔ:hænd/', 'Có sẵn, trước', 'To speed up the mailing, we should prepare the labels beforehand. — Để tăng tốc gửi thư, chúng ta nên chuẩn bị nhãn trước.'),
  ('complication', '/ˌkɑːmplɪˈkeɪʃn/', 'Sự phức tạp, sự rắc rối', 'She will have to spend two more days in the hospital due to complications during the surgery. — Cô sẽ phải mất hai ngày nữa trong bệnh viện do biến chứng trong khi phẫu thuật.'),
  ('courier', '/''kuriə/', 'Người đưa thư, người chuyển phát', 'We hired a courier to deliver the package. — Chúng tôi đã thuê một người đưa thư để phân phát các kiện hàng.'),
  ('fold', '/fould/', 'Gập, gấp', 'You should fold the omelette in half. — Bạn nên gập trứng rán làm đôi.'),
  ('layout', '/ˈleɪaʊt/', 'Sự bố trí trang giấy', 'There is no single correct layout for business letters. — Trong thư thương mại thì không có bổ cục nào là chuẩn hoàn toàn hết cả.'),
  ('petition', '/pəˈtɪʃn/', 'đơn kiến nghị, đơn thỉnh cầu', 'The petition was photocopied and distributed to workers who will collect the neccessary signatures — Đơn kiến nghị được photocopy và phân phát đến những công nhân nào sẽ thu thập chữ ký cần thiết.'),
  ('proof', '/proof/', 'Bằng chứng, chứng cớ', 'These results are a further proof of his ability. — Những kết quả này là một bằng chứng nữa về khả năng của ông.'),
  ('revise', '/ri''vaiz/', 'Đọc lại, xem lại, duyệt lại, sửa lại (bản in thử, đạo luật...)', 'The brochure was revised several times before it was sent to the printer. — Tờ bướm được duyệt lại vài lần trước khi nó được gửi đi in.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Dentist''s Office', 'B1', 'Dentist''s Office', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Dentist''s Office' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('aware', '/ə''weə/', 'Biết, nhận thức', 'My dentist made me aware that I should have an appointment twice a year. — Nha sĩ của tôi làm cho tôi biết rằng tôi nên hẹn gặp 2 lần mỗi năm.'),
  ('catch up', '/katʃ ʌp/', 'Làm kịp, kịp thời gian', 'The dental assistant was able to catch up on her paperwork in between patients. — Người trợ tá nha sĩ đã kịp làm công việc giấy tờ của mình giữa các lần khám bệnh nhân.'),
  ('encouragement', '/in''kʌridʤmənt/', 'Khuyến khích, cổ vũ, niềm động viên', 'Let me offer you some encouragement about your crooked teeth. — Để tôi sẵn sàng cho anh vài sự động viên về hàm răng lệch lạc của anh.'),
  ('evident', '/''evidənt/', 'Hiển nhiên, rõ ràng', 'The presence of a wisdom tooth was not evident until the dentist started to examine the patient. — Sự có mặt của cái răng khôn thì không rõ ràng cho đến khi nha sĩ bắt đầu khám bệnh nhân.'),
  ('illuminate', '/i''ju:mineit/', 'Chiếu sáng, làm sáng tỏ', 'Let me turn on more lights to properly illuminate the back teeth. — Để tôi bật thêm đèn để chiếu sáng đúng mức hàm răng đen.'),
  ('irritate', '/''iriteit/', 'Kích thích, làm tấy lên, làm rát', 'Aspirin irritates my stomach. — Aspirin kích ứng dạ dày của tôi.'),
  ('overview', '/´ouvə¸vju:/', 'Nhìn tồng quát, miêu tả chung, ngắn gọn', 'I did a quick overview of your teeth and they look in good shape. — Tôi đã khám tổng quát nhanh hàm răng của cô và chúng trông có vẻ tốt.'),
  ('restore', '/ris´tɔ:/', 'Hồi phục, khôi phục lại', 'The cleaning restored the whiteness of my teeth. — Việc làm sạch răng đã phục hồi độ trắng của hàm răng tôi.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Doctor''s Office', 'B1', 'Doctor''s Office', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Doctor''s Office' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('annually', '/''ænjuəli/', 'Hàng năm, từng nằm, thường niên (yearly)', 'Everyone should get a physical exam annually. — Mọi người nên đi khám sức khỏe hàng năm.'),
  ('diagnose', '/´daiəg¸nouz/', 'Chuẩn đoán', 'After considering the patient''s symptoms and looking at his test results, the doctor diagnosed the lump as benign. — Sau khi cân nhắc các triệu chứng của bệnh nhân và xem kết quả xét nghiệm của anh ta, vị bác sĩ đã chẩn đoán khối u là u lành.'),
  ('effective', '/ɪˈfektɪv/', 'Có hiệu quả, có tác dụng', 'Howard was pleased to find that the diet recommended by his doctor was quite effective. — Howard đã đã cảm thấy hài lòng khi chế độ ăn kiêng được bác sĩ dặn đã hoàn toàn có hiệu quả.'),
  ('record', '/´rekərd/', 'Hồ sơ, sổ sách, biên bản', 'You should keep a record of your expenses. — Bạn nên lưu trữ lại hồ sơ lưu trữ chi phí khám bệnh của bạn.'),
  ('serious', '/''siəriəs/', 'Nghiêm túc', 'We are always serious when working. — Chúng tôi luôn nghiêm túc khi làm việc.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Eating Out', 'B1', 'Eating Out', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Eating Out' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('excite', '/ik''sait/', 'Kích thích, kích động', 'Exotic flavor always excite me. — Những hương vị lạ/ngoại nhập luôn luôn kích thích tôi.'),
  ('flavor', '/ˈfleɪvər/', 'Hương vị, mùi thơm', 'The cook changed the flavor of the soup with a unique blend of herbs. — Người nấu bếp thay đổi mùi vị món súp bằng một sự pha trộn các loại cây cỏ độc đáo.'),
  ('ingredient', '/in''gri:djənt/', 'Thành phần, nguyên liệu', 'We want to make a special cake. To do that, we need to buy all the ingredients. — Chúng tôi muốn làm một chiếc bánh đặc biệt. Để làm được điều đó, chúng tôi cần mua đầy đủ các nguyên liệu.'),
  ('judge', '/dʒʌdʒ/', 'Phán xét, đánh giá', 'You shouldn’t judge someone by their appearance alone. — Bạn không nên đánh giá ai đó chỉ qua vẻ bề ngoài của họ.'),
  ('mix-up', '/''miks''ʌp/', 'Hỗn độn, lộn xộn', 'There was a mix-up about the ingredients and the dish was ruined. — Đã có một sự lộn xộn về các thành phần và món ăn đã bị hỏng.'),
  ('randomly', '/[''rændəmli]/', 'Ngẫu nhiên, tình cờ', 'We randomly made our selections from the menu. — Chúng tôi chọn đại (các món ăn) từ thực đơn.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Electronics', 'B1', 'Electronics', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Electronics' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('network', '/''netwə:k/', 'Kết nối, liên kết', 'More and more PCs are networked together. — Ngày càng nhiều máy tính được kết nối với nhau.'),
  ('process', '/ˈprəʊses/', 'Quá trình', 'Singing contests usually have the same process: auditions, semi-finals, and finals. — Các cuộc thi ca hát thường có quá trình giống nhau: thử giọng, bán kết, và chung kết.'),
  ('sharp', '/ʃɑ:p/', 'thông minh, láu lỉnh', 'The new employee proved how sharp she was when she mastered the new program in a few days. — Nhân viên mới đã chứng tỏ được cô ấy thông minh đến thế nào khi mà cô đã làm chủ được chương trình mới trong vài ngày.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Events', 'B1', 'Events', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Events' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('assist', '/ə''sist/', 'Giúp đỡ, có mặt', 'Bonnie hired a secretary to assist her with the many details of the event. — Bonnie đã thuê một thư ký để trợ giúp cô về rất nhiều chi tiết của sự kiện.'),
  ('coordinate', '/kou''ɔ:dneit/', 'Kết hợp', 'You should coordinate your activities with those of other groups. — Em nên kết hợp hoạt động của các em với hoạt động của các nhóm khác.'),
  ('exact', '/ig''zækt/', 'Chính xác, đúng dắn', 'We will need an exact head count by noon tomorrow. — Chúng tôi cần biết tổng số đầu người chính xác trước trưa ngày mai.'),
  ('general', '/''dʤenərəl/', 'Chung, tổng quát', 'We have a general idea of how many guests will attend. — Chúng tôi có một hình dung chung chung về việc có bao nhiêu vị khách sẽ tham dự.'),
  ('lead time', '/ˈliːdtʌɪm/', 'Khoảng thời gian ở giữa sự bắt đầu và sự hoàn thành của một quá trình', 'The lead time for reservations is unrealistic. — Khoảng thời gian cho quá trình đặt chỗ diễn ra là phi thực tế.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Financial Statements', 'B1', 'Financial Statements', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Financial Statements' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('desire', '/di''zaiə/', 'Thèm muốn, khao khát, ao ước', 'We desire to have our own home. — Chúng tôi ao ước có ngôi nhà riêng.'),
  ('forecast', '/fɔ:''kɑ:st/', 'Dự báo, dự đoán, đoán trước', 'Analysts forecast a strong economic outlook. — Các nhà phân tích dự báo một viễn cảnh kinh tế sung sức.'),
  ('level', '/''levl/', 'Cấp, cấp bậc, trình độ', 'We have never had an accountant work at such a sophisticated level before. — Trước đây chúng tôi không bao giờ có một nhân viên kế toán làm với trình độ tinh vi đến thế.'),
  ('realistic', '/riə''listik/', 'Hiện thực, thực tế', 'Stefano found that an accurate accounting gave him a realistic idea of his business''s financial direction. — Stefano thấy rằng công việc kế toán chính xác đã cho anh một ý niệm thực tế về việc quản trị tài chính trong công việc của mình.'),
  ('typically', '/ˈtɪpɪkli/', 'Tiêu biểu, điển hình', 'Office expenses typically include such things as salaries, rent, and office supplies. — Các chi phí văn phòng bao gồm tiêu biểu những thứ như là: tiền lương, tiền thuê và đồ dùng dự trữ văn phòng.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · General Travel', 'B1', 'General Travel', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · General Travel' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('announcement', '/ə''naunsmənt/', '‹sự/lời› thông báo', 'Did you hear an announcement about our new departure time? — Anh đã nghe thông báo về giờ khởi hành mới của chúng ta chưa?'),
  ('beverage', '/''bəvəridʤ/', 'Đồ uống', 'The flight attendant offered all passengers a cold beverage during the flight. — Tiếp viên hành không đã mời mọi hành khách một thức uống lạnh trong suốt chuyển bay.'),
  ('claim', '/kleɪm/', 'Đòi, đòi quyền, nhận là, tự cho là', 'I don''t claim to be an expert. — Tôi không tự cho là một chuyên gia.'),
  ('depart', '/di''pɑ:t/', 'Khởi hành, rời khỏi', 'Flights for Rome depart from Terminal 3. — Chuyến bay đi Rome khởi hành tại Trạm 3.'),
  ('embarkation', '/em''bɑ:''keiʃn/', '‹sự/quá trình› lên tàu, cho lên tàu', 'The flight creaw must check the passengers''s documents before embarkation. — Phi hành đoàn phải kiểm tra giấy tờ của hành khách trước khi cho lên máy bay.'),
  ('itinerary', '/aɪˈtɪnərəri/', 'Lộ trình', 'I had to change my itinerary when I decided to add two more countries to my vacation. — Tôi đã phải đổi lộ trình khi tôi đã quyết định thêm vào 2 quốc gia nữa cho kỳ nghỉ của tôi.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Health', 'B1', 'Health', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Health' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('alternative', '/ɔ:l''tə:nətiv/', 'Xen kẽ, thay thế, luân phiên', 'Have you thought of an alternative plan? — Bạn đã nghĩ đến kế hoạch thay thế chưa?'),
  ('aspect', '/ˈæspekt/', 'Khía cạnh', 'She felt she had looked at the problem from every aspect. — Cô ấy cảm thấy rằng cô ấy đã nhìn nhận vấn đề từ mọi khía cạnh.'),
  ('policy', '/''pɔlisi/', 'Chính sách, hợp đồng, khế ước', 'The company''s insurance policy did not cover cosmetic surgery. — Chính sách bảo hiểm của công ty không bao gồm phẫu thuật thẩm mỹ.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Hiring and Training', 'B1', 'Hiring and Training', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Hiring and Training' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('conduct', '/''kɔndəkt/', 'Tiến hành, cư xử', 'Interviews were conducted over a period of three weeks. — Các cuộc phỏng vấn được tổ chức trong suốt giai đoạn kéo dài 3 tuần.'),
  ('generate', '/''dʤenəreit/', 'Làm ra, tạo ra, phát ra', 'The new training program generated a lot of interest among employees. — Chương trình huấn luyện mới đã tạo ra nhiều lợi ích cho mỗi nhân viên.'),
  ('hire', '/''haiə/', 'Thuê, mướn; tiền trả công', 'She was hired after her third interview. — Cô ta đã được thuê sau lần phỏng vấn thứ ba.'),
  ('keep up with', '/kiːp ʌp wɪð/', 'Theo kịp, bắt kịp, đạt cho bằng được', 'Employees are encouraged to take courses in order to keep up with new developments. — Nhân viên được khuyến khích tham dự các khóa đào tạo để theo kịp sự phát triển mới.'),
  ('look up to', '/lʊk ʌp tuː/', 'Tôn kính, kính trọng, khâm phục', 'Staff members look up to the director because he has earned their respect over the years. — Tập thể nhân viên tôn kính người giám đốc vì ông đã được hưởng sự kính trọng của họ suốt những năm qua.'),
  ('on track', '/ɒn trak/', 'Theo dõi, đi tìm', 'They''re on track to make record profits — Họ đi tìm cách để tạo ra lợi nhuận đột phá.'),
  ('reject', '/''ri:dʤekt/', 'Đồ thừa, đồ bỏ, phế phẩm', 'We put the rejects in this box. — Chúng tôi để những phế phẩm vào trong hộp này.'),
  ('set up', '/''setʌp/', 'Thiết lập, tạo dựng', 'You should set up a time and place for the meeting and then inform everyone who is involved. — Bạn nên thiết lập một thời gian và địa điểm cho cuộc họp và sau đó thông báo cho tất cả những người có liên quan.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Hospitals', 'B1', 'Hospitals', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Hospitals' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('authorize', '/´ɔ:θə¸raiz/', 'Uỷ quyền, cho phép, cho quyền', 'We cannot share the test results with you until we have been authorized to do so by your doctor. — Chúng tôi không thể chia sẻ kết quả xét nghiệm với anh cho đến khi chúng tôi được cho phép làm như vậy bởi bác sĩ của anh.'),
  ('designate', '/''dezignit/', 'Chỉ rõ, định rõ', 'This floor has been designated a no-smoking area. — Tầng này được chỉ định cấm hút thuốc.'),
  ('escort', '/''esko:t/', 'Người hộ tống', 'You cannot leave the unit on your own; you''ll have to wait for an escort. — Anh không thể rời đơn vị (khoa...) một mình, anh phải chờ một người dẫn đường.'),
  ('mission', '/ˈmɪʃən/', 'Sứ mệnh, nhiệm vụ', 'The nurse explained that the mission of everyone in the unit was to make sure the patients got well as soon as possible. — Người y tá đã giải thích rằng nhiệm vụ của mọi người trong khoa là phải đảm bảo rằng các bệnh nhân khỏi bệnh càng sớm càng tốt.'),
  ('permit', '/pəˈmɪt/', 'Cho phép', 'Smoking is not permitted anywhere inside the hospital. — Hút thuốc bị cấm ở bất kỳ đâu bên trong bệnh viện.'),
  ('pertinent', '/''pɔ:tinənt/', 'Thích hợp, thích đáng, có liên quan', 'He should speak a pertinent problem. — Anh ất nên nói thẳng vào vấn đề của anh ấy.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Hotels', 'B1', 'Hotels', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Hotels' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('check-in', '//', 'Sự nhận phòng', 'Do you know your check-in time ? — Bạn có biết thời gian nhận phòng không?'),
  ('confirm', '/kənˈfɜː(r)m/', 'Xác nhận', 'Please write to confirm your reservation. — Xin vui lòng viết xác nhận cho việc đặt phòng của bạn.'),
  ('notify', '/ˈnəʊtɪfaɪ/', 'Thông báo', 'They notified the hotel that they had been delayed in traffic and would be arriving late. — Họ đã thông báo với khách sạn rằng họ đã bị chậm trễ trong giao thông và sẽ đến muộn.'),
  ('preclude', '/pri''klu:d/', 'Ngăn ngừa, loại trừ', 'The horrible rainstorm precluded us from traveling any further. — Cơn mưa giông kinh khủng đã ngăn chúng tôi du hành thêm nữa.'),
  ('reservation', '/,rezə''veiʃn/', 'Sự dành trước, sự đặt chổ trước', 'I know I made a reservation for tonight, but the hotel staff has no record of it in the system. — Tôi biết rằng tôi đã đặt chỗ tối nay, nhưng nhân viên khách sạn không lưu nó vào hệ thống.'),
  ('service', '/ˈsɜːvɪs/', 'Dịch vụ', 'The food was good but the service was very slow. — Thức ăn thì rất ngon nhưng dịch vụ thì quá tồi.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Inventory', 'B1', 'Inventory', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Inventory' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('discrepancy', '/dis''krepənsi/', '‹sự› khác nhau, trái ngược nhau', 'We easily explained the discrepancy between the two destiny. — Chúng tôi dễ dàng giải thích sự khác nhau giữa 2 số phận.'),
  ('liability', '/,laiə''biliti/', 'Nguy cơ, điều gây khó khăn trở ngại', 'The slippery steps were a terrible liability for the store. — Những bậc thềm trơn trượt là một nguy cơ tệ hại cho cửa hàng.'),
  ('reflection', '/rɪˈflekʃn/', '‹sự› phản chiếu, phản xạ, hình ảnh', 'She saw her reflection in the mirror. — Cô ấy nhìn ảnh của mình ở trong gương.'),
  ('scan', '/skæn/', 'Xem lướt, xem qua', 'He scanned through the newspaper over breakfast. — Anh ấy đã xem qua tờ báo trong lúc ăn sáng.'),
  ('tedious', '/''ti:djəs/', 'Chán ngắt, tẻ nhạt, nhạt nhẽo, buồn tẻ', 'Counting merchandise all weekend is the most tedious job I can imagine. — Kiểm đếm hàng suốt kỳ nghỉ cuối tuần là một công việc tẻ nhạt nhất tôi có thể hình dung.'),
  ('verify', '/''verifai/', 'Kiểm tra lại, thẩm tra, xác minh', 'We have no way of verifying his story. — Chúng tôi không có cách nào để xác minh câu chuyện của anh ấy.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Investment', 'B1', 'Investment', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Investment' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('commit', '/kə''mit/', 'Gửi, giao, giao phó, ủy nhiệm, ủy thác', 'It is a good idea to commit a certain percentage of your income to investments. — Ý tưởng tốt là đem một vài % nào đó thu nhập của bạn để đầu tư.'),
  ('conservative', '/kən''sə:vətiv/', 'Bảo thủ', 'My brother is the most conservative person in my family. He always thinks that his idea is right. — Em trai của tôi là người bảo thủ nhất trong gia đình. Em ấy lúc nào cũng nghĩ rằng quan điểm của em ấy là đúng.'),
  ('fund', '/fʌnd/', 'Quỹ (tiết kiệm hoặc dùng cho một hoạt động cụ thể)', 'We subscribe to the charity fund. — Chúng tôi quyên góp cho quỹ từ thiện.'),
  ('invest', '/in''vest/', 'Đầu tư', 'Don''t invest all of your time in just one project. — Đừng đầu tư tất cả thời gian của bạn vào chỉ một dự án.'),
  ('portfolio', '/pɔ:t''fouljou/', 'Danh mục đầu tư, danh sách vốn đầu tư (của 1 cty, ngân hàng...)', 'Investors are advised to have diverse portfolios. — Nhà đầu tư được khuyên nên có nhiều danh mục đầu tư khác nhau.'),
  ('pull-out', '/ˈpʊl aʊt/', 'Rút ra, rút khỏi', 'The pull-out of the bank has left the company without financing. — Sự rút lui của ngân hàng đã để mặc cho công ty không còn tài chính.'),
  ('resource', '/rɪˈsɔːs/', 'Nguồn, nguồn lực', 'The most important factor for developing the economy is human resources. — Yếu tố quan trọng nhất để phát triển kinh tế là nguồn nhân lực.'),
  ('wisely', '/waɪz/', 'Khôn ngoan, từng trải, thông thái, uyên bác', 'If you invest wisely, you will be able to retire early. — Nếu anh đầu tư khôn ngoan, anh sẽ có thể về hưu sớm.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Invoice', 'B1', 'Invoice', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Invoice' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('charge', '/tʃɑːdʒ/', 'Tính phí', 'What did they charge for the repairs? — Họ đã tính phí gì cho việc sửa chữa?'),
  ('discount', '/ˈdɪskaʊnt/', 'Sự giảm giá', 'Do you get a discount if you pay in cash? — Bạn có được sự giảm giá nếu trả bằng tiền mặt không?'),
  ('efficient', '/i''fiʃənt/', 'Có hiệu quả, có hiệu suất, có năng suất (cao)', 'The accountant was so efficient in processing the customer receipts that she had the job done before lunch. — Nhân viên kế toán làm việc hiệu quả trong việc xử lý các hóa đơn khách hàng đến nỗi cô ta đã hoàn tất công việc trước bữa trưa.'),
  ('rectify', '/''rektifai/', 'Sửa cho đúng, sửa cho ngay', 'Embarrassed at his behavior, he rectified the situation by writing a letter of apology. — Xấu hổ về thái độ của mình, anh ta đã sửa chữa tình huống bằng cách viết thư tạ lỗi.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Job Ads & Recruitment', 'B1', 'Job Ads & Recruitment', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Job Ads & Recruitment' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('abundant', '/ə''bʌndənt/', 'Nhiều, phong phú, thừa', 'The computer analyst was glad to have chosen a field in which jobs were abundant. — Người phân tích máy tính hài lòng vì đã chọn một lãnh vực mà trong đó việc làm rất nhiều.'),
  ('accomplishment', '/ə''kɔmpliʃmənt/', 'Thành tựu, thành tích; sự hoàn thành, sự làm xong', 'The success of the company was based on its early accomplishments. — Sự thành công của công ty được dựa trên những thành tựu trước đó của nó.'),
  ('bring together', '/brɪŋ təˈɡɛðə/', 'Gom lại, nhóm lại, họp lại', 'Our goal this year is to bring together the most creative group we can find. — Mục tiêu của chúng tôi trong năm nay họp thành một sáng tạo nhất.'),
  ('come up with', '/kʌm ʌp wɪð/', 'Đưa ra, phát hiện, khám phá, ý định', 'In order for that small business to succeed, it needs to come up with a new strategy. — Để những doanh nghiệp nhỏ có thể thành công thì nó cần đưa ra một chiến lược mới.'),
  ('commensurate', '/kə''menʃərit/', '(+with) xứng với, tương xứng với', 'Generally the first year''s salary is commensurate with experience and education level. — Nói chung thì tiền lương năm đầu tiên tương xứng với kinh nghiệm và trình độ học vấn.'),
  ('time-consuming', '/tʌɪm kənˈsjuːmɪŋ/', 'Tốn nhiều thời gian, dài dòng', 'Playing computer games is time-consuming. — Chơi các trò chơi máy tính tốn nhiều thời gian.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Marketing', 'B1', 'Marketing', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Marketing' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('attract', '/ə''trækt/', 'Hấp dẫn, lôi cuốn, thu hút', 'The display attracted a number of people at the convention. — Việc trưng bày đã thu hút được một số người tại hội nghị.'),
  ('consume', '/kən''sju:m/', 'Tiêu thụ, tiêu dùng', 'People consume a good deal of sugar in drinks. — Mọi người tiêu dùng một lượng đường lớn trong đồ uống.'),
  ('convince', '/kən''vins/', 'Thuyết phục', 'He convinced me that he was right. — Anh ấy đã thuyết phục tôi rằng anh ấy đã đúng.'),
  ('currently', '/ˈkʌrəntli/', 'Hiện tại, lúc này', 'Currently, customers are demanding big discounts for bulk orders. — Hiện nay, khách hàng đang đòi hỏi những khoản giảm giá nhiều cho những đơn hàng lớn.'),
  ('fad', '/fæd/', 'Mốt nhất thời', 'The mini dress was a fad once thought to be finished, but now it is making a comeback. — Váy ngắn là mốt tạm thời mỗi khi ý tưởng bị hết, nhưng hiện giờ nó đang quay trở lại.'),
  ('productive', '/prəˈdʌktɪv/', 'Có năng suất, hiệu quả', 'The managers had a very productive meeting and were able to solve many of the problems. — Người trưởng phòng có một cuộc họp rất hiệu quả và đã có thể làm sáng tỏ nhiều vấn đề.'),
  ('satisfaction', '/,sætis''fækʃn/', 'Sự hài lòng, sự thỏa mãn,', 'Your satisfaction is guaranteed or you''ll get your money back. — Sự hài lòng của bạn được bảo đảm, hoặc là bạn sẽ được nhận lại tiền của mình.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Media', 'B1', 'Media', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Media' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('assignment', '/ə''sainmənt/', '‹sự› giao việc, phân công; quy là, cho là', 'This assignment has to be turned in before midnight. — Công việc được giao này phải được thực hiện trước nửa đêm.'),
  ('constitute', '/''kɔnstitju:t/', 'Cấu thành, tạo thành, thành lập', 'What constitutes success? — Điều gì tạo nên thành công?'),
  ('decision', '/di''siʤn/', 'Quyết định', 'It is time for me to make a very important decision which can change my life. — Đã đến lúc để tôi đưa ra một quyết định quan trọng có thể thay đổi cả cuộc sống của tôi.'),
  ('disseminate', '/di''semineit/', 'Truyền bá; phổ biến, gieo rắc (khắp nơi)', 'The media disseminates news across the world. — Truyền thông đại chúng phổ biến tin tức đi khắp thế giới.'),
  ('in-depth', '/ɪn dɛpθ/', 'Cẩn thận, tỉ mỉ, chu đáo, chi tiết', 'The newspaper gave in-depth coverage of the tragic bombing. — Tờ báo đưa tin chi tiết về vụ ném bom bi thảm.'),
  ('link', '/liɳk/', 'Liên kết, chỗ nối', 'Police suspect there may be a link between the two murders. — Cảnh sát nghi ngờ có thể có một mối liên kết giữa hai vụ giết người.'),
  ('subscribe', '/səbˈskraɪb/', 'Đặt mua một cái gì đó định kỳ, đăng ký', 'We subscribe to several sports channels (= on TV). — Chúng tôi đăng ký vào một số kênh thể thao (trên TV).'),
  ('thorough', '/''θʌrə/', 'Kỹ lưỡng, tỉ mỉ', 'The story was the result of thorough research. — Bài báo là kết quả của sự nghiên cứu kỹ lưỡng.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Movies', 'B1', 'Movies', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Movies' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('combine', '/''kɔmbain/', 'Kết hợp, phối hợp', 'The director combined two previously separate visual techniques. — Đạo diễn đã kết hợp 2 kỹ xảo hình ảnh riêng biệt trước đây lại với nhau.'),
  ('disperse', '/dis''pə:s/', 'Giải tán, tan tác', 'Police dispersed the protesters with tear gas. — Cảnh sát giải tán người biểu tình bằng hơi cay.'),
  ('representation', '/,reprizen''teiʃn/', 'Đại diện, sự diễn tả', 'The film''s representation of world poverty through the character of the hungry child was quite moving. — Sự diễn tả của bộ phim về thế giới bần cùng thông qua nhân vật đứa trẻ đói khát thì khá là thương tâm.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Museums', 'B1', 'Museums', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Museums' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('acquire', '/ə''kwaiə/', 'Đạt được, thu được', 'He has acquired a good knowledge of English. — Cậu ấy đã đạt được một kiến thức tốt về tiếng Anh.'),
  ('respond', '/rɪˈspɒnd/', 'Hồi âm, phúc đáp', 'How did they respond to the news? — Họ phản ứng lại với tin tức đó như thế nào?'),
  ('spectrum', '/''spektrəm/', 'Sự phân bổ theo tính chất', 'Red and violet are at opposite ends of the spectrum. — Màu đỏ và tím được phân bổ ở hai đầu của quang phổ.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Music', 'B1', 'Music', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Music' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('available', '/əˈveɪləbl/', 'Có sẵn, sẵn sàng', 'This was the only room available. — Đây là căn phòng duy nhất có sẵn.'),
  ('category', '/ˈkætəɡɔːri/', 'Loại, hạng', 'We have various categories of goods here. — Chúng tôi có nhiều loại hàng hóa khác nhau ở đây.'),
  ('disparate', '/''dispərit/', 'Hoàn toàn khác nhau', 'Religious song cut across disparate categories of music. — Bài hát tôn giáo (thánh ca) tách hẳn ra làm thể loại âm nhạc khác biệt.'),
  ('divide', '/dɪˈvaɪd/', 'Chia ra, chia', 'The English Channel divides England from France. — Kênh Anh chia nước Anh khỏi Pháp.'),
  ('favor', '/''feivə/', 'Thích, thiện cảm', 'Sam enjoys the works of several composers but he tends to favor Mozart. — Sam thưởng thức các tác phẩm của vài nhà soạn nhạc nhưng anh có khuynh hướng thiên về Mozart hơn.'),
  ('taste', '/teist/', 'Vị giác, nếm, sở thích, thị hiếu', 'He has very good taste in music. — Anh ấy rất biết thưởng thức âm nhạc.'),
  ('urge', '/ə:dʒ/', 'Thúc giục, khuyến cáo', 'His mother urged him to study the piano. — Mẹ anh ta đã thúc giục anh ta học đàn piano.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Office Procedures', 'B1', 'Office Procedures', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Office Procedures' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('appreciation', '/ə,pri:ʃi''eiʃn/', 'Sự cảm kích', 'She shows little appreciation of good music. — Cô ấy cho thấy một chút sự đánh giá cao về thẩm mỹ âm nhạc tốt.'),
  ('be made of', '/bi: meɪd əv/', 'Làm bằng (cái gì)', 'This job will really test what you are made of. — Công việc này sẽ thật sự kiểm tra xem anh là người thế nào.'),
  ('bring in', '/brɪŋ ɪn/', 'Tuyển dụng, dẫn tới', 'The company brings in new team of project planners. — Công ty thuê một đội mới cho các nhà hoạch định dự án.'),
  ('expose', '/iks''pouz/', 'Phơi bày, bộc lộ', 'He did not want to expose his fears and insecurity to anyone. — Anh ấy không muốn để lộ sự sợ hãi và bất an của mình cho bất cứ ai.'),
  ('glimpse', '/ɡlɪmps/', 'Cái nhìn lướt qua', 'The secretary caught a glimpse of her new boss as she was leaving the office. — Cô thư ký bắt gặp ánh mắt lướt qua của người chủ mới khi cô ấy rời khỏi văn phòng.'),
  ('outdated', '/aut''deitid/', 'Hết hạn; lỗi thời, lạc hậu, cổ, hiện nay không còn dùng (obsolete)', 'Before you do a mailing, make sure that none of the addresses is outdated. — Trước khi anh gửi thư, hãy bảo đảm rằng không có địa chỉ nào hiện không còn sử dụng')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Office Technology', 'B1', 'Office Technology', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Office Technology' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('as needed', '/az niːdɪd/', 'Lúc cần thiết', 'The service contract states that repairs will be made on a basis as needed. — Hợp đồng dịch vụ nói rằng việc sửa chữa sẽ được thực hiện dựa trên cơ sở lúc cần thiết.'),
  ('be in charge of', '/bi: ɪn tʃɑːdʒ əv/', 'Chịu trách nhiệm về', 'He appointed someone to be in charge of maintaining a supply of paper in the fax machine. — Ông ấy chọn người nào đó chịu trách nhiệm duy trì việc cung cấp giấy cho máy fax.'),
  ('capacity', '/kə''pæsiti/', 'Sức chứa, dung tích', 'The new conference room is much larger and has a capacity of one hundred people. — Phòng họp mới thì lớn hơn nhiều (phòng cũ) và có khả năng chứa được một trăm người.'),
  ('durable', '/ˈdjʊərəbl/', 'Bền, lâu', 'These chairs are more durable than the first ones we looked at. — Những cái ghế này bền hơn nhiều những cái ghế đầu tiên mà chúng ta đã thấy.'),
  ('provider', '/prəˈvaɪdə(r)/', 'Nhà cung cấp', 'The department was extremely pleased with the service they received from the phone provider. — Bộ phận hết sức hài lòng với dịch vụ mà họ nhận được từ nhà cung cấp dịch vụ điện thoại.'),
  ('recur', '/ri''kə:/', 'Tái diễn, lặp đi lặp lại', 'The managers did not want that particular error to recur. — Các trưởng phòng không muốn những lỗi cá biệt đó lại tái diễn.'),
  ('reduction', '/ri''dʌkʃn/', 'Sự giảm, thu nhỏ', 'The outlet store gave a 20 percent reduction in the price of the shelves and bookcases. — Cửa hàng tiêu thụ đã giảm giá 20% với các kệ sách và tủ sách.'),
  ('stay on top of', '/steɪ ɒn tɒp əv/', 'Nắm bắt tình hình', 'In this industry, you must stay on top of current developments. — Trong ngành công nghiệp này, anh phải nắm bắt được tình hình về các diễn biến hiện tại.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Ordering Lunch', 'B1', 'Ordering Lunch', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Ordering Lunch' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('burden', '/''bə:dn/', 'Gánh nặng', 'I never consider looking after my elderly parents as a burden, but a token of gratitude. — Tôi không bao giờ coi việc chăm sóc bố mẹ già là một gánh nặng, mà coi đó là biểu hiện của lòng biết ơn.'),
  ('commonly', '/''kɔmənli/', 'Thường thường, thông thường', 'The restaurants in this area commonly serve office workers and are only open during the week. — Nhà hàng trong khu này thường phục vụ nhân viên văn phòng và thường mở cửa suốt tuần.'),
  ('delivery', '/dɪˈlɪvəri/', 'Sự giao hàng, sự phân phối', 'The caterer hired a courier to make the delivery. — Nhà cung cấp thực phẩm đã thuê một người đưa tin để thực hiện việc giao hàng.'),
  ('fall to', '/fɔːl tuː/', 'Trở thành trách nhiệm của', 'The tasks of preparing the meal fall to the assistant chef when the chief chef was ill. — Nhiệm vụ nấu ăn rơi vào tay của phụ bếp khi mà người đầu bếp bị bệnh.'),
  ('individual', '/,indi''vidjuəl/', 'Cá nhân, riêng biệt', 'We had the delivery man mark the contents of each individual order. — Chúng tôi đã được người giao hàng đánh dấu nội dung cho mỗi đơn hàng riêng biệt.'),
  ('narrow', '/''nærou/', 'Thu hẹp, co lại', 'This restaurant delivers only pizza and sandwiches, so that certainly narrows down the choices. — Nhà hàng này chỉ giao hàng pizza và sandwich, hẳn nhiên là đã làm thu hẹp các chọn lựa.'),
  ('pick up', '/''pikʌp/', 'Đón (ai đó)', 'I''ll pick you up at five o''clock. — Tôi sẽ đón bạn lúc 5 giờ.'),
  ('settle', '/''setl/', 'Ngồi, đậu, bố trí, định cư, làm ăn sinh sống; giải quyết, hòa giải, dàn xếp', 'We settle the bill with the cashier. — Chúng tôi thanh toán hóa đơn với người thủ quỹ.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Ordering Supplies', 'B1', 'Ordering Supplies', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Ordering Supplies' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('diversify', '/dai''və:sifai/', 'Đa dạng hóa, thay đổi', 'The consultant that we hired recommends that we don''t diversify at this time. — Nhà tư vấn mà chúng tôi thuê khuyên rằng chúng tôi không được thay đổi vào lúc này.'),
  ('function', '/fʌŋkʃn/', 'Chức năng, nhiệm vụ', 'What is the function of this device? — Chức năng của thiết bị này là gì?'),
  ('maintain', '/men''tein/', 'Duy trì', 'Combining physical activity with a healthy diet is the best way to maintain a healthy body weight. — Kết hợp hoạt động thể chất với chế độ ăn uống lành mạnh là cách tốt nhất để duy trì trọng lượng cơ thể khỏe mạnh.'),
  ('obtain', '/əb''tein/', 'Giành được, kiếm được (to acquire)', 'In the second experiment they obtained a very clear result. — Ở thí nghiệm thứ hai, họ đạt được kết quả rất rõ ràng.'),
  ('prerequisite', '/''pri:''rekwizit/', '(điều/điều kiện) tiên quyết, cần trước hết, đòi hỏi trước hết', 'Here are the prerequisites that you need to purchase before coming to class. — Đây là những thứ đòi hỏi trước hết mà bạn cần phải sắm trước khi vào lớp học.'),
  ('quality', '/''kwɔliti/', 'Chất lượng, phẩm chất', 'The quality of their clothes has fallen ever since they started using cheaper fabrics to make them. — Chất lượng quần áo của họ đã bị sa sút kể từ khi họ bắt đầu dùng các loại vải rẻ tiền hơn để làm ra chúng.'),
  ('stationery', '/''steiʃnəri/', 'Đồ dùng văn phòng (giấy để viết và bao thư)', 'We do not have enough stationery, so please order some more. — Chúng ta không có đủ giấy và bao thư, vậy hãy đặt hàng thêm một ít nữa.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Pharmacy', 'B1', 'Pharmacy', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Pharmacy' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('interaction', '/,intər''ækʃn/', '‹sự› tương tác, ảnh hưởng lẫn nhau, tác động qua lại', 'My pharmacist was concerned about the interaction of the two medications I was prescribed. — Dược sĩ của tôi lo lắng về sự tương tác của 2 loại thuốc mà tôi được kê toa.'),
  ('limit', '/''limit/', 'Giới hạn, hết hạn dùng', 'We were reaching the limits of civilization. — Chúng tôi đã đạt đến giới hạn của nền văn minh.'),
  ('monitor', '/''mɔnitə/', 'Quan sát, theo dõi', 'The patient had weekly appointments so that the doctor could monitor their progress. — Người bệnh có các cuộc hẹn hàng tuần để cho bác sĩ có thể theo dõi tiến triển của họ.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Product Development', 'B1', 'Product Development', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Product Development' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('ascertain', '/,æsə''tein/', 'Biết chắc, xác định rõ ràng', 'A necessary part of product development is to ascertain whether the product is safe. — Một việc cần thiết cho sự phát triển sản phẩm là biết chắc sản phẩm có an toàn hay không.'),
  ('assume', '/ə''sju:m/', 'Đảm đương, gánh vác', 'It is generally assumed that stress is caused by too much work. — Nhiều người tin rằng sự căng thẳng gây ra bởi quá nhiều công việc.'),
  ('examine', '/ig''zæmin/', 'Khảo sát, nghiên cứu', 'These ideas will be examined in more detail in Chapter 10. — Những ý tưởng này sẽ được xem xét chi tiết hơn trong Chương 10.'),
  ('experiment', '/ɪkˈsperɪmənt/', 'Cuộc thí nghiệm', 'Some people believe that experiments on animals should be banned. — Một số người cho rằng những thí nghiệm trên động vật nên bị cấm.'),
  ('responsibility', '/ris,pɔnsə''biliti/', 'Trách nhiệm, bổn phận', 'The product development department has a huge responsibility to be sure that the product is safe, even if used improperly. — Bộ phận phát triển sản phẩm có một trách nhiệm to lớn là phải chắc rằng sản phẩm là an toàn, cho dù là sử dụng không đúng cách.'),
  ('systematically', '/ˌsɪstəˈmætɪkli/', 'Có hệ thống, có phương pháp (methodically)', 'While creative thinking is necessary, analyzing a problem systematically is indispensable. — Trong khi mà sự suy nghĩ sáng tạo là cần thiết, thì việc phân tích một vấn đề một cách có hệ thống là không thể thiếu được.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Promotions, Pensions & Award', 'B1', 'Promotions, Pensions & Award', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Promotions, Pensions & Award' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('achievement', '/ə''tʃi:vmənt/', 'Thành tích, thành tựu', 'He has gained a lot of achievements in the last year. — Anh ấy đã đạt được khá nhiều thành tích trong năm vừa qua.'),
  ('contribute', '/kən''tribju:t/', 'Đóng góp', 'Do you contribute anything to this charity? — Bạn có đóng góp gì cho buổi từ thiện này không?'),
  ('look forward to', '/lˈʊk fˈɔːwəd tuː/', 'Mong đợi, mong chờ, trông mong', 'My mother look forward to seeing me after the war is over. — Mẹ tôi mong đợi được gặp tôi sau khi chiến tranh kết thúc.'),
  ('look to', '/lʊk tuː/', 'Tin vào, trông cậy vào, mong đợi ở (ai)', 'They look to their supervisor for guidance and direction. — Họ trông cậy vào người giám sát của họ về sự chỉ đạo và hướng dẫn.'),
  ('loyal', '/''lɔiəl/', 'Trung thành, trung nghĩa, trung kiên', 'Even though your assistant is loyal, you have to question his job performance. — Dù là trợ lý của anh trung thành, anh vẫn phải đặt vấn đề về kết quả công việc của hắn.'),
  ('merit', '/''merit/', 'Công lao, công trạng', 'Employees are evaluated on their merit and not on seniority. — Nhân viên được đánh giá theo công lao của họ và không theo thâm niên.'),
  ('obviously', '/ˈɒbviəsli/', '‹một cách› rõ ràng, hiển nhiên (clearly, evidently)', 'Her tardiness was obviously resented by her coworkers. — Sự chậm chạp của cô ta rõ ràng là bị đồng nghiệp bực bội.'),
  ('promote', '/prəˈməʊt/', 'Khuyến khích, đẩy mạnh, làm tăng thêm', 'The youth club in my neighbourhood works to promote awareness of the dangers that threaten our environment. — Câu lạc bộ thanh niên ở vùng tôi hoạt động để tăng thêm nhận thức về những nguy hiểm đe dọa môi trường của chúng ta.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Property & Departments', 'B1', 'Property & Departments', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Property & Departments' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('adjacent', '/ə''dʤeizənt/', 'Kế bên, liền kề, sát cạnh', 'My office is adjacent to the receptionist area on the third floor. — Văn phòng của tôi ở bên cạnh khu vực tiếp tân ở tầng ba.'),
  ('collaboration', '/kə,læbə''reiʃn/', 'Sự cộng tác, hợp tác', 'We believe that it was our collaboration that enabled us to achieve such favorable results. — Chúng ta tin rằng sự hợp tác của chúng ta cho phép đạt được những kết quả có lợi đến thế.'),
  ('conducive', '/kənˈdjuːsɪv/', 'Có ích, có lợi', 'The soft lights and music were conducive to a relaxed atmosphere. — Các đèn chiếu sáng nhẹ và nhạc sẽ có ích cho một bầu không khí thoải mái.'),
  ('disruption', '/dis''rʌpʃn/', '‹sự› gián đoạn', 'The accident on the main road through town is causing widespread disruption for motorists. — Vụ tai nạn trên đường chính qua thị trấn đang gây ra sự gián đoạn trên diện rộng cho người lái xe.'),
  ('hamper', '/''hæmpə/', 'Cản trở, gây trở ngại', 'The lack of supplies hampered our ability to finish on schedule. — Việc thiếu đồ dự trữ đã gây trở ngại cho khả năng hoàn thành đúng thời gian của chúng tôi.'),
  ('inconsiderately', '/ˌɪnkənˈsɪdərətli/', 'Thiếu thận trọng, sơ suất', 'The manager inconsiderately scheduled the meeting for late Friday afternoon. — Người giám đốc sơ suất lên lịch họp vào cuối buổi chiều thứ Sáu.'),
  ('move up', '/muːv ʌp /', 'Tiến lên, thăng tiến', 'In order to move up in the company, employees had to demonstrate their loyalty. — Nhằm để thăng tiến trong công ty, các nhân viên phải biểu lộ lòng trung thành của họ.'),
  ('open to', '/ˈəʊpən tə /', 'Gánh chịu, bị', 'Since the junior executive was still on probation, he was open to much scrutiny and criticism. — Bởi vì người nhân viên điều hành cấp thấp vẫn còn trong thời gian tập sự, anh hay bị săm soi và chỉ trích.'),
  ('opt', '/ɔpt/', 'Chọn, chọn lựa; quyết định', 'The operations manager opted for the less expensive office design. — Trưởng phòng tác nghiệp đã chọn bản thiết kế văn phòng ít tốn kém.'),
  ('scrutiny', '/''skru:tini/', 'xem xét/kiểm tra kỹ lưỡng', 'Jim left his old job because he found it difficult to work under the close scrutiny of his boss. — Jim đã rời bỏ công việc cũ vì anh thấy khó làm việc dưới sự săm sõi kỹ lưỡng của sếp.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Quality Control', 'B1', 'Quality Control', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Quality Control' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('conform', '/kən''fɔ:m/', 'Làm cho phù hợp, làm cho thích hợp', 'Our safety standards conform to those established by the government. — Các tiêu chuẩn an toàn của chúng tôi phù hợp với những tiêu chuẩn được thiết lập bởi chính phủ.'),
  ('defect', '/di''fekt/', 'Khuyết điểm, sai sót', 'Because of a defect in cable, the phone was returned. — Vì một lỗi ở dây cáp nên chiếc điện thoại đã được trả lại.'),
  ('garment', '/''gɑ:mənt/', 'Quần áo', 'Portland garment factory was established in 2008. — Nhà máy may ở Portland (tiểu bang của Mỹ) đã được thành lập năm 2008.'),
  ('perceptive', '/pə''septiv/', 'Nhận thức được, cảm giác được, cảm thụ được', 'It takes a perceptive person to be a good manager. — Phải là một người có khả năng cảm nhận mới trở thành một nhà quản lý tốt.'),
  ('repel', '/ri''pel/', 'Làm khó chịu', 'Faulty products repel repeat customers. — Những sản phẩm lỗi lại gây khó chịu cho khách hàng.'),
  ('take back', '/teɪk bæk/', 'Lấy lại, mang trở lại', 'The quality inspector took the shoddy work back to the assembly line to confront the workers. — Thanh tra chất lượng đem sản phẩm xấu trở lại dây chuyền lắp ráp để đối chất với công nhân.'),
  ('throw out', '/θrəʊ aʊt/', 'Vứt bỏ, đuổi đi', 'You''ll be thrown out if you don''t pay the rent. — Bạn sẽ được đuổi ra nếu bạn không trả tiền thuê nhà.'),
  ('uniformly', '/ˈjuːnɪfɔːmli/', 'Đồng đều thống nhất, không thay đổi', 'The principles were applied uniformly across all the departments. — Các nguyên tắc được áp dụng thống nhất trên tất cả các phòng ban.'),
  ('wrinkle', '/''riɳkl/', '‹vếp/nếp› nhăn, nhàu', 'A wrinkle in the finish can be repaired more economically before a sale than after. — Một vết nhăn trong (sản phẩm) hoàn chỉnh thì có thể sửa chữa trước khi bán có giá hơn là sau đó.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Renting and Leasing', 'B1', 'Renting and Leasing', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Renting and Leasing' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('apprehensive', '/,æpri''hensiv/', 'Sợ hãi, e sợ; hiểu rõ, cảm thấy rõ, tiếp thu nhanh', 'The mortgage lender was apprehensive about the company''s ability to pay. — Người cho vay thế chấp e ngại về khả năng thanh toán của công ty.'),
  ('due to', '/djuː tuː/', 'Bởi, vì, do, tại, nhờ có', 'Due to the low interest rates, good office space is difficult to find. — Vì mức lợi nhuận thấp, địa điểm văn phòng tốt rất khó tìm ra.'),
  ('fluctuate', '/´flʌktʃu¸eit/', 'Dao động, thay đổi bất thường', 'No one is very comfortable making a large investment while the currency values fluctuate almost daily. — Không ai thấy thật yên tâm thực hiện một đầu tư lớn trong khi giá trị tiền tệ dao động như cơm bữa.'),
  ('get out of', '/ɡɛt aʊt ɒv/', 'Thôi, mất, bỏ, từ bỏ, rời bỏ, tránh né, thoát khỏi', 'The company wanted to get out of the area before property values declined even further. — Công ty muốn từ bỏ khu vực trước khi giá trị tài sản suy sụp thậm chí còn nhiều hơn nữa.'),
  ('indicator', '/''indikeitə/', 'Người chỉ, vật chỉ thị', 'If the economy is an accurate indicator, rental prices will increase rapidly in the next six months. — Nếu nền kinh tế là chỉ báo chính xác, tiền thuê (nhà) sẽ tăng nhanh chóng trong 6 tháng tới.'),
  ('lock into', '/lɒk ˈɪntʊ/', 'Ràng buộc chặt, không thể thay đổi', 'Before you lock yourself into something, check all your options. — Trước khi bạn tự ràng buộc mình vào cái gì, hãy xem xét mọi chọn lựa của mình.'),
  ('occupy', '/''ɔkjupai/', 'Chiếm giữ, ở, cư ngụ', 'Our company has occupied this office for more than five years. — Công ty chúng tôi đã ở văn phòng này hơn 5 năm.'),
  ('option', '/''ɔpʃn/', 'Sự chọn lựa, quyền lựa chọn', 'With the real estate market so tight right now, you don''t have that many options. — Với thị trường BĐS khan hiếm đến vậy vào lúc này, anh không có nhiều chọn lựa đến vậy.'),
  ('subject to', '/ˈsʌbdʒɛkt tuː/', 'Lệ thuộc vào, tùy theo', 'This contract is subject to all the laws and regulations of the state. — Hợp đồng này tuân thủ mọi luật lệ và nguyên tắc của nhà nước.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Salaries & Benefits', 'B1', 'Salaries & Benefits', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Salaries & Benefits' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('basis', '/''beisis/', 'Nền tảng, cơ sở, căn cứ', 'The manager didn''t have any basis for firing the employee. — Người trưởng phòng không có bất kỳ cơ sở nào cho việc sa thải người nhân viên.'),
  ('benefit', '/''benifit/', 'Lợi ích', 'The discovery of oil brought many benefits to the country. — Việc phát hiện ra dầu hỏa mang đến nhiều lợi ích cho đất nước đó.'),
  ('negotiate', '/ni''gouʃieit/', 'Thương lượng, đàm phán, điều đình', 'You must know what you want and what you can accept when you negotiate a salary. — Anh phải biết mình muốn gì và mình có thể chấp nhận gì khi thương lượng về lương bổng.'),
  ('vested', '/''vestid/', 'Được trao, được ban', 'The day that Ms. Weng became fully vested in the retirement plan, she gave her two weeks'' notice. — Ngày mà bà Weng được trao đầy đủ kế hoạch nghỉ hưu, bà đã nhận thông báo trước 2 tuần.'),
  ('be aware of', '/bi: ə''weə əv/', 'Am hiểu, biết', 'Are you aware of the new employee''s past work history? — Anh có biết về lịch sử làm việc trước đây của người nhân viên mới không?')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Selecting A Restaurant', 'B1', 'Selecting A Restaurant', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Selecting A Restaurant' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('appeal', '/əˈpiːl/', 'Sức hấp dẫn, lôi cuốn', 'A restaurant with good food and reasonable prices has a lot of appeal. — Một nhà hàng có thức ăn ngon và giá cả phải chăng có sức hút rất mạnh.'),
  ('compromise', '/''kɔmprəmaiz/', 'Sự thoả hiệp', 'After lengthy talks the two sides finally reached a compromise. — Sau cuộc đàm phán kéo dài hai bên cuối cùng đã đạt đến một thỏa hiệp.'),
  ('daringly', '/ˈdeərɪŋli/', 'Táo bạo, cả gan, phiêu lưu, dũng cảm (bravely)', 'We daringly ordered the raw squid. — Chúng tôi cả gan gọi món mực sống.'),
  ('guide', '/gaɪd/', 'Hướng dẫn viên, sách hướng dẫn', 'I don''t know where to go, so why don''t we consult the guide. — Tôi không biết đi đâu, vậy thì sao chúng ta không hỏi ý kiến hướng dẫn viên.'),
  ('majority', '/mə''dʤɔriti/', 'Phần lớn, đa số', 'The majority of the group wanted to try the new Chinese restaurant. — Phần lớn nhóm muốn đi ăn thử ở nhà hàng Trung Quốc mới.'),
  ('rely', '/ri''lai/', 'Dựa vào, tin cậy', 'I seldom rely on the restaurant reviews in the paper when choosing a restaurant. — Tôi hiếm khi tin vào bài đánh giá nhà hàng ở trên báo mỗi khi chọn lựa một nhà hàng.'),
  ('secure', '/sɪˈkjʊər/', 'Chắc chắn, an toàn', 'At last they were able to feel secure about the future. — Cuối cùng, họ đã có thể cảm thấy chắc chắn về tương lai.'),
  ('subjective', '/səb''dʤektiv/', 'Chủ quan', 'The reviews in this guidebook are highly subjective, but fun to read. — Những bài đánh giá trong sách hướng dẫn này rất là chủ quan, nhưng đọc cũng vui.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Shipping', 'B1', 'Shipping', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Shipping' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('accurately', '/ˈækjərət/', '‹một cách› chính xác, đúng đắn, xác đáng', 'The teacher evaluates student''s ability accurately. — Giáo viên đánh giá chính xác khả năng của học sinh.'),
  ('carrier', '/''kæriə/', '‹người/công ty› vận chuyển, vận tải', 'Lou, our favorite carrier, takes extra care of our boxes marked ''fragile''. — Lou, người vận chuyển ưa thich của chúng tôi, đã phải cẩn thận hơn thường lệ với những cái hộp của chúng tôi có dán nhãn "Dễ vỡ".'),
  ('fulfill', '/ful''fil/', 'Thực hiện, thi hành; hoàn thành, làm tròn', 'I fulfilled my promise to treat him to dinner. — Tôi đã thực hiện lời hứa của mình là đãi cậu ấy bữa tối.'),
  ('catalog', '/ˈkat(ə)lɒg/', 'Phân thành từng mục', 'Ellen cataloged the complaints according to severity. — Ellen chia thành từng mục các lời phàn nàn tùy theo tính nghiêm trọng.'),
  ('integral', '/''intigrəl/', 'Cần thiết, không thể thiếu', 'The battery is an integral part of a watch and without it you would not know the time. — Pin là một phần không thể thiếu của đồng hồ và nếu không có nó bạn sẽ không biết được thời gian.'),
  ('minimize', '/''minimaiz/', 'Giảm thiểu, tối thiểu hóa', 'The authority must find urgent solutions to minimize pollution. — Chính quyền phải tìm giải pháp cấp bách để giảm thiểu tối đa ô nhiễm.'),
  ('inventory', '/in''ventri/', '‹sự/bản› kiểm kê hàng hóa', 'The store closes one day a year so that the staff can take inventory of the stockroom. — Cửa hàng đóng cửa 1 ngày mỗi năm để cho nhân viên có thể thực hiện kiểm kê kho hàng.'),
  ('on hand', '/ɒn hænd/', 'Có thể dùng được, có sẵn', 'Do you have any aspirin on hand? — Bạn có sẵn viên thuốc aspirin nào không vậy?'),
  ('supply', '/sə''plai/', '‹sự/đồ/nguồn/_› dự trữ, tiếp tế cấp', 'By making better use of our supply, we can avoid ordering until next month. — Bằng cách dùng tốt hơn đồ dự trữ của mình, chúng tôi khỏi phải đặt hàng cho đến tháng tới.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Shopping', 'B1', 'Shopping', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Shopping' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('checkout', '/tʃɛk aʊt/', 'Thanh toán, quầy thanh toán (ở siêu thị, ks...)', 'The line at this checkout is too long, so let''s look for another. — Hàng chờ tại quầy tính tiền này dài quá, vậy chúng ta hãy đi tìm hàng khác.'),
  ('comfort', '/''kʌmfət/', 'Sự thoải mái, dễ dàng', 'I like to dress for comfort if I''m spending the day shopping. — Tôi thích ăn mặc thoải mái (không gò bó) nếu tôi bỏ ra cả ngày đi mua sắm.'),
  ('expand', '/iks''pænd/', 'Mở rộng, phát triển', 'The telephone networks in rural areas should be expanded. — Mạng lưới điện thoại ở các vùng sâu vùng xa nên được mở rộng.'),
  ('mandatory', '/''mændətəri/', '(thuộc) lệnh, bắt buộc', 'The jewelry store has a mandatory policy of showing customers only one item at a time. — Cửa hàng nữ trang có một chính sách bắt buộc là chỉ cho khách xem mỗi lúc một món đồ.'),
  ('trend', '/trend/', 'Xu hướng', 'The youth try to keep up with the fashion trend. — Giới trẻ cố gắng bắt kịp xu hướng thời trang.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Taxes', 'B1', 'Taxes', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Taxes' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('calculation', '/,kælkju''leiʃn/', '‹sự/kết quả› tính, tính toán; ‹sự› dự tính, trù liệu', 'According to my calculations, I''ll owe less money on my income taxes this year. — Theo tính toán của tôi, tôi sẽ chịu tiền thuế thu nhập ít hơn trong năm nay.'),
  ('deadline', '/ˈdedlaɪn/', 'Thời hạn chót', 'The deadline for paying this years''s taxes is just two weeks away. — Hạn chót cho việc nộp thuế cho năm nay chỉ còn cách 2 tuần.'),
  ('fill out', '/A/', 'Hoàn tất, hoàn thành; điền vào (cho đầy đủ)', 'I usually ask someone to help me fill out my tax form. — Tôi thường đề nghị ai đó giúp tôi điền vào các biểu mẫu thuế cho tôi.'),
  ('give up', '/ɡˈɪv ˈʌp/', 'Bỏ, từ bỏ, thôi; tạm dừng; đầu hàng', 'Ms. Gomez is so optimistic that she never wants to give up. — Cô Gomez lạc quan đến nỗi chưa bao giờ muốn bỏ cuộc.'),
  ('joint', '/dʒɔint/', 'Chung, cùng', 'They were joint owners of the house (= they owned it together). — Họ là chủ sở hữu chung của ngôi nhà (= họ sở hữu nó với nhau).'),
  ('owe', '/ou/', 'Nợ, mắc nợ, mang ơn', 'I owe Janet ten pounds. — Tôi nợ Janet 10 bảng.'),
  ('preparation', '/,prepə''reiʃn/', '‹sự› chuẩn bị, sửa soạn', 'They are making preparations for war. — Họ đang chuẩn bị cho chiến tranh.'),
  ('refund', '/ri:''fʌnd/', '(n) sự trả lại tiền', 'With the tax refund, we bought two plane tickets. — Với số thuế được hoàn, chúng tôi đã mua hai vé máy bay.'),
  ('spouse', '/spauz/', 'Chồng, vợ', 'My spouse prepares the tax return for both of us. — Vợ/chồng tôi chuẩn bị bản khai báo thuế cho cả hai chúng tôi.'),
  ('withhold', '/wi ''hould/', 'Giấu, kìm lại, giữ lại', 'Do not withhold any information from your accountant or he will not be able to prepare your tax form correctly. — Đừng giấu diếm bất kỳ thông tin nào với người kế toán của bạn kẻo không anh ta không thể chuẩn bị biểu mẫu thuế cho bạn chính xác được.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Theater', 'B1', 'Theater', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Theater' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('approach', '/əˈproʊtʃ/', 'Tiếp cận, tiến lại gần', 'If you look out of the window, you will see the sun approaching. — Nếu bạn nhìn ra cửa sổ, bạn sẽ thấy mặt trời đang tiến lại gần.'),
  ('element', '/''elimənt/', 'Yếu tố', 'The audience is an essential element of live theater. — Khán giả là một yếu tố thiết yếu của nhà hát sống (nhà hát trực tiếp).'),
  ('occur', '/əˈkɜː/', 'Xảy ra', 'The tsunami occurred at about 3.30 p.m. — Vụ sóng thần xảy ra vào lúc khoảng 3:30 chiều.'),
  ('rehearse', '/rɪˈhɜːs/', 'Diễn tập', 'Today, we''ll just rehearse the final scene. — Hôm nay, chúng tôi sẽ chỉ tập luyện cảnh cuối cùng.'),
  ('sell out', '/''selaut/', 'Hết vé', 'The tickets sold out within hours. — Các vé đã được bán hết trong vài giờ.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Trains', 'B1', 'Trains', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Trains' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('deluxe', '/di''luks ; di''lʌks/', 'Sang trọng, chất lượng cao', 'My parents decided to splurge on deluxe accommodations for their trip. — Cha mẹ tôi đã quyết định tiêu tiền thoải mái vào tiện nghi xa hoa cho chuyến đi của họ.'),
  ('directory', '/dɪˈrektəri/', 'Sách hướng dẫn, danh bạ', 'We consulted the directory to see where the train station was located. — Chúng tôi đã tham khảo danh bạ điện thoại để xem ga xe lửa nằm ở chỗ nào.'),
  ('offset', '/''ɔ:fset/', 'Bù lại, đền bù', 'The high cost of the hotel room offset the savings we made by taking the train instead of the plane. — Chi phí cao của khách sạn bù lại khoản tiết kiệm mà chúng tôi đã có bằng cách đi xe lửa thay vì máy bay.'),
  ('punctually', '/''pʌɳktjuəli/', 'Đúng giờ, không chậm trễ', 'Please be on time; the train leaves punctually at noon. — Hãy đến kịp giờ; xe lửa rời ga đúng giờ vào buổi trưa.'),
  ('relatively', '/''relətivli/', 'Tương đối', 'The train is relatively empty for this time of day. — Đoàn tàu hơi vắng khách vào lúc này trong ngày.'),
  ('remainder', '/ri''meində/', 'Phần còn lại, số dư', 'The Alaskan frontier has train service in the summer, but for the remainder of the year the tracks are impassable. — Biên giới ở Alaska có dịch vụ xe lửa vào mùa hè, nhưng vào lúc còn lại của năm thì đường ray không thể đi qua được (do bị đóng băng).')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B1 · Warranties', 'B1', 'Warranties', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC B1 · Warranties' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('expiration', '/,ekspaiə''reiʃn/', 'Sự mãn hạn, sự hết hạn, sự kết thúc', 'Have you checked the expiration date on this yogurt? — Anh đã kiểm tra hạn sử dụng của món sữa chua này chưa?'),
  ('frequently', '/ˈfriːkwəntli/', 'Thường xuyên, một cách thường xuyên', 'Appliances frequently come with a one-year warranty. — Trang thiết bị thường có bảo hành một năm.'),
  ('protect', '/prəˈtekt/', 'Bảo vệ, bảo hộ, che chở', 'Consumer laws are designed to protect the public against unscrupulous vendors. — Luật tiêu dùng được thiết kế để bảo vệ công chúng trước những kẻ bán hàng vô lương tâm.'),
  ('reputation', '/,repju:''teiʃn/', 'Danh tiếng, thanh danh, tiếng (tốt của nhân vật)', 'Hogwarts is a school with an excellent reputation. — Hogwarts là một trường học với một danh tiếng xuất sắc.'),
  ('require', '/ri''kwaiə/', 'Đòi hỏi, yêu cầu', 'The law requires that each item clearly display the warranty information. — Luật pháp yêu cầu mỗi món hàng trình bày rõ ràng thông tin về bảo hành.'),
  ('variety', '/və''raiəti/', 'Sự đa dạng, trạng thái muôn màu', 'Thanks to the development of the media, people have more chances to see a variety of programs. — Nhờ sự phát triển của các phương tiện truyền thông, người dân có nhiều cơ hội hơn để xem một loạt các chương trình.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 1 · Mô tả tranh (B1)', 'B1', 'TOEIC Part 1 · Mô tả tranh', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC Part 1 · Mô tả tranh (B1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Arrange', '/əˈreɪn(d)ʒ/', 'Sắp xếp', 'She had just finished arranging the flowers — Cô ấy mới sắp xếp những bông hoa xong'),
  ('Equipment', '/ɪˈkwɪpm(ə)nt/', 'Thiết bị', 'Suppliers of office equipment — Những nhà cung cấp thiết bị văn phòng'),
  ('Fountain', '/ˈfaʊntɪn/', 'Vòi phun nước', 'He sat by the fountain in the garden in the — center of the school — Anh ấy đã ngồi bên cạnh vòi phun nước — trong vườn ở giữa trường'),
  ('Lie', '/lʌɪ/', 'Nằm', 'She is tired of lying on the bed all day in the — hospital — Cô ấy đã chán việc nằm trên giường bệnh — cả ngày rồi'),
  ('Plug', '/plʌɡ/', 'Nút lại, chặn lại', 'Somewhere in the pipes there is a plug of — ice blocking the flow — Đâu đó trong đường ống có một cục đá làm — chặn dòng nước chảy'),
  ('Remove', '/rɪˈmuːv/', 'Loại bỏ', 'She sat down to remove her make-up — Cô ấy ngồi xuống để tẩy lớp trang điểm đi'),
  ('Server', '/ˈsəːvə/', 'Người hầu bàn', 'I now work at a café as a food server to — support my family — Giờ tôi làm phục vụ tại quán cà phê để hỗ — trợ gia đình mình'),
  ('Backpack', '/ˈbakpak/', 'Ba lô', 'He is carrying a Zara''s backpack — Anh ấy đang đeo một chiếc ba lô của hãng — Zara'),
  ('Ladder', '/ˈladə/', 'Cái thang', 'I need a tall step ladder to change a light — bulb — Tôi cần một cái thang cao để đổi cái bóng — đèn mới'),
  ('Mount', '/maunt/', 'Núi', 'Mount Everest is recorded as the tallest — mount in the world — Núi Everest được ghi nhận là núi cao nhất — thế giới'),
  ('Rearrange', '/riːəˈreɪn(d)ʒ/', 'Sắp xếp lại', 'She rearranged her skirt as she sat back in — her chair — Cô ấy chỉnh sửa lại váy khi ngồi xuốn ghế'),
  ('Transport', '/''trænspɔ:t/', 'Vận chuyển', 'The transport of passengers and goods — Sự vận chuyển hành khách và hàng hoá'),
  ('Vehicle', '/''vi:ikl/', 'Xe cộ', 'The increase of vehicles in HCMC makes — traffic become more and more crowded — Sự gia tăng xe cộ ở TP.HCM làm giao — thông ngày càng trở nên đông đúc'),
  ('Bracelet', '/´breislit/', 'Vòng tay', 'He also has a silver ring on his right hand — and a silver bracelet — Anh ấy luôn đeo một chiếc nhẫn bạc và một — chiếc vòng bạc bên tay phải'),
  ('Leave', '/li:v/', 'Rời đi', 'She is going to leave London on August 8th — Cô ấy dự định rời London vào ngày 8 tháng — 11'),
  ('Brick', '/brɪk/', 'Gạch', 'He mixed the sand with clay to form bricks — Anh ấy trộn cát với đất sét để tạo thành — gạch'),
  ('Distribute', '/dis''tribju:t/', 'Phân bổ, phân phát', 'The goods are then distributed to the — wholesalers — Hàng hóa sau đó sẽ được phân bổ cho các — nhà bán sỉ'),
  ('Luggage', '/''lʌgiʤ/', 'Hành lý', 'The maximum weigh of hand luggage is — 7kg — Trọng lượng lớn nhất của hành lý xách tay — là 7kg'),
  ('Trim', '/trim/', 'Cắt, tỉa', 'The boy is trying to trim his bread for the — frist time — Chàng trai đang cố tỉa râu lần đầu'),
  ('Exit', '/´egzit/', 'Lối ra, cửa ra', 'You must know clearly where the — emergency exit of the buliding is — Bạn phải biết rõ cửa thoát hiểm khẩn cấp — của tòa nhà ở đâu'),
  ('Sort', '/sɔ:t/', 'Phân loại', 'The workers are sorting out the different — size of watermelon — Những người công nhân đang phân loại các — loại kích cỡ dưa hấu khác nhau')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 2 · Hỏi & Đáp (B1)', 'B1', 'TOEIC Part 2 · Hỏi & Đáp', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC Part 2 · Hỏi & Đáp (B1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Cancel', '/´kænsəl/', 'Hủy', 'She cancelled the orders for the goods last — month — Cô ấy đã hủy đơn đặt hàng tháng trước'),
  ('Practical', '/ˈpræktɪkəl/', 'Thực tế, thiết thực', 'A number of alternative more practical — methods have been suggested — Một số lượng các giải pháp thay thế thiết — thực đã được gợi ý'),
  ('Proposal', '/prə''pouzl/', 'Sự đề nghị, đề xuất', 'The custumers service sent a proposal to — offer a discount to regular customers — Phòng chăm sóc khách hàng gửi một đề — nghị giảm giá cho các khách hàng thân — thiết'),
  ('Publisher', '/´pʌbliʃə/', 'Nhà xuất bản', 'The ceremony celebrates the nation''s — favourite books, authors and publishers. — Buổi tiệc chúng mừng các cuốn sách, nhà — văn và nhà xuất bản được yêu thích trên — toàn quốc'),
  ('Upstairs', '/´ʌp´stɛəz/', 'Lầu trên, tầng trên', 'Jane walked upstairs and didn''t turn back — Jane lên lầu và không quay trở lại'),
  ('Afford', '/ə''fɔ:d/', 'Có đủ khả năng', 'I couldn''t afford to pay €45 a week out of — the money I get — Tôi không có khả năng trả 45 euro một — tuần, điều này vượt quá số tiền tôi có'),
  ('Announce', '/ə´nauns/', 'Thông báo', 'He announced his retirement from — international football — Ông ấy thông báo nghỉ hưu từ liên đoàn — bóng đá thế giới'),
  ('Annual', '/''ænjuəl/', 'Hằng năm', 'He hopes that this tournament can become — an annual event — Anh ấy hi vọng rằng giải đấu này sẽ trở — thành một sự kiện tổ chức hằng năm'),
  ('Participate', '/pɑ:''tisipeit/', 'Tham dự', 'I enjoy participate in extracuricular activities — at school — Tôi thích tham gia các hoạt động ngoại — khóa ở trường'),
  ('Property', '/property/', 'Tài sản', 'The stolen property was not recovered — Tài sản bị đánh cắp không được phục hồi — lại'),
  ('Relaxing', '/ri''læksiɳ/', 'thư giãn', 'Relaxing is the best way to reduce stress — Thư giãn là cách tốt nhất để giảm áp lực'),
  ('Through', '/θru:/', 'đến cùng, hết', 'I have gone through with work — Tôi đã hoàn thành công việc tới cùng'),
  ('Approve', '/ə''pru:v/', 'Chấp nhận, tán thành', 'The Prime Minister approved the request — on 9 February 1962 — Thủ tướng đã chấp thuận lời đề nghị vào — ngày 9/2/1962'),
  ('Deliver', '/di''livə/', 'Vận chuyển', 'The parcel was delivered to his house — yesterday — Bưu kiện đã được gửi tới nhà anh ấy hôm — qua'),
  ('Maintenance', '/''meintinəns/', 'Bảo quản, duy trì', 'By following a good care and maintenance — programme this situation can be delayed for — many years — Tuân theo những chăm sóc đặc biệt và quy — trình bảo quản thì tình trạng này có thể — được hoãn lại trong vài năm'),
  ('Talk', '/tɔ:k/', 'Nói', 'Jane begins to talk about her career — Jane bắt đầu nói về sự nghiệp của cô ấy'),
  ('Central', '/''sentrəl/', 'Trung tâm, trung ương', 'Elio is the central figure in a novel — Elio là nhân vật trung tâm trong cuốn tiểu — thuyết'),
  ('Department', '/di''pɑ:tmənt/', 'Bộ phận', 'They came from five departments of the — University of Vienna and one department of — the University of Salzburg — Họ đến từ 5 bộ phận của Đại học Vienna và — một bộ phận của Đại học Salzburg'),
  ('Gym', '/ʤim/', 'Phòng tập thể dục', 'I''m on my way going to the gym — Tôi đang trên đường đến phòng tập'),
  ('Increase', '/''inkri:s/', 'Gia tăng', 'We are aiming to increase awareness of — social issues — Chúng tôi nhắm tới việc gia tăng nhận thức — về các vấn đề xã hội'),
  ('Package', '/''pækidʤ/', 'Đóng gói', 'Choose products which are packaged in — recyclable materials — Chọn những sản phẩm mà được đóng gói — bằng những vật liệu có thể tái chế'),
  ('Passport', '/''pɑ:swə:d/', 'Mật mã', 'If you don''t know the password you can''t — come in — Nếu bạn không biết mật mã thì bạn không — thể vào'),
  ('Past', '/pɑ:st/', '(n) Quá khứ (v) Đã qua', 'His pain pasted now — Cơn đau của anh ấy đã qua rồi'),
  ('Patient', '/''peiʃənt/', 'Bệnh nhân', 'Many patients in the hospital were more ill — than she was — Rất nhiều bệnh nhân tại bênh viện này — bệnh còn nặng hơn cô ấy đã từng')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 3 · Hội thoại ngắn (B1)', 'B1', 'TOEIC Part 3 · Hội thoại ngắn', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC Part 3 · Hội thoại ngắn (B1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('advertise', '/ˈædvərtaɪz/', 'Quảng cáo', 'If you want to attract more customers, try — advertising in the local paper. — Nếu bạn muốn thu hút nhiều khách — hàng, thử quảng cáo trên trang báo địa — phương'),
  ('angle', '/ˈæŋɡl/', 'Góc độ', 'You can look at the issue from many — different angles. — Bạn có thể nhìn vấn đề từ nhiều góc độ — khác nhau'),
  ('booking', '/ˈbʊkɪŋ/', 'Sự đặt trước', 'Can I make a booking for Friday? — Tôi có thể đặt chỗ cho thứ 6 không?'),
  ('come by', '/kˈʌm bˈaɪ/', 'Ghé qua', 'She came by the house — Cô ấy đã ghé qua ngôi nhà'),
  ('come in through', NULL, 'Đi vào qua', 'I always come in through this entrance. — Tôi luôn đi vào qua lối này'),
  ('day off', '/ deɪ ˈɑːf/', 'Ngày nghỉ', 'Most weeks, Sunday is my only day off. — Phần lớn các tuần, chủ nhật là ngày nghỉ — duy nhất của tôi'),
  ('exterior', '/ɪkˈstɪriər/', 'Bề ngoài, mặt ngoài', 'The exterior of the house needs painting — Bên ngoài ngôi nhà cần được sơn'),
  ('flyer', '/ˈflaɪər/', 'Tờ rơi', 'We hand out flyers for a new club — Chúng tôi phát tờ rơi cho câu lạc bộ mới'),
  ('get through', '/ɡɛt θrˈuː/', 'Hoàn thành công việc', 'Let''s start—there''s a lot to get through. — Bắt đầu thôi- Có rất nhiều thừ cần hoàn — thành'),
  ('hard copy', '/ hɑːrd ˈkɑːpi/', 'Bản giấy', 'Please give me the report in hard copy — Vui lòng cho tôi bản báo cáo bản giấy'),
  ('look through', '/lˈʊk θrˈuː/', 'Lướt qua', 'I''ve looked through some catalogues. — Tôi vừa nhìn qua một vài danh mục'),
  ('missed delivery', NULL, 'chậm giao hàng', 'That shop has some missed delivery — Cửa hàng đó có 1 vài lần chậm giao — hàng'),
  ('photo identification', NULL, 'Ảnh trên chứng minh thư', 'Please show your photo indentification — Cho tôi thấy ảnh chứng minh thư của — bạn'),
  ('put down', '/pˌʊt dˈaʊn/', 'Viết, note gì đó', 'The meeting''s on the 22nd. Put it down — in your diary. — Buổi họp vào ngày 22. Hãy note vào — trong nhật ký của bạn'),
  ('put out', '/pˌʊt ˈaʊt/', 'Để cái gì ở một nơi dễ nhìn, đặc biệt', 'Have you put out clean towels for the — guests? — Bạn đã để khăn tắm cho khách chưa?'),
  ('read through', NULL, 'Đọc nhanh cái gì đặc biệt để tìm lỗi', 'read your proposal through last night — and I think we''ll agree to it — Tôi đọc bản đề nghị của bạn tối qua và — tôi nghĩ chúng tôi đồng ý với nó'),
  ('reasonable', '/ˈriːzənəbl/', 'Có lý, hợp lý, phải chăng', 'According to financial experts, it is — reasonable to expect rates to climb to — 3% over the next year. — Theo các chuyên gia tài chính , Hợp lý — khi cho rằng các tỷ lệ sẽ tăng 3% trong — năm tới'),
  ('recommendatio n', '/ rekəmenˈdeɪʃn/', 'Sự giới thiệu', 'I got the job on Sam''s recommendation — Tôi có việc làm từ sự giới thiệu của Sam'),
  ('string quartet', '/strɪŋ/', 'Bộ 4 thính phòng', 'She became a member of string quarter — at the age of 20 — Cô ấy trở thành thành viên của ban nhạc — thính phòng ở độ tuổi 20'),
  ('talented', '/ˈtæləntɪd/', '(Thuộc) tài năng', 'Peter is an exceptionally talented lawyer. — Peter là 1 luật sư tài năng xuất chúng'),
  ('watercolor painting', NULL, 'Tranh màu nước', 'There are a lot watercolor paintings in — the gallery — Có nhiều bức tranh màu nước trong — phòng trưng bày'),
  ('wireless', '/ˈwaɪərləs/', 'Không dây, radio', 'They have a plan to link their office — buildings to the Net via a high-speed — wireless network. — Họ có kế hoach liên kết các văn phòng — bằng mạng thông qua hệ thống mạng — không dây'),
  ('write down', '/rˈaɪt dˈaʊn/', 'Viết vào giấy', 'Write down the address before you — forget it. — Viết vào giấy địa chỉ trước khi bạn quên — nó'),
  ('absolutely', '/ˈæbsəluːtli/', 'Tuyệt đối, hoàn toàn', 'You''re absolutely right. — Bạn hoàn toàn đúng'),
  ('analysis', '/əˈnæləsɪs/', 'sự phân tích', 'They took blood for analysis. — Họ lấy máu để phân tích'),
  ('assorted', '/əˈsɔːrtəd/', 'Hỗn hợp', 'The meat is served with salad or — assorted vegetables — Món thịt được phục vụ với salad hoặc — các loại rau hỗn hợp'),
  ('at no cost', NULL, 'Miễn phí', 'A member of the club can get the gym — card at no cost — Thành viên câu lạc bộ có thể có thể tập — gym miễn phí'),
  ('be eager to do', NULL, 'Hào hứng làm gì', 'Everyone in the class seemed eager to — learn — Mọi người trong lớp có vẻ hào hứng học'),
  ('be in hurry', NULL, 'Trong tình trạng vội', 'He had to leave in a hurry. — Anh ấy phải đi vội'),
  ('be related to', NULL, 'Liên quan tới gì', 'We shall discuss the problem as it — relates to our specific case. — Chúng ta nên bàn luận về vấn đề này vì — ó liên quan đến trường hợp đặc biệt của — ta'),
  ('Board of Trustees', NULL, 'Hội đồng quản trị', 'She is chairman of the school''s board of — trustees — Cô ấy là chủ tịch của hội đồng trường'),
  ('brand -new', '/ brænd ˈnuː/', 'Mới hoàn toàn', 'She bought a brand new computer. — Cô ấy mua 1 chiếc máy tính mới'),
  ('by any chance', NULL, 'Tình cờ, có thể nào', 'Are you in love with him, by any chance? — Có thể nào bạn yêu anh ấy?'),
  ('compared to', NULL, 'So sánh với', 'We carefully compared the first report — with the second — Chúng tôi so sánh kỹ lưỡng bản báo cáo — đầu với cái thứ hai'),
  ('conduct an interview', NULL, 'Sắp xếp cuộc phỏng vấn', 'We should conduct an interview to — choose the best candidate for this job — Chúng ta nên tổ chức 1 buổi phỏng vấn — để chọn ra úng viên tốt nhất cho công — việc này'),
  ('contractor', '/kənˈtræktər/', 'Nhà thầu', 'employ an outside contractor — Thuê nhà thầu bên ngoài'),
  ('credential', '/krɪˈden.ʃəl/', 'Chứng nhận', 'All the candidates had excellent — academic credentials. — Các ứng viên có những chứng nhận học — thuật xuất sắc'),
  ('cut down on', '/kˈʌt dˌaʊn ˈɒn/', 'Giảm số lượng, kích cỡ', 'We need to cut the article down to 1 000 — words. — Chúng ta cần cắt giảm bài báo xuống — 1000 từ'),
  ('electrical wiring', NULL, 'Đường dây điện', 'Please install electrical wiring first — Hãy lắp đặt đường dây điện trước'),
  ('flooded', '/ˈflʌdɪd/', 'Ngập', 'This area is flooded — Khu vực này bị ngập nước'),
  ('footwear', '/ˈfʊtwer/', 'Giày dép', 'Last month sales of clothes and footwear — fell by a further 17% — Tháng trước doanh số của quần áo và — giày dép giảm sâu 17%'),
  ('frequent', '/ˈfriːkwənt/', 'Thường xuyên', 'He is a frequent customer to our — restaurant. — Ông ấy là 1 khách hàng thường xuyên — của nhà hàng'),
  ('ground floor', NULL, 'Tầng 1', 'I live on the ground floor — Tôi sống ở tầng 1'),
  ('have access to', NULL, 'Cơ hội làm gì, tiếp cận', 'You need a password to have access to — the computer system — Bạn cần có mật khẩu để tiếp cận hệ — thống máy tính'),
  ('home appliance', NULL, 'Thiết bị gia đình', 'Here is the list home appliances you can — choose from. — Đây là danh sách các thiết bị gia đình — bạn có thể chọn'),
  ('in season', NULL, 'Vào mùa', 'Strawberries are now in season. — Bây giờ là mùa của dâu tây'),
  ('inspection', '/ɪnˈspekʃn/', 'Sự xem xét, kiểm tra', 'The documents are available for — inspection. — Các tài liệu đã sẵn sáng cho việc kiểm — tra'),
  ('intern', '/ˈɪntɜːrn/', 'Thực tập sinh', 'She worked in the White House as an — intern. — Cô ấy đã làm việc tại Nhà Trắng như 1 — thực tập sinh'),
  ('job requirements', NULL, 'Yêu cầu công việc', 'To be employed, you must meet our job — requirements — Để được làm việc, bạn phải đảm bảo — yêu cầu công việc.'),
  ('manufacturing defect', NULL, 'Lỗi sản xuất', 'We found some manufacturing defects — of this product — Chúng tôi tìm thấy một vài lỗi kỹ thuật — của sản phẩm'),
  ('manufacturing plant', NULL, 'Nhà máy sản xuất', 'There are many manufacturing plants in — this area — Có nhiều nhà máy sản xuất ở khu vực — này'),
  ('memo', '/ˈmemoʊ/', 'Bản thông báo', 'Did you get my memo about the — meeting? — Bạn có nhận được thông báo của tôi về — buổi họp?'),
  ('name tag', NULL, 'Thẻ tên', 'Students wear the school badge, with — their name tag directly below it. — Sinh viên đeo lô gô trường với thẻ tên — dưới nó'),
  ('on such short notice', NULL, 'thông báo ngắn', 'I can''t cancel my plans at such short — notice. — Tôi không thể hủy kế hoạch trong 1 — thông báo ngắn'),
  ('opening', '/ˈoʊpnɪŋ/', 'Mở đầu, khởi đầu', 'The movie has an exciting opening. — Bộ phim có phần mở đầu thú vị'),
  ('outsource', '/ˈaʊtsɔːrs/', 'Thuê ngoài', 'Some companies outsource to cheaper — locations to cut costs. — Một số công ty thuê ngoài địa điểm rẻ — hơn để cắt giảm chi phí'),
  ('put together', '/pʊt təˈɡeðə/', 'Chuẩn bị, thu thập', 'It takes about three weeks to put the — magazine together. — Mất khoảng 3 tuần để chuẩn bị 1 bài báo'),
  ('production cost', NULL, 'Chi phí sản xuất', 'Production cost is a vital element in — creating and maintaining a profitable — business — Chi phí sản xuất là nhân tố quan trọng — trong tạo lập và duy trì lợi nhuận kinh — doanh'),
  ('quality control', '/ˈkwɑːləti kəntroʊl/', 'Kiểm soát chất lượng', 'We make regular trips to overseas — factories to ensure quality control. — Chúng tôi thường công tác nhà máy — nước ngoài để đảm bảo việc kiểm soát — chất lượng'),
  ('smear', '/smɪr/', 'Làm vấy', 'The children had smeared mud on the — walls. — Lũ trẻ đã làm bùn lên tường'),
  ('specialize in', '/ˈspeʃəlaɪz/', 'Chuyên về gì', 'He specialized in criminal law. — Anh ấy chuyên về luật hình sự'),
  ('spelling error', NULL, 'Lỗi chính tả', 'Don''t have any spelling error in this — important report — Đừng nên có bất kỳ lỗi chính tả nào ở — bản báo cáo quan trọng này'),
  ('staircase', '/ˈsterkeɪs/', 'Cầu thang', 'The center hall on the second hall has a — staircase leading to the third. — Trung tâm sảnh ở sảnh tầng 2 có cầu — thang dẫn lên tầng 3'),
  ('than usual', NULL, 'so với thường lệ', 'He came home later than usual. — Anh ấy về nhà muộn hơn thường ngày'),
  ('the public', NULL, 'Công chúng', 'The museum is open to the public — during the summer months. — Bảo tàng mở cửa cho mọi người trong — suốt những tháng hè'),
  ('airways', '/ˈeəweɪz/', 'Công ty hàng không', 'Cathay Pacific Airways has announced — that they will establish new direct air — routes. — Hãng hàng không Cathay Pacific mới — công bố rằng họ sẽ mở nhiều tuyến bay — mới.'),
  ('ambitious', '/æmˈbɪʃəs/', 'Tham vọng', 'He is a ambitious young manager — Anh ấy là 1 quản lý trẻ đầy tham vọng'),
  ('be qualified for', '/ˈkwɑːlɪfaɪd/', 'đủ trình độ làm gì', 'She''s extremely well qualified for the job — Cô ấy cực kỳ phù hợp với công việc.'),
  ('developer', '/dɪˈveləpər/', 'Người phát triển', 'The company is a leading software — developer. — Công ty này là công ty phát triển phần — mềm hàng đầu'),
  ('erase', '/ɪˈreɪs/', 'Xóa bỏ', 'All the phone numbers had been erased. — Tất cả các số điện thoại đều bị xóa bỏ'),
  ('farthest', '/ˈfɑːrðɪst/', 'Xa nhất', 'What''s the farthest you''ve ever run? — Bạn từng chạy xa nhất bao xa?'),
  ('flat-screen', '/ flæt ˈskriːn/', 'Màn hình phẳng', 'We have a new flat-screen TV in the — living room — Chúng ta có 1 TV màn hình phẳng mới — trong phòng khách'),
  ('glassware', '/ˈɡlæs.wer/', 'Thủy tinh, pha lê', 'They were renowned for the use of color — in their glassware. — Họ nổi tiếng về việc sử dụng màu sắc — trong sản phẩm thủy tinh của họ'),
  ('historic', '/hɪˈstɑːrɪk/', 'Mang tính lịch sử', 'Modernizing historic buildings can often — do more harm than good. — Hiện đại những tòa nhà lịch sử có thể — gây nhiều tác hại hơn những điều tốt'),
  ('in stock', NULL, 'Có hàng trữ trong kho', 'I want to buy this shirt. Do you have any — in stock? — Tôi muốn mua cái áo sơ mi này, Bạn có — sẵn k?'),
  ('mechanical', '/məˈkænɪkl/', 'Thuộc về kỹ thuật', 'The company produces mechanical — parts for airplane engines. — Công ty sản xuất nhiều bộ phận kỹ thuật — cho động cơ máy bay'),
  ('pop up', '/pˈɒp ˈʌp/', '1.Xuất hiện nhanh chóng 2.1 chương trình đột nhiên mở ra khi đang làm việc ở 1 cửa sổ khác', '1. She''s one of those movie stars who — pops up everywhere, on TV, in — magazines. — Cô ấy là 1 trong các ngôi sao người xuất — hiện ở mọi nơi, trên TV, trên báo. — 2. The airline opened a pop-up shop to — promote its winter sale. — Hãng hàng không mở 1 cửa hàng trong — thời gian ngắn để nâng cao doanh số — bán hàng — 3. I just downloaded an apps to block the — pop-ups — Tôi vừa tải về 1 ứng dụng chặn chương — trình đột nhiên xuất hiện'),
  ('partner with', NULL, 'Kết hợp với', 'He said that Teddy was the best player — he had ever partnered with . — Anh ấy nói Teddy là người chơi hay nhất — anh ấy từng cộng tác'),
  ('representative', '/ reprɪˈzentətɪv/', 'Người đại diện', 'The committee includes representatives — from industry. — Hội nghị bao gồm những đại diện trong — nền công nghiệp'),
  ('run an ad', NULL, 'Chạy quảng cáo', 'Nowadays, running an Online ad — campain is very popular. — Ngày nay, Chạy quảng cáo online rất — phổ biến'),
  ('run some errands', NULL, 'Chạy việc vặt', 'After school he runs errands for his — father. — Sau giờ học anh ấy chạy việc vặt cho — bố .'),
  ('symposium', '/sɪmˈpoʊziəm/', 'Hội nghị chuyên đề', 'Experts gathered for — an international symposium on Internet — addiction — Các chuyên gia tập hợp lại trong 1 buổi — họp chuyên đề quốc tế về việc nghiện — Internet'),
  ('waive', '/weɪv/', 'Từ bỏ', 'We have decided to waive the tuition — fees in your case. — Chúng tôi quyết định miễn học phí cho — bạn'),
  ('account manager', NULL, 'Quản lý bán hàng', 'Account managers regularly contact — customers to update them on new — products and services. — Quản lý bán hàng thường xuyên liên lạc — vơi khách hàng để cập nhật cho họ về — sản phẩm và dịch vụ mới'),
  ('agree on', NULL, 'Đồng ý việc gì', 'I agree with you on this issue. — Tôi đồng ý với bạn về vấn đề này'),
  ('get in touch with', '/ɡet ɪn tʌtʃ wɪð/', 'Liên lạc với', 'I tried getting in touch with you — yesterday, but the office said you were — out sick. — Tôi đã cố liên lạc với bạn hôm qua — nhưng văn phòng nói bạn bị ốm'),
  ('have a look at', NULL, 'Có cái nhìn vào cái gì', 'Have a look at these figures! — Nhìn những con số này đi!'),
  ('in charge of', '/ɪn tʃɑːdʒ əv/', 'phụ trách', 'She is in charge of marking department. — Cô ấy phụ trách phòng marketing'),
  ('instant message', NULL, 'Tin nhắn nhanh thông qua hệ thống mạng', 'I need to send an instant messsage to — my boss to send him a picture of this — report. — Tôi cần gửi cho sếp 1 tin nhắn qua mạng — để gửi hình ảnh của báo cáo này.'),
  ('goggles', '/ˈɡɑːɡlz/', 'Kính bảo hộ', 'My swimming goggles keep steaming up — so I can’t see. — Kính bơi của tôi liên tục có hơi nước — nên tôi không thể thấy gì'),
  ('protective eyewear', NULL, 'Kính bảo hộ', 'Wearing protective eyewear will keep — you safe from injury. — Đeo kính bảo hộ giúp bạn an toàn khỏi — chấn thương'),
  ('try out', '/trˈaɪ ˈaʊt/', 'Thử chất lượng', 'They''re trying out a new projector for the — show. — Họ đang thử nghiệm chiếu máy chiếu — mới cho buổi diễn'),
  ('vegetarian lasagna', NULL, 'Mì ý chay', 'If you ''re vegetarian, let ''s try this — vegetarian lasagna. It ''s very delicious — Nến bạn ăn chay, hãy thử món mỳ ý — chay này. Nó rất ngon.'),
  ('vendor', '/ˈvendər/', 'Nhà cung cấp, người bán hàng hóa', 'Our company deals with many vendors — of women’s clothing. — Công ty chúng tôi làm ăn với nhiều công — ty bán thời trang nữ'),
  ('apply for', '/əˈplaɪ/', 'Nộp đơn', 'We could apply for a loan to buy a car. — Chúng tôi có thể nộp đơn vay vốn để — mua xe'),
  ('be in a rush', NULL, 'Trong tình trạng vội', 'The note looked like it had been written — in a rush — Giấy nhớ có vẻ như được viết trong tình — trạng vội'),
  ('be overbooked', '/ oʊvərˈbʊk/', 'Đăng ký trước quá nhiều', 'The flight was heavily overbooked. — Chuyến bay được quá nhiều đặt vé'),
  ('turn in', '/tˈɜːn ˈɪn/', 'Trả lại', 'You must turn in your pass when you — leave the building. — Bạn phải trả lại thẻ khi rời tòa nhà'),
  ('boarding pass', NULL, 'Thẻ lên máy bay', 'When boarding the plane, you have — show your boarding pass — Khi lên máy bay, bạn phải trình ra thẻ — lên máy bay'),
  ('candle', '/ˈkændl/', 'Nến', 'Shall I light a candle? — Tôi thắp nến nhé?'),
  ('check in', '/tʃˈɛk ˈɪn/', 'Sự đăng kí ở khách sạn', 'We''ve checked in at the hotel. — Chúng tôi vừa đăng kí phòng ở khách — sạn'),
  ('check out', '/tʃˈɛk ˈaʊt/', 'Sự trả phòng', 'Guests should check out of their rooms — by noon. — Khách nên trả phòng trước trưa'),
  ('depend on', NULL, 'Phụ thuộc vào', 'He knew he could depend on her to deal — with the situation. — Anh ấy biết anh ấy có thể dựa vào cô ấy — để giải quyết tình hình này'),
  ('efficiency', '/ɪˈfɪʃnsi/', 'Sự hiệu quả', 'I was impressed by the efficiency with — which she handled the crisis. — Tôi rất ấn tượng bởi sự hiệu quả với — cách cô ấy xử lý khủng hoảng'),
  ('fragrant', '/ˈfreɪ.ɡrənt/', 'Thơm ngát', 'The sauce itself was light, fragrant and — slightly sweet. — Nước sốt nhẹ, thơm dịu và không ngọt — quá'),
  ('loud', '/laʊd/', 'Ồn ào', 'She spoke in a very loud voice. — Cô ấy nói với giọng lớn'),
  ('on-site', '/ ɑːnˈsaɪt/', 'Tại nơi công trường', 'We''re meeting the contractor on-site — tomorrow. — Chúng tôi gặp nhà thầu ở công trường — ngày mai'),
  ('preorder', '/ˈpriː ɔːrdər/', 'Đặt trước', 'To pre-order the album, visit our website. — Để đặt trước album, vui lòng vào website — của chúng tôi'),
  ('reimburse', '/ riːɪmˈbɜːrs/', 'Trả lại, bồi hoàn', 'We will reimburse any expenses — incurred. — Chúng tôi sẽ hoàn lại bất kỳ chi phí nào — phát sinh'),
  ('Launch a campain', NULL, 'Tung ra chiến dịch', 'They are launching a campain to boost — their ads. — Họ đang tung ra chiến dịch để thúc đẩy — quảng cáo của mình'),
  ('take down', '/tˈeɪk dˈaʊn/', 'Rời thứ gì khỏi vị trí trước đó', 'It must be time to take down the holiday — decorations. — Phải mất thời gian để gỡ đồ trang trí — ngày lễ ra'),
  ('violinist', '/ vaɪəˈlɪnɪst/', 'Người chơi violin', 'He was an excellent violinist and a lover — of music. — Ông ấy là 1 nhà violon xuất sắc và là 1 — người yêu âm nhạc'),
  ('work on', '/wˈɜːk ˈɒn/', 'Nỗ lực làm gì đó', 'You need to work on your pronunciation — a bit more — Bạn cần tập trung phát âm của bạn hơn — nưã.'),
  ('win an award', NULL, 'Thắng 1 giải thưởng', 'This advertising agency won an award — for best marketing campaign last year. — Công ty quảng cáo này giành giải — thưởng năm ngoái cho chiến dịch — marketing tốt nhất năm ngoái')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 4 · Bài nói ngắn (B1)', 'B1', 'TOEIC Part 4 · Bài nói ngắn', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC Part 4 · Bài nói ngắn (B1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Accomplish', '/əˈkɑːm.plɪʃ/', 'Thực hiện, đạt tới (mục đích...)', 'The students accomplished the task in less — than ten minutes. — Các sinh viên đã hoàn thành nhiệm vụ chưa — đầy mười phút.'),
  ('Afterwards', '/ˈæf.tɚ.wɚdz/', 'Sau này, về sau, sau đấy', 'We had tea, and afterwards we sat in the — garden for a while. — Chúng tôi đã uống trà, và sau đó ngồi trong — vườn 1 lúc.'),
  ('Assistance', '/əˈsɪs.təns/', 'Sự giúp đỡ, trợ giúp', 'Teachers can''t give students any assistance — in exams. — Giáo viên không thể cho học sinh bất kỳ sự — trợ giúp nào trong các kỳ thi.'),
  ('At least', '/ət liːst/', 'Ít nhất', 'It''s a small house but at least there''s a — garden. — Đó là một căn nhà nhỏ nhưng ít nhất vẫn có — vườn'),
  ('Automated', '/ˈɔ·tə meɪ·tɪd/', 'Tự động ( với mục đích giảm bớt công việc do con người làm)', 'This part of the assembly process is now — fully automated — Bộ phận này của quy trình lắp ráp nay đã — hoàn toàn tự động'),
  ('Be located in', NULL, 'Được đặt tại...', 'The palace was located in the middle of a — forest. — Cung điện được đặt ở giữa một khu rừng.'),
  ('Be supposed to do', '/səˈpoʊzd tuː duː/', 'Được cho là', 'The appointments are supposed to be made — without favour — Các cuộc hẹn được cho là được thực hiện — mà không có sự ủng hộ.'),
  ('Best- performing', '/best pə''fɔ:miη/', 'Hiệu suất tốt nhất', 'The day''s best-performing stocks were — shares of retailers. — Những cổ phiếu có hiệu suất tốt nhất trong — ngày là cổ phiếu của các nhà — bán lẻ.'),
  ('Branch manager', '/bræntʃ ˈmæn.ə.dʒɚ/', 'Giám đốc chi nhánh', 'If the matter cannot be resolved by the staff, — you should ask to see the — branch manager. — Nếu nhân viên không giải quyết vấn đề, bạn — nên yêu cầu gặp giám đốc — chi nhánh.'),
  ('Business plan', '/ˈbɪz.nɪs plæn/', 'Kế hoạch kinh doanh', 'Your business plan should encompass — financial information such as — projections for profit and loss and cash-flow. — Kế hoạch kinh doanh của bạn nên bao gồm — thông tin tài chính như dự báo — lợi nhuận và lỗ và dòng tiền.'),
  ('Bancel', '/ˈkæn.səl/', 'Xoá bỏ, huỷ bỏ, bãi bỏ', 'They had to cancel tomorrow''s game — because of the bad weather. — Họ đã phải hủy bỏ trận đấu vào ngày mai vì — thời tiết xấu.'),
  ('Checklist', '/ˈtʃek.lɪst/', 'Bản liệt kê những mục cần kiểm tra', 'I have a checklist of things that I must do — today. — Tôi có một bản liệt kê những điều tôi phải — làm hôm nay.'),
  ('Consistently', '/kənˈsɪs·tənt·li/', 'Liên tục, không đổi', 'His movies are consistently thought- — provoking. — Những bộ phim của ông ấy luôn gây suy — nghĩ.'),
  ('Coworker', '/ koʊˈwɝː.kɚ/', 'Bạn cùng làm việc với nhau; bạn đồng nghiệp', 'No man could have a more ideal co-worker. — Không ai có thể có một đồng nghiệp lý tưởng — hơn.'),
  ('Damaged', '/ˈdæm.ɪdʒd/', 'Hư hỏng', 'Both the cars involved in the accident looked — badly damaged. — Cả hai chiếc xe tham gia vụ tai nạn đều bị hư — hỏng nặng'),
  ('Direct-mail advertising', NULL, 'Quảng cáo trực tiếp qua email', 'We should cancel our direct-mail advertising — campain — Chúng ta nên hủy bỏ chiến dịch quảng cáo — trực tiếp qua email'),
  ('Enthusiasm', '/ɪnˈθuː.zi.æz.əm/', 'Sự hăng hái, sự nhiệt tình', 'After the accident he lost his enthusiasm for — the sport. — Sau tai nạn, anh đã mất lòng nhiệt huyết đối — với môn thể thao này.'),
  ('Environmental', '/ɪn vaɪ.rənˈmen.təl/', 'Thuộc về môi trường', 'The government is facing pressure from — environmental issues — Chính phủ đang phải đối mặt với áp lực từ — các vấn đề môi trường'),
  ('Facility', '/fəˈsɪl.ə.ti/', 'Khả năng học hoặc làm việc gì một cách dễ dàng', 'He plays the piano with surprising facility — Anh ta chơi piano một cách dễ dàng đến đỗi — kinh ngạc'),
  ('Financial support', '/faɪˈnæn.ʃəl səˈpɔːrt /', 'Hỗ trợ tài chính', 'Is there any hope of getting financial support — for the project? — Liệu có hy vọng nhận được hỗ trợ tài chính — cho dự án không?'),
  ('Find out', '/faɪnd/', 'Khám phá ra, tìm ra', 'I just found out that he was cheating on the — test. — Tôi vừa phát hiện ra rằng anh ấy đã gian lận — trong bài kiểm tra'),
  ('For free', NULL, 'Miễn phí', 'I got this ticket for free from somebody who — didn''t want it — Tôi đã có chiếc vé này không mất tiền do — một người không muốn dùng nó'),
  ('Go around', '/ɡˌəʊ ərˈaʊnd/', 'Đi xung quanh (xuất hiện trong đám đông) hoặc thăm ai đó.', 'You can go around my new house before we — go out for dinner. — Cậu có thể xem xung quanh nhà mới của — mình trước khi chúng ta ra ngoài — ăn tối'),
  ('Go over', '/ɡˌəʊ ˈəʊvə/', 'Kiểm tra, xem xét kỹ lưỡng', 'Go over your work before you write it on — paper — Hãy xem xét kỹ lưỡng công việc của bạn — trước khi viết lên giấy'),
  ('Grab', '/ɡræb/', 'Túm lấy, vồ lấy, giật lấy', 'The cat grabs the mouse — Con mèo vồ lấy con chuột'),
  ('Humidity', '/hjuːˈmɪd.ə.ti/', 'Sự ẩm ướt, độ ẩm', 'I don''t like the humidity of this climate. — Tôi không thích độ ẩm của khí hậu này.'),
  ('In order to do', NULL, 'Để/để mà làm....', 'She studied hard in order to get high score — Cô ấy đã học hành chăm chỉ để đạt điểm — cao'),
  ('Including', '/ɪnˈkluːd/', 'Bao gồm cả, kể cả', 'There are twelve people , including the — children — Có mười hai người, kể cả trẻ em'),
  ('Leading', '/ˈliː.dɪŋ/', 'Lãnh đạo, hướng dẫn, dẫn đầu', 'He has established himself as the leading — candidate in the election. — Ông ấy đã tự khẳng định mình là ứng cử — viên hàng đầu trong cuộc bầu cử.'),
  ('Mandarin', '/ˈmæn.dɚ.ɪn/', 'Quan chức', 'It often seems that true power lies with the — Civil Service mandarins, rather — than MPs and cabinet ministers. — Có vẻ như quyền lực thực sự nằm ở các — quan chức, chứ không phải là — các nghị sĩ và các bộ trưởng.'),
  ('Mayor', '/mer/', 'Thị trưởng', 'We need a mayor who is tough enough to — clean up this town. — Chúng ta cần thị trưởng đủ nghiêm khắc để — làm sạch thành phố này.'),
  ('Minor', '/ˈmaɪ.nɚ/', 'Nhỏ hơn, không quan trọng, thứ yếu', 'She suffered only minor injuries. — Cô ấy chỉ bị thương nhẹ.'),
  ('Point out', '/pɔɪnt aʊt /', 'Chỉ ra, lưu ý', 'She was quick to point out that it wasn''t her — fault. — Cô ấy đã nhanh chóng chỉ ra rằng đó không — phải là lỗi của cô.'),
  ('Rake', '/reɪk/', 'Tìm kỹ, lục soát', 'He raked in the drawer looking for his — passport. — Anh ấy lục soát trong ngăn kéo tìm kiếm hộ — chiếu của mình.'),
  ('Sculpture', '/ˈskʌlp.tʃɚ/', 'Tác phẩm điêu khắc', 'There''s a new exhibition of sculpture on at — the city gallery. — Có một triển lãm mới về những tác phẩm — điêu khắc tại phòng trưng bày — thành phố.'),
  ('Shovel', '/ˈʃʌv.əl/', 'Nhấc, dịch chuyển (cái gì) bằng xẻng', 'I spent hours shovelling snow — Tôi đã mất nhiều thời giờ để xúc tuyết'),
  ('Stable', '/ˈsteɪ.bəl/', 'Ổn định ; không có khả năng thay đổi', 'After several part-time jobs, he''s now got a — stable job in a bank. — Sau nhiều công việc bán thời gian, anh ta đã — có một công việc ổn định tại — một ngân hàng.'),
  ('Thermostat', '/ˈθɝː.mə.stæt/', 'Bộ điều chỉnh nhiệt', 'I thought the fridge stopped operating — because of its thermostat — Tôi nghĩ rằng tủ lạnh ngừng hoạt động bởi bộ — điều chỉnh nhiệt của nó'),
  ('Ticketing', '/ˈtɪkɪtɪŋ/', 'Sự đặt vé', 'Electronic ticketing allows customers to buy — airline seats online. — Đặt vé điện tử cho phép khách hàng mua vé — máy bay trực tuyến.'),
  ('Top- performing', '/tɑːp pə''fɔ:miη/', 'Hiệu suất hàng đầu', 'Retailers were among the top-performing — shares in the first half of the year. — Các nhà bán lẻ nằm trong số những cổ phiếu — có hiệu suất kinh doanh hàng — đầu trong nửa đầu năm nay.'),
  ('Wlling to do', NULL, 'Sẵn lòng làm gì', 'I''m willing to support Mary because of her — kindness — Tôi sẵn lòng ủng hộ Mary vì sự tốt bụng của — cô ấy'),
  ('Worth a try', NULL, 'Đáng thử ( bằng cả nỗ lực)', 'I make sure that tudying abroad is worth a try — Tôi chắc chắn rằng việc du học nước ngoài — là đáng để thử'),
  ('A round of applause', NULL, 'Một tràng vỗ tay', 'The singer got a big round of applause. — Ca sĩ ấy đã có một tràng pháo tay rất to'),
  ('Be equipped with', '/ɪˈkwɪpt/', 'Được trang bị', 'The kitchen of this delightful cottage is fully — equipped with all mod cons — including a dishwasher. — Nhà bếp của ngôi nhà nghỉ mát này được — trang bị đầy đủ với tất cả các tiện — nghi bao gồm máy rửa bát.'),
  ('Be willing to do', NULL, 'Sẵn lòng làm gì', 'I''m willing to support Mary because of her — kindness — Tôi sẵn lòng ủng hộ Mary vì sự tốt bụng của — cô ấy'),
  ('Business card', '/ˈbɪz.nɪs kɑːd/', 'Danh thiếp', 'A business card should never be used for a — friendly call. — Một danh thiếp không nên được sử dụng cho — một cuộc gọi thân mật'),
  ('Care for', '/kˈeə fɔː/', 'Chăm sóc, nuôi nấng, trông nom', 'She can''t go out to work because she has to — stay at home to care for her — elderly mother. — Cô không thể ra ngoài làm việc vì cô phải ở — nhà để chăm sóc cho — người mẹ già'),
  ('Clearance sale', NULL, 'Sự bán những món hàng tồn đọng với giá hạ', 'As business slowed, some chains held — clearance sales to lure customers — and get rid of summer goods. — Khi hoạt động kinh doanh bị chậm lại, một số — chuỗi đã tổ chức bán những — món hàng tồn động với giá hạ để thu hút — khách hàng và thoát khỏi hàng hoá — mùa hè.'),
  ('Color scheme', '/ˈkʌl.ɚ skiːm/', 'Cách phối hợp màu sắc', 'There are many ways of color scheme that — you can try using — Có rất nhiều cách phối hợp màu sắc mà bạn — nên thử sử dụng'),
  ('Decorated', '/ˈdek·ə reɪt/', 'Được trang trí', 'The cake was decorated to look like a car. — Bánh được trang trí giống như một chiếc xe — hơi.'),
  ('Drop by', '/drˈɒp bˈaɪ/', 'Ghé thăm, ghé qua ( ko có mời trước)', 'He dropped by the woman’s house to ask for — money — Anh ta ghé qua nhà người phụ nữ để đòi tiền'),
  ('Drop off', '/drˈɒp ˈɒf/', 'Thiu thiu ngủ; ngủ lơ mơ', 'I dropped off and missed the end of the film. — Tôi thiu thiu ngủ và bỏ lỡ đoạn kết của bộ — phim.'),
  ('Eco-friendly', '/ˈiː.koʊ frend.li/', 'Không có hại đến môi trường, gần gũi với môi trường', 'Eco-friendly products have been designed to — do the least possible damage — to the environment — Các sản phẩm thân thiện với môi trường đã — được thiết kế để gây ra những — thiệt hại ít nhất có thể đối với môi trường'),
  ('Focus on', '/ˈfoʊ.kəs/', 'Tập trung vào', 'Tonight''s programme focuses on the way — that homelessness affects — the young. — Chương trình tối nay tập trung vào cách mà — người vô gia cư ảnh hưởng — đến giới trẻ.'),
  ('Go through with', '/ɡˌəʊ θrˈuː wɪð/', 'Hoàn thành, làm đến cùng', 'He’d threatened to quit many times, but I — never thought he’d go through with it — Anh ấy đã đe dọa bỏ nhiều lần, nhưng tôi — không bao giờ nghĩ anh ấy sẽ hoàn — thành điều đó đến cùng'),
  ('Hair coloring', NULL, 'Nhuộm tóc', 'Hair coloring is the practice of changing the — hair color — Nhuộm tóc là cách thực hiện việc thay đổi — màu tóc'),
  ('Hairstyling', NULL, 'Kiểu tóc', 'I love that hairstyling — Tôi thích kiểu tóc đó'),
  ('Hue', '/hjuː/', 'Màu sắc', 'In the Caribbean waters there are fishes of — every hue. — Ở vùng biển Caribbean có rất nhiều loài cá — đa màu sắc.'),
  ('Human Resources', '/ hjuː.mən ˈriː.zɔːrz/', 'Ngành quản trị nhân sự', 'Human Resources jobs are related to — recruiting activities, planning to — implement appropriate policies to accomplish — the work effectively. — Các công việc của HR liên quan đến các — hoạt động tuyển dụng, lên kế hoạch — triển khai các chính sách phù hợp để hoàn — thành công việc một cách — hiệu quả nhất.'),
  ('Impressive', '/ɪmˈpres.ɪv/', 'Gây ấn tượng sâu sắc ( người khác làm)', 'That was an impressive shot from such a — young footballer — Đó là một cú sút ấn tượng đến từ một cầu — thủ trẻ'),
  ('In spite of', '/ ɪn spaɪt əv/', 'Mặc dù, Tuy', 'In spite of his age, he still leads an active life. — Mặc dù đã có tuổi, anh vẫn có một cuộc — sống năng động.'),
  ('Institute', '/ˈɪn.stə.tuːt/', 'Viện; học viện; trường; hội sở', 'The institute derives all its money from — foreign investments. — Học viện thu được tất cả tiền từ các khoản — đầu tư nước ngoài.'),
  ('Jewelry', '/ˈdʒu·əl·ri/', 'Đồ châu báu; đồ nữ trang', 'She has some lovely pieces of jewellery. — Cô ấy có một số đồ trang sức rất đáng yêu.'),
  ('Keep track of', '/kiːp ˈtræk əv/', 'Theo dõi', 'My sister’s had so many jobs, I can’t keep — track (of) anymore. — Em gái của tôi đã có rất nhiều công việc, tôi — không thể theo dõi được nữa.'),
  ('Located', '/ləʊˈkeɪtɪd/', 'Được đặt vị trí, nằm ở', 'The offices are conveniently located just a — few minutes from the main station. — Các văn phòng được đặt vị trí thuận tiện chỉ — cách ga chính vài phút.'),
  ('Mailbox', '/ˈmeɪl.bɑːks/', 'Hộp thư', 'Look out for our emails in your electronic — mailbox! — Hãy tìm tin nhắn của chúng tôi trong hộp thư — điện tử của bạn!'),
  ('Make room', NULL, 'Nhường chỗ cho (+for...)', 'It is likely that older houses were removed to — make room for these churches. — Rất có thể những ngôi nhà cũ đã được dời đi — để nhường chỗ cho những — nhà thờ này.'),
  ('Motorcycle', '/ˈmoʊ.tɚ saɪ.kəl/', 'Xe máy', 'I used to go to school by motorcycle — Tôi từng đến trường bằng xe máy'),
  ('Newly', '/ˈnuː.li/', 'Gần đây', 'I''d like to introduce our newly appointed — members of staff. — Tôi muốn giới thiệu các nhân viên mới được — bổ nhiệm gần đây của chúng tôi'),
  ('On the way out', NULL, 'Trên đường ra (di chuyển)', 'We were on our way out when the phone — rang. — Chúng tôi đang trên đường ra khi điện thoại — reo.'),
  ('Operational', '/ ɑː.pəˈreɪ.ʃən.əl/', 'Sẵn sàng để dùng; sẵn sàng hành động', 'The telephone is fully operational again — Điện thoại lại hoàn toàn dùng được rồi'),
  ('Over the course of', NULL, 'Trong suốt quá trình của, trong lúc làm', 'The insurance covers you if you are injured — in the course of your employment — Bảo hiểm có bao gồm nếu bạn bị thương — trong quá trình làm việc'),
  ('Pale yellow', '/peɪl ˈjel.oʊ/', 'Màu vàng nhạt', 'She wore a pale yellow dress — Cô ấy mặc một chiếc váy màu vàng nhạt'),
  ('Paycheck', '/ˈpeɪ.tʃek/', 'Tiền lương, séc lương', 'It''s easy to go on expensive holidays when — you have a paycheck — Thật dễ dàng để đi vào những ngày lễ xa xỉ — khi bạn có tiền lương'),
  ('Payroll department', '/ˈpeɪ.roʊl dɪˈpɑːt.mənt/', 'Phòng kế toán', 'She had worked at payroll department for 10 — years — Cô ấy đã làm ở phòng kế toán 10 năm'),
  ('Printing shop', '/ˈprɪn.tɪŋ ʃɑːp/', 'Cửa hàng in', 'I bought this book at the printing shop — Tôi mua cuốn sách này ở cửa hàng in'),
  ('Quantity', '/ˈkwɑːn.tə.ti/', 'Con số, số lượng;', 'Police found a large quantity of drugs in his — house — Cảnh sát tìm thấy một lượng lớn thuốc trong — nhà anh ấy'),
  ('Reduce', '/rɪˈduːs/', 'Giảm, giảm bớt, hạ', 'Do nuclear weapons really reduce the risk of — war? — Vũ khí hạt nhân có thực sự làm giảm nguy — cơ chiến tranh?'),
  ('Regarding', '/rɪˈɡɑːr.dɪŋ/', 'Về ( ai/cái gì); về việc, đối với (vấn đề...)', 'The company is being questioned regarding — its employment policy. — Công ty đang bị đặt câu hỏi về chính sách — việc làm của mình.'),
  ('Resident', '/ˈrez.ə.dənt/', 'Có nhà ở một nơi nào đó; cư trú', 'She''s resident in Moscow. — Cô ấy cư trú ở Moscow.'),
  ('Sign up', '/saɪn/', 'Đăng ký', 'She''s signed up for evening classes at her — college. — Cô đã đăng ký vào các lớp học buổi tối ở — trường đại học của cô ấy.'),
  ('Spectacular', '/spekˈtæk.jə.lɚ/', 'Đẹp mắt, ngoạn mục', 'He scored a spectacular goal in the second — half. — Anh ghi một bàn thắng ngoạn mục trong hiệp — hai.'),
  ('Staff lounge', '/ stæf laʊndʒ/', 'Phòng nghỉ/ chờ của nhân viên (thường được trang trí thoải mái bắt mắt và trang bị nhiều đồ ăn vặt, vật liệu cho hoạt động giải trí', 'The purpose of staff lounge is providing — space with informal atmosphere — within the workplace — Mục đích của phòng nghỉ nhân viên là cung — cấp không gian với không khí — thân mật trong nơi làm việc'),
  ('State-of-the-art', '/ steɪt.əv.ðiːˈɑːrt/', 'Tiên tiến; tối tân', 'The control panel uses all the newest — technology and is considered — state-of-the-art. — Bảng điều khiển sử dụng tất cả các công — nghệ mới nhất và được coi là — rất tối tân'),
  ('Total', '/ˈtoʊ.təl/', 'Tổng số, toàn bộ số lượng', 'The trip cost a total of £250, insurance — included — Chuyến đi chi phí tổng cộng £ 250, đã được — bao gồm bảo hiểm.'),
  ('Tremendous', '/trɪˈmen.dəs/', 'Ghê gớm, khủng khiếp, dữ dội', 'They were causing a tremendous amount of — noise last night. — Họ đã gây nên một sự ồn ào khủng khiếp — vào đêm qua.'),
  ('Truthfully', '/ˈtruːθ.fəl/', 'Thật thà, chân thật, thành thật', 'The public has a right to expect truthful — answers from politicians. — Công chúng có quyền mong đợi câu trả lời — trung thực từ các chính trị gia.'),
  ('Tune in', '/tjˈuːn ˈɪn/', 'Điều chỉnh sóng đài (để nghe)', 'Millions of viewers tuned in to learn the — election results. — Hàng triệu khán giả điều chỉnh sóng đài để — tìm hiểu về kết quả bầu cử.'),
  ('Ultramodern', '/ˌʊltrəmˈɒdən/', 'Siêu hiện đại, cực kỳ tối tân', 'This newest product was regarded as one of — the most ultramordern things in — the world — Sản phẩm mới nhất này được coi là một — trong những thứ siêu hiện đại nhất — trên thế giới'),
  ('Upcoming', '/ˈʌp kʌm.ɪŋ/', 'Sắp tới', 'The parties met to nominate candidates for — the upcoming election. — Các bên đã gặp nhau để đề bạt ứng cử viên — cho cuộc bầu cử sắp tới.'),
  ('Apologize for', '/əˈpɒl.ə.dʒaɪz fɔːr/', 'Xin lỗi', 'I must apologize to Mary for my lateness. — Tôi phải xin lỗi Mary vì sự chậm trễ của tôi.'),
  ('Application', '/ æp.ləˈkeɪ.ʃən/', 'Đơn xin, đơn đăng ký', 'Have you filled in the application form for — your passport yet? — Bạn đã điền đơn xin hộ chiếu chưa?')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 5 · Hoàn thành câu (B1)', 'B1', 'TOEIC Part 5 · Hoàn thành câu', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC Part 5 · Hoàn thành câu (B1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('An array of', '/ən ə''rei əv/', '1 dãy sắp xếp ngay ngắn', 'an array of bottles of different shapes and — sizes — Một dãy những chai có kích thước và hình — thù khác nhau được — sắp xếp ngay ngắn'),
  ('Attraction', '/əˈtræk.ʃən/', 'Sức hấp dẫn, điểm thu hút', 'The opportunity to travel is one of the main — attractions of this job. — Cơ hội đi du lịch là một trong những điểm thu — hút chính của công — việc này.'),
  ('Benefit dinner', '/ˈben.ɪ.fɪt ˈdɪn.ɚ/', 'Bữa tối từ thiện', 'We were invited to such a wonderful benefit — dinner — Chúng tôi đã được mời đến 1 bữa tối từ thiện — thật tuyệt vời'),
  ('Best-selling', '/ besˈselɪŋ/', 'Bán chạy, rất được ưa chuộng', 'This book is one of the best-selling products — of our shop — Cuốn sách này là một trong những sản phẩm — bán chạy nhất của cửa hàng — chúng tôi'),
  ('Board of directors', '/bɔ:d əv di''rektə/', 'Hội đồng quản trị', 'Board of directors is the group of people who — shareholders choose to — manage a company or organization — Hội đồng quản trị là nhóm người mà cổ đông — lựa chọn để quản lý một — công ty hoặc tổ chức'),
  ('Boast', '/bəʊst/', 'Niềm tự hào, niềm kiêu hãnh', 'It is Mary''s boast that she has never missed — a single episode of the show. — Đó là niềm tự hào của Mary rằng cô ấy đã — không bao giờ bỏ lỡ một tập — của chương trình.'),
  ('Call on', '/kɔːl ɑːn/', 'Ghé thăm', 'I was very surprised that my boyfriend called — on me last night — Tôi đã rất bất ngờ khi bạn trai ghé thăm tôi — đêm qua'),
  ('Cater to', '/ˈkeɪ.tɚ tuː/', 'Cung cấp, phục vụ cho', 'Why should you cater to his everyday? — Tại sao bạn nên phục vụ cho mỗi anh ấy mỗi — ngày?'),
  ('Caution', '/ˈkɑː.ʃən/', 'Lời cảnh cáo', 'As a first offender, she got off with a caution. — Là người phạm tội đầu tiên, cô ấy được rời đi — với lời cảnh báo'),
  ('Coating', '/ˈkoʊ.tɪŋ/', 'Một lớp của một chất cụ thể bao phủ một bề mặt', 'a thick coating of snow — một lớp phủ tuyết dày'),
  ('Concerned', '/kənˈsɝːnd/', 'Quan tâm', 'I''m a bit concerned about your health. — Tôi khá quan tâm đến sức khỏe của bạn'),
  ('Construction', '/kənˈstrʌk.ʃən/', 'Sự xây dựng', 'The starting date for the construction work is — September 01. — Ngày khởi công xây dựng là ngày 1 tháng 9.'),
  ('Contained', '/kənˈteɪnd/', 'Bị ngăn lại, bị cấm', 'Government forces have failed to make — rebellion contained. — Các lực lượng của chính phủ đã thất bại — trong việc ngăn chặn cuộc nổi dậy.'),
  ('Deliver a speech', '/dɪˈlɪv.ɚ ə spiːtʃ/', 'Trình bày một bài diễn văn', 'Only specific groups of student have — oppotunities to deliver a speech — Chỉ những nhóm học sinh nổi bật mới có cơ — hội trình bày bài diễn văn'),
  ('Details', '/dɪˈteɪlz/', 'Chi tiết', 'I''ll send you a fax with the details of the — proposal. — Tôi sẽ gửi cho bạn một bản fax với những chi — tiết của đề xuất.'),
  ('Drainage', '/ˈdreɪ.nɪdʒ/', 'Hệ thống thoát nước', 'These plants need a sunny spot with good — drainage. — Những cây này cần một chỗ nắng với một hệ — thống thoát nước tốt.'),
  ('Enjoyable', '/ɪnˈdʒɔɪ.ə.bəl/', 'Thú vị, thích thú', 'He spent an enjoyable afternoon at the — museum. — Anh ấy đã trải qua một ngày thú vị ở bảo — tàng'),
  ('Expansively', '/ɪkˈspæn.sɪv/', 'Cởi mở, chan hoà', 'He was always in an expansive mood in the — party last night. — Anh ấy luôn trong một tâm trạng cởi mở — trong bữa tiệc đêm qua'),
  ('First-time', '/ˈfɝːst taɪm/', 'Trải nghiệm, làm lần đầu tiên', 'Our company has computer program — designed for first-time users — Công ty chúng tôi thiết kế 1 chương trình — máy tính cho người dùng lần đầu'),
  ('Fuse', '/fjuːz/', 'Mẩu vật liệu dễ cháy (dây, giấy) có tia lửa chuyển động theo chiều dài châm ngòi cho pháo, bom... khiến nó nổ', 'My hairdryer''s stopped working - I think the — fuse inside has blown — Máy sấy tóc của tôi ngừng hoạt động - Tôi — nghĩ dây điện bên trong đã hỏng'),
  ('Goods', '/ɡʊdz/', 'Sản phẩm', 'They sell goods such as wallets, purses, and — briefcases. — Họ bán các sản phẩm như là ví da, ví nữ, và — cặp đựng tài liệu'),
  ('Guarantee', '/ ɡer.ənˈtiː/', 'Sự bảo đảm, bảo lãnh', 'There is no guarantee (that) the discussions — will lead to a deal. — Không có gì đảm bảo rằng các cuộc thảo — luận sẽ dẫn đến thỏa thuận.'),
  ('Handiwork', '/ˈhæn.di.wɝːk/', 'Công việc làm bằng tay', 'Mary stood back to admire her handiwork. — Mary đứng lại để chiêm ngưỡng công việc — của cô.'),
  ('Home mortgage', '/ hoʊmˈmɔːr.ɡɪdʒ/', 'Thế chấp nhà cửa', 'People who default on their repayments — have to get their home mortgage — Những người không trả nợ đúng hạn phải thế — chấp nhà của họ'),
  ('Human resource', '/ hjuː.mən ˈriː.zɔːrs/', 'Nguồn nhân lực', 'Over 50% of the city''s unemployed residents — are a viable human resource — for employment — Trên 50% cư dân thất nghiệp của thành phố — là một nguồn nhân lực khả thi — cho việc làm'),
  ('Immediately', '/ɪˈmiː.di.ət.li/', 'Ngay lập tức, ngay tức khắc', 'We really ought to leave immediately. — Chúng ta thực sự phải rời đi ngay lập tức'),
  ('Improvement', '/ɪmˈpruːv.mənt/', 'Sự cải thiện', 'There was a slight improvement in the — economy — Đã có một sự cải thiện nhỏ trong nền kinh tế'),
  ('Income', '/ˈɪn.kʌm/', 'Lợi tức, thu nhập', 'More help is needed for people on low — incomes. — Cần có thêm sự trợ giúp cho những người có — thu nhập thấp.'),
  ('Lately', '/ˈleɪt.li/', 'Gần đây', 'I haven''t been feeling so well lately. — Gần đây tôi cảm thấy không được khỏe'),
  ('Midsize', '/ˈmɪd.saɪz/', 'Trung bình (kích cỡ)', 'We just bought a mid-size car — Chúng tôi vừa mua chiếc ô tô có kích cỡ — trung bình'),
  ('Operation', '/ ɑː.pəˈreɪ.ʃən/', 'Sự vận hành, quá trình hoạt động', 'The whole operation is performed in less — than three seconds. — Toàn bộ hoạt động được thực hiện trong — vòng chưa đầy 3 giây.'),
  ('Orchard', '/ˈɔːr.tʃɚd/', 'Vườn cây ăn quả', 'an apple orchard — Vườn táo'),
  ('Oversee', '/ oʊ.vɚˈsiː/', 'Giám sát', 'As marketing manager, her job is to oversee — all the company''s advertising. — Là giám đốc tiếp thị, công việc của cô là — giám sát tất cả các quảng cáo của — công ty.'),
  ('Ow-interest', '/aʊ ˈɪn.trɪst/', 'Lãi suất thấp', 'You can borrow Mary''s money because of — her giving ow-interest — Bạn có thể mượn tiền Mary vì cô ấy tính lãi — suất thấp'),
  ('Partially', '/ˈpɑːr.ʃəl/', 'Một phần', 'Unfortunately, this is only a partial solution to — the problem. — Thật không may, đây chỉ một phần giải pháp — cho cả vấn đề'),
  ('Pertaining to', '/pɝːˈteɪn tuː/', 'Liên kết, liên quan với một chủ đề, sự kiện hoặc tình huống cụ thể', 'We are only interested in the parts of the — proposals that pertain to local — issues — Chúng tôi chỉ quan tâm đến các phần của đề — xuất liên quan đến các vấn đề — địa phương.'),
  ('Plumbing', '/ˈplʌm.ɪŋ/', 'Hệ thống ống nước', 'There''s something wrong with the plumbing — Có vấn đề gì đó với hệ thống ống nước'),
  ('Preference', '/ˈpref.ər.əns/', 'Sự thích hơn, sự ưa hơn', 'Her preference is for comfortable rather than — stylish clothes. — Sở thích của cô ấy là mặc quần áo thoải mái — hơn là quần áo thời trang.'),
  ('Press release', '/ˈpres rɪliːs/', 'Họp báo', 'The company issued a press release to end — speculation about its future. — Công ty đã mở 1 cuộc họp báo để chấm dứt — suy đoán về tương lai của nó.'),
  ('Preview', '/ˈpriː.vjuː/', 'Sự xem trước, sự duyệt trước (phim ảnh, ảnh...)', 'On today’s show, we’ll have exclusive — previews of some of the best new — music — Trong chương trình hôm nay, chúng tôi sẽ có — những bản xem trước độc — quyền của một số bài nhạc hay nhất'),
  ('Purse', '/pɝːs/', 'Ví nữ', 'I took a coin out of my purse and gave it to — the child. — Tôi lấy đồng tiền ra khỏi ví và đưa nó cho — đứa trẻ.'),
  ('Qualify', '/ˈkwɑː.lə.faɪ/', 'Có đủ tư cách/tiêu chuẩn/điều kiện', 'This course qualifies you to teach in any — secondary school. — Khóa học này đủ điều kiện để bạn giảng dạy — ở bất kỳ trường trung học nào.'),
  ('Regional', '/ˈriː.dʒən.əl/', '(Thuộc) vùng; địa phương', 'There is no conflict between regional and — national interests — Không có xung đột giữa lợi ích địa phương — và quốc gia'),
  ('Repair shop', '/rɪˈper ʃɑːp/', 'Tiệm sửa chữa', 'You really need to take your car to repair — shop because of its broken — mirror pieces — Bạn thực sự cần phải đưa xe của bạn để — tiệm sửa chữa bởi những — mảnh vỡ kính của nó'),
  ('Residential', '/ rez.əˈden.ʃəl/', '(Thuộc) nhà ở', 'It was not safe to locate the chemicals — factory in a residential area. — Không an toàn khi xây dựng nhà máy hóa — chất trong khu dân ở.'),
  ('Sales total', '/seɪlz ˈtoʊ.təl/', 'Tổng doanh thu', 'Well done, guys! Our sales total has been — rising more than yesterday — Làm tốt lắm các bạn! Tổng doanh thu của — chúng ta đã đang tăng nhiều — so với ngày hôm qua'),
  ('Security pass', '/ səˈkjʊr.ə.ti ̬ pæs/', 'Sự vượt qua an ninh', 'Unless you bring abandoned items, it''s easy — to get security pass — Thật dễ dàng để vượt qua an ninh trừ khi — bạn mang theo những vật dụng — bị cấm'),
  ('Shareholder', '/ˈʃer hoʊl.dɚ/', 'Cổ đông', 'Dividends will be sent to shareholders — tomorrow — Cổ tức sẽ được gửi đến các cổ đông vào — ngày mai'),
  ('Shipper', '/ˈʃɪp.ɚ/', 'Người thu xếp việc gửi hàng', 'Mary is waiting for her lipstick shipper — Mary đang đợi người giao son cho cô ấy'),
  ('Submission', '/səbˈmɪʃ.ən/', 'Sự đệ trình; sự đưa ra xem xét (quyết định..)', 'The final deadline for submission of the plan — is tommorrow. — Hạn chót cho việc đệ trình kế hoạch là ngày — mai'),
  ('Take after', '/teɪk ˈæf.tɚ/', 'Chăm sóc', 'She takes after me with her truly love — Cô ấy chăm sóc tôi bằng một tình yêu chân — thật'),
  ('Top-quality', '/tɑːp ˈkwɒl.ə.ti/', 'Chất lượng hàng đầu', 'This item is one of the top-quality products of — our shop — Vật này là một trong những sản phẩm chất — lượng hàng đầu của cửa hàng — chúng tôi'),
  ('Work overtime', '/wɝːk ˈoʊ.vɚ.taɪm/', 'Làm việc ngoài giờ', 'She is so hard-working that never refuses to — work overtime — Cô ấy thật chăm chỉ đến nỗi chưa bao giờ từ — chối làm thêm ngoài giờ'),
  ('A number of', NULL, 'Một số những....', 'A number of hours have passed — Một vài giờ đồng hồ đã trôi qua'),
  ('A sense of humor', NULL, 'Có khiếu hài hước', 'A sense of humor can be a person''s greatest — asset — Khiếu hài hước có thể trở thành món tài sản — lớn nhất của một người'),
  ('Acknowledge', '/əkˈnɑː.lɪdʒ/', 'Chấp nhận sự thật/ thừa nhận cái gì', 'She acknowledged having been at fault. — Cô thừa nhận đã có lỗi.'),
  ('Adapt to', NULL, 'Thích nghi', 'It took me a while to adapt to the new job. — Tôi phải mất một thời gian để thích ứng với — công việc mới.'),
  ('Adhere', '/ədˈhɪr/', 'Dính chặt vào, bám chặt vào', 'A smooth, dry surface helps the tiles adhere — to the wall. — Một bề mặt mịn, khô sẽ giúp gạch ốp chặt — vào tường.'),
  ('Agricultural', '/ æɡ.rəˈkʌl.tʃɚ.əl/', '(Thuộc) nông nghiệp', 'The country''s economy is mainly agricultural — Nền kinh tế của đất nước chủ yếu là nông — nghiệp'),
  ('Anonymously', '/ə''nɔniməsli/', 'Ẩn danh, nặc danh', 'When did a Facebook page I anonymously — created appear ? — Khi nào một trang Facebook mà tôi đã tạo ra — ẩn danh xuất hiện?'),
  ('Archeology', '/ ɑːr.kiˈɑː.lə.dʒi/', 'Khảo cổ học', 'She is an expert on the archaeology of — ancient Egypt. — Cô là một chuyên gia về khảo cổ học về Ai — Cập cổ đại.'),
  ('As opposed to', NULL, 'Trái ngược với', 'His view of the situation is very strongly as — opposed to mine. — Quan điểm của anh ấy đối với tình hình trái — ngược mạnh mẽ với tôi.'),
  ('Be known for', NULL, 'Nổi tiếng hay biết đến bởi rất nhiều người vì cái gì đó', 'This region is known for its fine wines. — Vùng này được biết đến bởi những loại rượu — vang hảo hạng.'),
  ('Bulletin board', '/ˈbʊl.ə.tɪn bɔːrd/', 'Bảng tin, bảng thông báo', 'I''ve put the list of players up on the bulletin — board. — Tôi đã đưa danh sách các cầu thủ lên trên — bảng tin.'),
  ('Closely', '/ˈkloʊs.li/', 'Kỹ lưỡng, tỉ mỉ, cẩn thận', 'He looked again more closely at the marks. — Anh ta nhìn lại lần nữa kỹ hơn các nhãn — hiệu.'),
  ('Compliment', '/ˈkɑːm.plə.mənt/', 'Lời khen, lời ca tụng', 'I take it as a compliment when people say I — look like my mother. — Tôi coi nó như một lời khen khi mọi người nói — rằng tôi trông giống mẹ tôi.'),
  ('Complimentary', '/ kɑːm.pləˈmen.tɚ.i/', 'Ca ngợi, ca tụng, tán tụng', 'The reviews of his latest film have been — highly complimentary. — Các bài đánh giá của bộ phim mới nhất của — ông ấy đã được ca ngợi nhiều.'),
  ('Computerized', '/kəmˈpjuː.tər.aɪzd/', 'Được đưa vào máy tính để làm công việc của hoặc cho (cái gì)', 'The accounts section has been completely — computerized — Phần tài khoản đã được đưa vào máy tính — hoàn toàn'),
  ('Concerns', '/kənˈsɝːn/', 'Mối quan tâm', 'What are your main concerns as a writer ? — Đâu là những mối quan tâm chính của ông — trong cương vị một nhà văn?'),
  ('Construct', '/kənˈstrʌkt/', 'Làm xây dựng (nhà cửa...)', 'The walls are constructed of concrete. — Các bức tường được xây dựng bằng bê tông.'),
  ('Crop', '/krɑːp/', 'Cắt', 'He cropped the photo so that only the face — remained. — Anh ta đã cắt ảnh vậy nên chỉ còn lại khuôn — mặt.'),
  ('Declaration', '/ dek.ləˈreɪ.ʃən/', 'Sự tuyên bố; lời tuyên bố', 'The decree stopped short of a full — declaration of independence. — Nghị định đã chấm dứt việc tuyên bố độc lập — hoàn toàn.'),
  ('Devise', '/dɪˈvaɪz/', 'Nghĩ ra, đặt (kế hoạch), sáng chế, phát minh', 'He''s good at devising language games that — you can play with students — in class. — Anh ấy giỏi nghĩ ra các trò chơi ngôn ngữ mà — bạn có thể chơi với các — sinh viên trong lớp.'),
  ('Engaging', '/ɪnˈɡeɪ.dʒɪŋ/', 'Lôi kéo, hấp dẫn; duyên dáng (nụ cười, giọng nói, cái nhìn...)', 'Ade is a handsome 16-year-old bot with a — warm, engaging smile — Ade là một chàng trai 16 tuổi đẹp trai với nụ — cười ấm áp và hấp dẫn'),
  ('Ethics', '/ˈeθ·ɪks/', 'Đạo đức, luân thường đạo lý', 'Any national law system must be based on — the society’s ethics foundation. — Bất kỳ hệ thống luật pháp nào cũng đều dựa — trên nền tảng đạo đức xã hội.'),
  ('Favorably', '/ˈfeɪ.vər.ə.bəl/', 'Thuận lợi, tốt đẹp', 'Today''s political situation influences our — business favourably — Tình hình chính trị hiện nay ảnh hưởng thuận — lợi đến việc kinh doanh của — chúng ta'),
  ('Financial adviser', '/faɪ næn.ʃəl ˌ ədˈvaɪ.zɚ/', 'Cố vấn tài chính', 'He had been called in as a financial adviser, — he had given his advice and it — had been taken! — Anh ta đã được gọi vào làm cố vấn tài — chính,anh ta đã đưa ra lời khuyên và — điều đó đã được thực hiện!'),
  ('Gesture', '/ˈdʒes.tʃɚ/', 'Điệu bộ; cử chỉ', 'She made a rude gesture at the other driver. — Cô ấy đã làm một cử chỉ thô lỗ với người lái — xe khác.'),
  ('High-quality', '/haɪ ˈkwɑː.lə.ti/', 'Chất lượng cao', 'Consumers are trading up from stores'' own — brands to high-quality garments. — Người tiêu dùng đang buôn bán từ các — thương hiệu riêng của các cửa hàng — đến các sản phẩm may mặc chất lượng cao.'),
  ('Historical', '/hɪˈstɔːr.ɪ.kəl/', 'Có liên quan đến sự kiện của quá khứ', 'Many important historical documents were — destroyed when the library was — bombed. — Nhiều tài liệu lịch sử quan trọng đã bị phá — hủy khi thư viện bị đánh bom.'),
  ('Hopeful', '/ˈhoʊp.fəl/', 'Hy vọng, đầy hy vọng', 'They were hopeful of a successful — agreement — Họ đã hy vọng đạt được một thỏa thuận — thành công.'),
  ('Huge', '/hjuːdʒ/', 'To lớn, đồ sộ, khổng lồ', 'I had a huge lunch, so I''ll only need a snack — for dinner. — Tôi đã có một bữa ăn trưa hoành tráng, vì — vậy tôi chỉ cần một bữa ăn nhẹ cho — bữa tối.'),
  ('In addition to', NULL, 'Bên cạnh...', 'In addition to his apartment in Manhattan, he — has a villa in Italy and a castle — in Scotland. — Bên cạnh căn hộ ở Manhattan, ông còn có — biệt thự ở Ý và lâu đài ở Scotland.'),
  ('Inquire', '/ɪnˈkwaɪr/', 'Hỏi để được biết điều gì; hỏi thăm', 'She inquired of me most politely whether I — wished to continue — Cô ta hỏi tôi hết sức lịch sự là tôi muốn tiếp — tục nữa hay không'),
  ('Isolating', '/''aisəleitiη/', 'Tách rời, độc lập', 'Other more detailed chemical research has — elucidated the difficulty of isolating — individual phenolic antioxidants — Các nghiên cứu hóa học chi tiết khác đã làm — sáng tỏ sự khó khăn trong việc — cô lập các chất chống oxy hóa phenol'),
  ('Keep A from doing', NULL, 'Ngăn chặn A làm gì', 'Try to keep the children from throwing food — all over the floor. — Cố gắng ngăn không cho trẻ em ném đồ ăn — trên sàn nhà.'),
  ('Laboriously', '/ləˈbɔː.ri.əs.li/', 'Cần cù, siêng năng, chăm chỉ', 'He wrote out the list laboriously by hand. — Anh ta đã viết ra danh sách bằng tay một — cách chăm chỉ.'),
  ('Locate', '/loʊˈkeɪt/', 'Có trụ sở ở, nằm ở', 'The five-star hotel will locate on Thuy Van — Beach — Khách sạn năm sao sẽ nằm ở bãi biển Thùy — Vân'),
  ('Management', '/ˈmæn.ədʒ.mənt/', 'Ban quản lý, ban quản đốc', 'Management has offered staff a three — percent pay increase. — Ban quản lý đã cung cấp cho nhân viên mức — tăng ba phần trăm.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 6 · Hoàn thành đoạn văn (B1)', 'B1', 'TOEIC Part 6 · Hoàn thành đoạn văn', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC Part 6 · Hoàn thành đoạn văn (B1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Barely', '/''beəli/', 'Gần như không', 'I got a cold these days; right now I can barely — stand up — Tôi bị cảm lạnh mấy hôm rồi, và hiện tại tôi — gần như không thể đứng dậy'),
  ('Comment', '/''kɔment/', 'Bình luận', 'The plans were sent to the council for — comment — Bản kế hoạch được gửi tới hội đồng để nhận — xét'),
  ('Hesitate', '/''heziteit/', 'Do dự', 'She seems to hesitate, unsure of what to say — Cô ấy có vẻ do dự, không chắc vào những gì — mình nói'),
  ('Throughout', '/θru:''aut/', 'Từ đầu đến cuối, suốt', 'The house is well furnished throughout — Khắp nhà đã được trang bị đầy đủ nội thất'),
  ('Vacancy', '/''veikənsi/', 'Chỗ trống (trong tuyển dụng)', 'There are 2 vancancies left in R&D — Department — Còn lại 2 vị trí trống ở phòng R&D'),
  ('Diverse', '/dai''və:s/', 'Đa dạng', 'I prefer a more diverse range of music to — listen to — Tôi thích nghe đang dạng nhiều thể loại nhạc — hơn'),
  ('Entire', '/ɪnˈtaɪə(r)/', 'Toàn bộ', 'My plans are to travel the entire world — Kế hoạch đời tôi là đi du lịch toàn thế giới'),
  ('Reserve', '/ri''zə:v/', 'Dự trữa', 'To reserve some money for later use — Dự trữ một ít tiền để dùng sau này'),
  ('Technological', '/,teknə''lɔdʤik/', 'Thuộc kỹ thuật', 'Technological advances in computing and — telecommunications have reduced the need — for many people to travel to work. — Tiến bộ kỹ thuật trong lĩnh vực máy tính và — viễn thông đã giảm thiểu nhu cầu đi lại vì — công việc của nhiều người'),
  ('Urgent', '/ˈəːdʒ(ə)nt/', 'Khẩn cấp', 'The most urgent thing in a fire is to make sure — everyone is out of the building. — Điều khẩn cấp nhất trong một vụ hỏa hoạn là — chắc chắc tất cả mọi người đã ra khỏi tòa nhà'),
  ('Volume', '/ˈvɒl.juːm/', 'Khối lượng', 'What is the volume of the water tank? — Bể nước này chứa được bao nhiêu?'),
  ('Afterward', '/ˈæf·tər·wərd/', 'Sau đó', 'We had a swim and afterward we lay on the — beach for a while. — Chúng tôi đã đi bơi và sau đó nằm trên bờ — biển một chút'),
  ('Current', '/ˈkʌr.ənt/', 'Hiện tại', 'The word is no longer in current use. — Từ này hiện giờ đã không còn được dùng'),
  ('Household', '/ˈhaʊs.həʊld/', 'Hộ gia đình', 'By the 1960s, most households had a TV. — Đến năm 1960, hầu hết các hộ gia đình đã có — TV'),
  ('Transportation', '/ træn.spɔːˈteɪ.ʃə ˌ n/', 'Phương tiện vận chuyển', 'Bicycles are a cheap and efficient form/means — of transportation. — Xe đạp là loại phương tiện rẻ và hiệu quả'),
  ('Adopt', '/əˈdɒpt/', 'Nhận nuôi', 'They''ve adopted a baby girl. — Họ đã nhận nuôi một bé gái'),
  ('Council', '/ˈkaʊn.səl/', 'Hội đồng', 'They''ve been engaged in a legal battle with — the council for several months. — Chúng tôi đã tham gia một trận chiến pháo lý — với hội đồng được vài tháng'),
  ('Damage', '/ˈdæm.ɪdʒ/', 'Phá hủy', 'Many buildings were badly damaged during — the war. — Rất nhiều tòa nhà bị phá hủy nghiêm trọng — bởi chiến tranh'),
  ('Delighted', '/dɪˈlaɪ.tɪd/', 'Vui vẻ, hài lòng', 'Pat was delighted with her new house. — Pat rất hài lòng với nhà mới của cô ấy'),
  ('Directly', '/daɪˈrekt.li/', 'Trực tiếp', 'You will report directly to the boss. — Bạn sẽ báo cáo trực tiếp với sếp'),
  ('Eliminate', '/iˈlɪm.ɪ.neɪt/', 'Loại trừ', 'He was eliminated in the third round of the — competition. — Anh ấy bị loại từ vòng 3 của cuộc thi'),
  ('Ensure', '/in''ʃuə/', 'Đảm bảo', 'Officials will ensure that the election is carried — out fairly. — Chính quyền đảm bảo rằng cuộc bầu cử sẽ — được diễn ra công bằng'),
  ('Entry', '/''entri/', 'Lối vào, cổng vào', 'I can''t go down that street - there''s a "No — entry" sign. — Tôi không thể đi xuống đường đó, có tấm biển — "Cấm vào"'),
  ('Inform', '/ɪnˈfɔːm/', 'Thông báo, truyền tin', 'Why wasn''t I informed about this earlier? — Tại sao tôi không được thông báo điều này — sớm hơn?'),
  ('Pick', '/pɪk/', 'Chọn lựa', 'One of my sisters has been picked for the — Olympic team. — Một trong số các chị của tôi đã được chọn đi — thi Olympic'),
  ('Protection', '/prəˈtek.ʃən/', 'Sự bảo vệ', 'Always wear goggles as a protection for your — eyes when using the machines. — Luôn đeo kính bảo hộ để bảo vệ mắt bạn khi — sử dụng các loại máy'),
  ('Temporary', '/ˈtem.pər.ər.i/', 'Tạm thời', 'Don''t worry, his depression is only temporary — - it''ll soon pass. — Đừng lo lắng, anh ấy chỉ buồn tạm thời bây — giờ thôi, anh ấy sẽ vượt qua nhanh tôi')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 7 · Đọc hiểu văn bản (B1)', 'B1', 'TOEIC Part 7 · Đọc hiểu văn bản', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'TOEIC Part 7 · Đọc hiểu văn bản (B1)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('abandon', '/əˈbændən/', 'Bỏ, bỏ rơi', 'They abandoned the match because of — rain. — Họ bỏ trận đấu vì mưa'),
  ('crash', '/kræʃ/', 'Đột nhiên ngừng lại(máy tính)', 'Files can be lost if the system suddenly — crashes. — Dữ liệu có thể bị mất nếu hệ thống đột — nhiên ngừng lại'),
  ('dull', '/dʌl/', 'Buồn tẻ, chán ngắt chậm hiểu', 'The first half of the game was pretty dull. — Nửa đầu của trờ chơi khá buồn tẻ'),
  ('ecological', '/ iːkəˈlɑːdʒɪkl/', '(Thuộc) sinh thái học', 'The ecological consequences of a — nuclear war are incalculable. — Hậu quả sinh thái của chiến tranh hạt — nhân là không thể tính toán được'),
  ('enthusiastic', '/ɪn θuːziˈæstɪ ˌ k/', 'Nhiệt tình', 'They were so enthusiastic, so full of fun. — Họ rất nhiệt tình, rất nhiều niềm vui'),
  ('humorous', '/ˈhjuːmərəs/', 'Năng khiếu hài hước', 'Her latest book is a humorous look at — teenage life. — Cuốn sách mới nhất của cô ấy là 1 cái — nhìn hài hước về cuộc sống tuổi thiếu — niên'),
  ('insight', '/ˈɪnsaɪt/', 'Sự sâu sắc, cái nhìn sâu bên trong sự vật', 'The book gives us fascinating insights — into life in Mexico. — Cuốn sách cho chúng tôi cái nìn sâu sắc — tuyệt về trong cuộc sống ở Mexico'),
  ('philosophy', '/fəˈlɑːsəfi/', 'Triết học, triết lý', 'Her philosophy of life is to take every — opportunity that presents itself. — Triết lý cuộc sống của cô ấy là giành lấy — các cơ hôi mà nó xuất hiện'),
  ('principle', '/ˈprɪnsəpl/', 'Nguyên tắc', 'I refuse to lie about it; it''s against my — principles. — Tôi từ chối lừa dối về chuyện này, nó — chống lại các nguyên tắc của tôi'),
  ('simplify', '/ˈsɪmplɪfaɪ/', 'Đơn giản hóa', 'He tried to simplify the story for the — younger audience. — Anh ấy cố đơn giản câu chuyện cho — những khán giả trẻ'),
  ('sponsor', '/ˈspɑːnsər/', 'Nhà tài trợ', 'The race organizers are trying to attract — sponsors. — Nhà tổ chức cuộc đưa đang cố gắng thu — hút nhà tài trợ'),
  ('switch', '/swɪtʃ/', 'Hoán đổi, thay đổi', 'The meeting has been switched to next — week. — Buổi họp được chuyển sang tuần tới'),
  ('critic', '/ˈkrɪtɪk/', 'Nhà phê bình', 'The critics loved the movie — Những nhà phê bình thích bộ phim'),
  ('obstacle', '/ˈɑːbstəkl/', 'Trở ngại', 'A lack of qualifications can be a major — obstacle to finding a job. — Thiếu trình độ là 1 trở ngại lớn khi tìm — việc làm'),
  ('poetry', '/ˈpoʊətri/', 'Thơ ca', 'She started writing poetry at a young age. — Cô ấy bắt đầu làm thơ khi còn nhỏ'),
  ('dishwasher', '/ˈdɪʃ wɑː.ʃɚ/', 'Máy rửa bát', 'Have you ever used the dishwasher? — Bạn đã từng sử dụng máy rửa bát bao giờ — chưa?'),
  ('essential', '/ɪˈsenʃl/', 'Chủ yếu, thiết yếu', 'Even in small companies, computers are — an essential tool. — Thậm chí ở những công ty nhỏ, máy tính — là công cụ chủ yếu'),
  ('flash', '/flæʃ/', 'Lóe sáng', 'The fireworks flashed and exploded in the — sky. — Pháo hoa lóe sáng và nổ trên bầu trời'),
  ('interrupt', '/ ɪntəˈrʌpt/', 'Làm gián đoạn', 'Sorry to interrupt, but there''s someone to — see you. — Xin lỗi vì ngắt quãng nhưng có ai đó gặp — bạn'),
  ('lodge', '/lɑːdʒ/', 'Nhà nghỉ cho các hoạt động ngoài trời', 'I am planning to go skiing this winter and — live in ski lodge for a week. — Tôi định đi trượt tuyến mùa đông anfy và — sống trong nhà nghỉ trong 1 tuần'),
  ('registration', '/ redʒɪˈstreɪʃn/', 'Sự đăng kí', 'New members are required to pay a — registration fee. — Thành viên mới được yêu cầu nộp phí — đăng kí'),
  ('decline', '/dɪˈklaɪn/', 'Giảm', 'The number of tourists to the resort — declined by 10% last year. — Số lượng khách du lịch tới khu nghỉ — dưỡng giảm 10% năm ngoái'),
  ('firmly', '/ˈfɜːrmli/', 'Kiên quyết', '‘I can manage,’ she said firmly. — Tôi có thể xử lý" Cô ấy kiên quyết'),
  ('geographical', '/ dʒiːəˈɡræfɪk/', 'Thuộc địa lý', 'The company''s fastest growing — geographical area was Asia, which — increased by 22%. — Khu vực địa lý phát triên mạnh nhất của — công ty là châu Á, tăng 22%'),
  ('grill', '/ɡrɪl/', 'Nướng', 'Grill the sausages for ten minutes. — Nướng xúc xích trong 10 phút'),
  ('massive', '/ˈmæsɪv/', 'To lớn, đồ sộ', 'The explosion made a massive hole in — the ground. — Vụ nổ gây ra 1 hố lớn trên mặt đất'),
  ('narrate', '/ˈnæreɪt/', 'Thuật lại', 'She entertained them by narrating her — adventures in Africa. — Cô ấy làm họ thích thú bằng việc kể lại — hành trình của mình ở châu Phi'),
  ('attain', '/əˈteɪn/', 'Đạt được', 'He has attained the highest grade in his — music exams. — Anh ấy đạt được điểm cao nhất trong kỳ — thi nhạc'),
  ('disturbance', '/dɪˈstɜːrbəns/', 'Sự quấy rầy, náo động', 'Residents are tired of the disturbance — caused by the nightclub. — Dân cư mệt mỏi với sự náo động gây ra — bởi câu lạc bộ đêm'),
  ('permanent', '/ˈpɜːrmənənt/', 'Lâu dài, vĩnh cửu', 'She is looking for a permanent place to — stay. — Cô ấy đang tìm kiếm 1 chỗ ở lâu dài'),
  ('pottery', '/ˈpɑːtəri/', 'Đồ gốm', 'They sell pottery and other handmade — goods. — Họ bán đồ gốm và các mặt hàng tự làm — khách'),
  ('prominent', '/ˈprɑːmɪnənt/', 'Nổi bật, xuất chúng', 'He played a prominent part in the — campaign. — Anh ấy giữ vai trò nổi bật trong chiến — dịch'),
  ('solid', '/ˈsɑːlɪd/', 'Rắn, chắc chắn', 'These chains seem fairly solid. — Những chiếc ghế này có vẻ chắc chắn'),
  ('stunning', '/ˈstʌnɪŋ/', 'Cực kỳ ấn tượng, tuyệt vời', 'You look absolutely stunning! — Trông bạn hoàn toàn ấn tượng!'),
  ('substantial', '/səbˈstænʃl/', 'Đáng kể, lớn lao', 'Substantial numbers of people support — the reforms. — Một lượng người đáng kể ủng hộ các cải — cách'),
  ('undergo', '/ ʌn.dɚˈɡoʊ/', 'Trải qua', 'The drug is currently undergoing trials in — America. — Loại thuốc này đang được trả qua các — thử nghiệm ở Mỹ')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B1 · Bộ 01', 'B1', 'Nền tảng B1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'Từ vựng cốt lõi CEFR B1 · Bộ 01' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('accommodation', '/əˌkɒməˈdeɪʃn/', 'Sự điều tiết, sự thích nghi, sự làm cho phù hợp.', 'The room offers accommodation for four guests.'),
  ('act', '/ækt/', 'Hành động, việc làm, cử chỉ, hành vi.', 'An act of violence can be very scary.'),
  ('ad', '/æd/', '(viết tắt của advertisement).', 'I saw a funny ad on the television.'),
  ('advise', '/ədˈvaɪz/', 'Khuyên, khuyên bảo, răn bảo.', 'I advise you to rest today.'),
  ('aim', '/eɪm/', 'Sự nhắm.', 'The hunter took aim at the target.'),
  ('alarm', '/əˈlɑːm/', 'Sự báo động, sự báo nguy.', 'We heard the loud air-raid alarm last night.'),
  ('ambition', '/æmˈbɪʃn/', 'Hoài bão, khát vọng.', 'Her ambition pushed her to study every night.'),
  ('analyse', '/ˈænəlaɪz/', 'Phân tích.', 'You need to analyse the data carefully.'),
  ('annoy', '/əˈnɔɪ/', 'Làm trái ý, làm khó chịu, làm bực mình; chọc tức, làm cho tức giận.', 'Small delays annoy me in the morning.'),
  ('apologize', '/əˈpɑːləˌdʒɑɪz/', 'Xin lỗi, tạ lỗi.', 'You should apologize for being late today.'),
  ('arrest', '/əˈrest/', 'Sự bắt giữ.', 'The police took him into arrest immediately.'),
  ('arrival', '/əˈraɪvl/', 'Sự đến, sự tới nơi.', 'Her arrival was late but welcome.'),
  ('atmosphere', '/ˈætməsfɪə(r)/', 'Quyển khí.', 'Spacecraft can travel into the upper atmosphere of our planet.'),
  ('attach', '/əˈtætʃ/', 'Gắn, dán, trói buộc.', 'Please attach a label to every bag.'),
  ('ban', '/bæn/', 'Cấm, cấm chỉ.', 'They will ban smoking in the park.'),
  ('base', '/beɪs/', 'Cơ sở, nền, nền tảng, nền móng.', 'Trust is the base of good teamwork.'),
  ('battery', '/ˈbætri/', 'Khẩu đội (pháo).', 'The battery fired three shells.'),
  ('battle', '/ˈbætl/', 'Trận đánh; cuộc chiến đấu.', 'The battle lasted until sunset.'),
  ('beauty', '/ˈbjuːti/', 'Vẻ đẹp, sắc đẹp, nhan sắc.', 'The garden''s beauty surprised every visitor.'),
  ('belief', '/bɪˈliːf/', 'lòng tin, đức tin; sự tin tưởng.', 'Do you have belief in your own abilities?'),
  ('bell', '/bel/', 'Cái chuông; nhạc (ở cổ ngựa... ).', 'A bell hung over the door.'),
  ('bend', '/bend/', 'Chỗ uốn, chỗ cong; chỗ rẽ.', 'There is a sharp bend in the road ahead.'),
  ('bite', '/baɪt/', 'Sự cắn, sự ngoạm; miếng cắn; vết cắn.', 'The dog gave my hand a small bite.'),
  ('block', '/blɒk/', 'Khối, tảng, súc (đá, gỗ...).', 'We moved a heavy block into the corner.'),
  ('bomb', '/bɒm/', 'Quả bom.', 'A bomb helped the team.'),
  ('border', '/ˈbɔːdə(r)/', 'Bờ, mép, vỉa, lề.', 'There is a white border around the page.'),
  ('bother', '/ˈbɒðə(r)/', 'Điều bực mình, điều khó chịu, điều buồn bực, điều phiền muộn.', 'That delay was a real bother.'),
  ('breath', '/breθ/', 'Hơi thở, hơi.', 'Take a deep breath before you start speaking.'),
  ('breathe', '/briːð/', 'Hít, thở.', 'Try to breathe slowly and relax.'),
  ('breathing', '/ˈbriːðɪŋ/', 'Sự thở, sự hô hấp.', 'Her breathing sounded fast and shallow.'),
  ('bride', '/braɪd/', 'Cô dâu.', 'The bride smiled as she entered the room.'),
  ('bubble', '/ˈbʌbl/', 'Bong bóng, bọt, tăm.', 'A soap bubble floated through the air.'),
  ('bury', '/ˈberi/', 'Chôn, chôn cất; mai táng.', 'They bury the old box in the garden.'),
  ('campaign', '/kæmˈpeɪn/', 'Chiến dịch.', 'The military started a new campaign.'),
  ('campus', '/ˈkæmpəs/', 'Khu sân bãi (của các trường trung học, đại học), khuôn viên trường.', 'Students crossed the campus between classes.'),
  ('cap', '/kæp/', 'Mũ lưỡi trai, mũ vải (y tá cấp dưỡng... ); mũ (công nhân, giáo sư, quan toà, lính thuỷ... ).', 'He wore a red cap.'),
  ('captain', '/ˈkæptɪn/', 'Người cầm đầu, người chỉ huy, thủ lĩnh.', 'The captain led the team to victory.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B1 · Bộ 02', 'B1', 'Nền tảng B1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'Từ vựng cốt lõi CEFR B1 · Bộ 02' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('ceremony', '/ˈserəməni/', 'Nghi thức, nghi lễ.', 'They held a simple ceremony after the ceremony began.'),
  ('challenge', '/ˈtʃælɪndʒ/', 'Tiếng hô "đứng lại" (của lính đứng gác).', 'The guard gave the challenge at the gate.'),
  ('champion', '/ˈtʃæmpiən/', 'Người vô địch, nhà quán quân.', 'He is the world chess champion this year.'),
  ('channel', '/ˈtʃænl/', 'Eo biển.', 'The ship crossed the channel at dawn.'),
  ('chapter', '/ˈtʃæptə(r)/', 'Chương (sách).', 'This chapter explains the main idea.'),
  ('cheat', '/ˈtʃit/', 'Trò lừa đảo, trò lừa bịp; trò gian lận, ngón gian.', 'The game was fixed by a cheat.'),
  ('chest', '/tʃest/', 'Rương, hòm, tủ, két.', 'She kept her medicine chest in the hallway.'),
  ('childhood', '/ˈtʃaɪldhʊd/', 'Tuổi thơ ấu, thời thơ ấu.', 'Childhood can shape a person''s habits.'),
  ('clause', '/klɔːz/', 'Mệnh đề.', 'Please identify the main clause in this sentence.'),
  ('climb', '/klaɪm/', 'Sự leo trèo.', 'The climb was harder than we expected.'),
  ('clue', '/kluː/', 'Đầu mối; manh mối.', 'The note gave a clue to the answer.'),
  ('coal', '/kəʊl/', 'Than đá.', 'We burned coal to heat the old house.'),
  ('coin', '/kɔɪn/', 'Đồng tiền (tiền đồng, tiền kim loại); tiền.', 'I found a shiny coin on the ground.'),
  ('communication', '/kəˌmjuːnɪˈkeɪʃn/', 'Sự truyền đạt, sự thông tri, sự thông tin; tin tức truyền đạt', 'Good communication helps teams work faster.'),
  ('comparison', '/kəmˈpærɪsn/', 'Sự so sánh.', 'This new model does not bear comparison with it.'),
  ('competitor', '/kəmˈpetɪtə(r)/', 'Người cạnh tranh; đấu thủ, đối thủ.', 'Her main competitor opened a shop nearby.'),
  ('conclusion', '/kənˈkluːʒn/', 'sự kết thúc, sự chấm dứt; phần cuối', 'We reached the conclusion at sunset.'),
  ('confuse', '/kənˈfjuːz/', 'Làm lộn xộn, làm lung tung, xáo trộn.', 'Too many notes confuse the learner.'),
  ('connection', '/kəˈnɛkʃən/', 'Sự liên quan, sự liên lạc, mối quan hệ; sự chấp nối, sự kết nối.', 'Is there a connection between these two events?'),
  ('consist', '/kənˈsɪst/', 'gồm có, bao gồm', 'The box should consist of three parts.'),
  ('consumer', '/kənˈsjuːmə(r)/', 'Người tiêu dùng, người tiêu thụ (hàng hoá, thực phẩm... ).', 'Every consumer wants fair prices.'),
  ('contrast', '/ˈkɒntrɑːst/', 'sự tương phản, sự trái ngược (giữa)', 'The contrast between day and night is clear.'),
  ('costume', '/ˈkɒstjuːm/', 'Quần áo, y phục.', 'They wore traditional national costume for the parade.'),
  ('cottage', '/ˈkɒtɪdʒ/', 'Nhà tranh.', 'They spent the weekend in a small cottage.'),
  ('cotton', '/ˈkɒtn/', 'Bông.', 'She bought a soft cotton shirt for the summer.'),
  ('count', '/kaʊnt/', 'Bá tước (không phải ở Anh) ((xem) earl).', 'The count visited the village in spring.'),
  ('countryside', '/ˈkʌntrisaɪd/', 'Nông thôn, miền quê, vùng quê, địa phương (ở nông thôn).', 'We spent the weekend in the countryside.'),
  ('court', '/kɔːt/', 'Sân nhà.', 'The children played in the court behind the house.'),
  ('currency', '/ˈkʌrənsi/', 'Sự lưu hành; thời gian lưu hành ((thường) nói về tiền tệ).', 'The old word kept currency for many years.'),
  ('curtain', '/ˈkɜːtn/', 'Màn cửa.', 'She pulled the curtain to block out the sun.'),
  ('custom', '/ˈkʌstəm/', 'Phong tục, tục lệ.', 'We must follow every local custom here.'),
  ('cut', '/kʌt/', 'Sự cắt, sự đốn, sự chặt, sự thái; nhát chém, nhát thái, vết đứt, vết xẻ, vết mổ.', 'There is a deep cut in his leg.'),
  ('deal', '/diːl/', 'Gỗ tùng, gỗ thông.', 'The table was made from pine deal.'),
  ('decorate', '/ˈdekəreɪt/', 'Trang hoàng, trang trí.', 'We decorate the room with lights and flowers.'),
  ('define', '/dɪˈfaɪn/', 'Định nghĩa (một từ... ).', 'Can you define this new word for me?'),
  ('definition', '/ˌdefɪˈnɪʃn/', 'Sự định nghĩa, lời định nghĩa.', 'Please write the definition in simple words.'),
  ('departure', '/dɪˈpɑːtʃə(r)/', 'Sự rời khỏi, sự ra đi, sự khởi hành.', 'The old man took his departure from this life.'),
  ('development', '/dɪˈveləpmənt/', 'Sự trình bày, sự bày tỏ, sự thuyết minh (vấn đề, luận điểm, ý kiến... ).', 'Her development of the idea was clear.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B1 · Bộ 03', 'B1', 'Nền tảng B1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'Từ vựng cốt lõi CEFR B1 · Bộ 03' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('diagram', '/ˈdaɪəɡræm/', 'Biểu đồ.', 'The diagram helped explain the idea.'),
  ('diamond', '/ˈdaɪəmənd/', 'Kim cương.', 'She wore a beautiful diamond ring today.'),
  ('difficulty', '/ˈdɪfɪkəlti/', 'Sự khó khăn, nỗi khó khăn, nỗi gay go; điều cản trở, điều trở ngại.', 'She managed to overcome a difficulty during the race.'),
  ('dirt', '/dɜːt/', 'Đâm bằng dao găm.', 'The hunter dirtied the cloth with a knife.'),
  ('disadvantage', '/ˌdɪsədˈvɑːntɪdʒ/', 'Sự bất lợi; thế bất lợi.', 'This rule puts you at a disadvantage.'),
  ('dislike', '/dɪsˈlaɪk/', 'Sự không ưa, sự không thích, sự ghét.', 'I have a dislike for bitter coffee.'),
  ('documentary', '/ˌdɒkjuˈmentri/', 'Tài liệu, (thuộc) tư liệu.', 'We watched an interesting documentary about space last night.'),
  ('donate', '/dəʊˈneɪt/', 'Tặng, cho, biếu; quyên góp, quyên cúng.', 'We donate food to the shelter every month.'),
  ('doubt', '/daʊt/', 'Sự nghi ngờ, sự ngờ vực; sự không chắc, sự hồ nghi.', 'His strange behavior caused a lot of doubt.'),
  ('drum', '/drʌm/', 'Cái trống.', 'He beat the drum during the parade.'),
  ('dust', '/dʌst/', 'Bụi.', 'She found a small piece of gold dust.'),
  ('duty', '/ˈdjuːti/', 'Sự tôn kính, lòng kính trọng (người trên).', 'You must show duty to your elders.'),
  ('earthquake', '/ˈɜːθkweɪk/', 'Sự động đất.', 'The earthquake shook dishes off the shelf.'),
  ('economy', '/ɪˈkɒnəmi/', 'nền kinh tế; sự tiết kiệm', 'We wonder about the ability of our businesses to compete in the global economy.'),
  ('edge', '/edʒ/', 'Cạnh, đường biên, bờ. Dùng Trong hình học, lý thuyết đồ thị (cạnh đồ thị), ...', 'The edge was important at work.'),
  ('editor', '/ˈedɪtə(r)/', 'chủ bút (báo, tập san...)', 'The editor checked every article before print.'),
  ('educate', '/ˈedʒukeɪt/', 'Giáo dục, cho ăn học.', 'Parents must educate children with patience.'),
  ('effort', '/ˈefət/', 'Công sức, sự cố gắng, sự ráng sức; sự cố thử làm.', 'She finished the task with little effort.'),
  ('election', '/ɪˈlekʃn/', 'Sự chọn.', 'The local election will take place next week.'),
  ('emergency', '/iˈmɜːdʒənsi/', 'Tình trạng khẩn cấp.', 'Please call for help in an emergency.'),
  ('emotion', '/ɪˈməʊʃn/', 'Cảm xúc.', 'Joy is the strongest emotion she feels.'),
  ('employment', '/ɪmˈplɔɪmənt/', 'Sự dùng, sự thuê làm (công... ).', 'His employment starts next Monday.'),
  ('enemy', '/ˈɛnəmi/', 'Kẻ thù, kẻ địch, địch thủ; quân địch, tàu địch.', 'You should never be your own enemy.'),
  ('engineering', '/ˌɛn(d)ʒɪˈnɪərɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của engineer.', 'Engineering a better bridge takes careful planning.'),
  ('entertain', '/ˌentəˈteɪn/', 'Tiếp đãi, chiêu đãi.', 'We entertain guests with tea and fresh fruit.'),
  ('escape', '/ɪsˈkeɪp/', 'Sự trốn thoát; phương tiện để trốn thoát, con đường thoát, lối thoát.', 'The open door gave us an escape.'),
  ('exchange', '/ɪksˈtʃeɪndʒ/', 'Sự đổi, sự đổi chác, sự trao đổi; vật trao đổi.', 'The exchange of gifts made the holiday very special.'),
  ('excitement', '/ɪkˈsaɪtmənt/', 'Sự kích thích, sự kích động; tình trạng bị kích thích, tình trạng bị kích động.', 'The concert created great excitement in the hall.'),
  ('expedition', '/ˌekspəˈdɪʃn/', 'Cuộc viễn chinh; đội viễn chinh.', 'The expedition crossed the desert slowly.'),
  ('explode', '/ɪkˈspləʊd/', 'Làm nổ.', 'The old can of paint may explode.'),
  ('explosion', '/ɪkˈspləʊʒn/', 'Sự nổ; sự nổ bùng (cơn giận).', 'Fragments from the explosion still form a system of particles whose centre of mass keeps moving at constant velocity if it is a closed system.'),
  ('export', '/ɪkˈspɔːt/', 'Hàng xuất khẩu; (số nhiều) khối lượng hàng xuất khẩu.', 'Tea is an important export for the country.'),
  ('fasten', '/ˈfɑːsn/', 'Buộc chặt, trói chặt.', 'Please fasten your seatbelt before we depart.'),
  ('favour', '/ˈfeɪvə(r)/', 'Thiện ý; sự quý mến.', 'She found favour with her new boss today.'),
  ('fighting', '/ˈfaɪtɪŋ/', 'Sự chiến đấu, sự đánh nhau.', 'The fighting ended before dark.'),
  ('fitness', '/ˈfɪtnəs/', 'Sự thích hợp, sự phù hợp, sự vừa vặn; sự xứng dáng.', 'The jacket has the fitness for winter.'),
  ('flag', '/flæɡ/', 'Cây irit.', 'A yellow flag grew beside the pond.'),
  ('flood', '/flʌd/', 'Lũ, lụt, nạn lụt.', 'The heavy rain caused a sudden flood last night.'),
  ('flour', '/ˈflaʊə(r)/', 'Bột, bột mì.', 'I need flour for the bread dough.'),
  ('flow', '/fləʊ/', 'Sự chảy.', 'In steady flow, the mass flow rate is the flow rate measured in kilograms per second.'),
  ('force', '/fɔːs/', 'Sức, lực, sức mạnh.', 'He used physical force to open the heavy door.'),
  ('freeze', '/friːz/', 'Sự đông vì lạnh, sự giá lạnh; tình trạng đông vì lạnh.', 'The freeze made the roads slippery.'),
  ('friendship', '/frˈɛndʃɪps/', 'Số nhiều của friendship', 'Their friendships lasted through many school years.'),
  ('frighten', '/ˈfraɪtn/', 'Làm hoảng sợ, làm sợ.', 'Do not frighten the children into crying.'),
  ('fry', '/fraɪ/', 'Cá mới nở, cá bột.', 'A fry swam near the bank.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B1 · Bộ 04', 'B1', 'Nền tảng B1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'Từ vựng cốt lõi CEFR B1 · Bộ 04' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('fuel', '/ˈfjuːəl/', 'Chất đốt, nhiên liệu.', 'We need fuel for the heater.'),
  ('fur', NULL, 'lông thú', NULL),
  ('garage', '/ˈɡærɑːʒ/', 'Ga ra, nhà để ô tô.', 'The car is in the garage.'),
  ('generation', '/ˌdʒenəˈreɪʃn/', 'Sự sinh ra, sự phát sinh ra.', 'The generation of new ideas took time.'),
  ('gentleman', '/ˈdʒentlmən/', 'Người hào hoa phong nhã.', 'He always behaves like a true gentleman.'),
  ('ghost', '/ɡəʊst/', 'Ma.', 'Do you believe in a scary ghost?'),
  ('glove', '/ɡlʌv/', 'Bao tay, tất tay, găng.', 'He wore gloves in the cold wind.'),
  ('go', '/ɡəʊ/', 'Đi, đi đến, đi tới.', 'We should go to the park today.'),
  ('grade', '/ɡreɪd/', 'Grát.', 'The road had a gentle grade.'),
  ('graduate', '/ˈɡrædʒuət/', 'Grad.', 'The graduate held a microscope.'),
  ('grain', '/ɡreɪn/', 'Thóc lúa.', 'The barn was full of grain.'),
  ('growth', '/ɡrəʊθ/', 'Sự lớn mạnh, sự phát triển.', 'The growth of the plant was fast.'),
  ('guard', '/ɡɑːd/', 'Sự thủ thế, sự giữ miếng (đấu gươm, quyền Anh... ).', 'He took a defensive guard during the match.'),
  ('happiness', '/ˈhæpinəs/', 'Sự sung sướng, hạnh phúc.', 'Her happiness showed in her bright smile.'),
  ('hate', '/heɪt/', 'Lòng căm thù; sự căm hờn, sự căm ghét.', 'His hate showed in his angry words.'),
  ('headline', '/ˈhedlaɪn/', 'Tiêu đề, phiêu đề: Hàng chữ bên dưới nhan đề, nêu vắn tắt mục tiêu của nhan đề đó.', 'The headline of the news caught my attention.'),
  ('heating', '/ˈhiːtɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của heat.', 'The soup is heating on the stove.'),
  ('helicopter', '/ˈhelɪkɒptə(r)/', 'Máy bay lên thẳng, trực thăng, máy bay trực thăng.', 'The helicopter played a key role.'),
  ('highlight', '/ˈhaɪlaɪt/', 'Chỗ nổi bật nhất, chỗ đẹp nhất, chỗ sáng nhất (trong một bức tranh).', 'The bright window is the highlight of the room.'),
  ('horror', '/ˈhɒrə(r)/', 'Sự khiếp, sự ghê rợn.', 'She watched the scene with horror.'),
  ('hurricane', '/ˈhʌrɪkən/', 'Bão (gió cấp 8).', 'The hurricane damaged many homes.'),
  ('hurry', '/ˈhʌri/', 'Sự vội vàng, sự hấp tấp, sự hối hả, sự gấp rút.', 'Why is there so much hurry this morning?'),
  ('identity', '/aɪˈdentəti/', 'danh tính; bản sắc', 'Before I can give you money from your bank account, you have to prove your identity.'),
  ('immigrant', '/ˈɪmɪɡrənt/', 'Nhập cư (dân... ).', 'An immigrant family opened a small bakery.'),
  ('importance', '/ɪmˈpɔːtns/', 'Sự quan trọng, tầm quan trọng.', 'This issue is of great importance to our company.'),
  ('impression', '/ɪmˈpreʃn/', 'Ấn tượng.', 'His speech made a strong impression on the audience.'),
  ('indicate', '/ˈɪndɪkeɪt/', 'Chỉ, cho biết, ra dấu.', 'The sign indicates the way to the station.'),
  ('injure', '/ˈɪndʒə(r)/', 'Làm tổn thương, làm hại, làm bị thương.', 'Do not injure your hand with that tool.'),
  ('intelligence', '/ɪnˈtelɪdʒəns/', 'Sự hiểu biết.', 'Her intelligence solved the problem quickly.'),
  ('intention', '/ɪnˈtenʃn/', 'Ý định, mục đích.', 'My intention is to finish early.'),
  ('iron', '/ˈaɪən/', 'Sắt.', 'The gate is made of heavy iron and wood.'),
  ('journal', '/ˈdʒɜːnl/', 'Báo hằng ngày.', 'She read the journal before breakfast.'),
  ('keyboard', '/ˈkiːbɔːd/', 'Bàn phím (pianô); bàn chữ (máy chữ).', 'Please type your name on the keyboard.'),
  ('kick', '/kɪk/', 'Trôn chai (chỗ lõm ở đít chai).', 'The bottle had a small kick at the base.'),
  ('killing', '/ˈkɪlɪŋ/', 'Sự giết chóc, sự tàn sát.', 'The killing appeared in the report.'),
  ('kiss', '/kɪs/', 'Cái hôn.', 'She gave him a quick kiss.'),
  ('knock', '/nɒk/', 'Cú đánh, cú va chạm.', 'He received a hard knock on the head today.'),
  ('label', '/ˈleɪbl/', 'Một miếng vật liệu nhỏ để dính vào vật và cho biết thông tin về vật đó.', 'The label was important at work.'),
  ('laboratory', '/ləˈbɒrətri/', 'Phòng thí nghiệm; phòng pha chế.', 'The laboratory smelled of clean glass and soap.'),
  ('lack', '/læk/', 'Sự thiếu.', 'The plant died for lack of water.'),
  ('lay', '/leɪ/', 'bài thơ ngắn, bài vè ngắn.', 'He wrote a short lay about winter.'),
  ('layer', '/ˈleɪə(r)/', 'Người đặt, người gài (bẫy).', 'The layer set the trap near the path.'),
  ('lead', '/liːd/', 'Chì.', 'She saw the lead yesterday.'),
  ('leaf', '/liːf/', 'Lá cây; lá (vàng, bạc... ).', 'The tree is covered in green leaf.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B1 · Bộ 05', 'B1', 'Nền tảng B1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'Từ vựng cốt lõi CEFR B1 · Bộ 05' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('leather', '/ˈleðə(r)/', 'Da thuộc.', 'This chair is made of brown leather.'),
  ('length', '/leŋθ/', 'Bề dài, chiều dài, độ dài.', 'The length of the bench is just over one metre.'),
  ('like', '/laɪk/', 'Giống, giống nhau, như nhau, tương tự, cùng loại.', 'They are as like as two peas.'),
  ('lip', '/lɪp/', 'Môi.', 'She has a small cut on her lip.'),
  ('literature', '/ˈlɪtrətʃə(r)/', 'Văn chương, văn học.', 'We studied Vietnamese literature in school.'),
  ('loss', '/lɒs/', 'Sự mất.', 'We felt the loss of her help.'),
  ('mall', '/mɔːl/', 'Búa nặng, búa tạ.', 'He swung the mall with both hands.'),
  ('marriage', '/ˈmærɪdʒ/', 'Sự cưới xin, sự kết hôn, hôn nhân.', 'They are planning their marriage for next summer.'),
  ('measure', '/ˈmeʒə(r)/', 'Sự đo, sự đo lường; đơn vị đo lường, cái để đo.', 'He used a ruler for every measure.'),
  ('mess', '/ˈmɛs/', 'Tình trạng hỗn độn, tình trạng lộn xộn, tình trạng bừa bộn; tình trạng bẩn thỉu.', 'The whole room was in a mess after the party.'),
  ('mine', '/maɪn/', 'Mỏ.', 'The workers are busy inside the coal mine.'),
  ('mixture', '/ˈmɪkstʃə(r)/', 'Sự pha trộn, sự hỗn hợp.', 'This paint is a mixture of blue and white.'),
  ('mood', '/muːd/', 'Lối, cách, thức.', 'The verb can be used in the infinitive mood.'),
  ('move', '/muːv/', 'Sự chuyển động, sự di chuyển, sự xê dịch.', 'Every move he makes seems very careful.'),
  ('mud', '/mʌd/', 'Bùn ((nghĩa đen) & (nghĩa bóng)).', 'The heavy rain turned the road into mud.'),
  ('murder', '/ˈmɜːdə(r)/', 'Tội giết người, tội ám sát.', 'The police are investigating the brutal murder.'),
  ('muscle', '/ˈmʌsl/', 'Bắp thịt, cơ.', 'Exercise helps build muscle over time.'),
  ('mystery', '/ˈmɪstri/', 'Điều huyền bí, điều thần bí.', 'The mystery of the lost city remains unsolved.'),
  ('nail', '/neɪl/', 'Móng (tay, chân); móng vuốt (thú vật).', 'She painted her nails red.'),
  ('nation', '/ˈneɪʃn/', 'Dân tộc.', 'Every nation has its own songs.'),
  ('needle', '/ˈniːdl/', 'Cái kim; kim (la bàn... ).', 'She tried to thread the needle very carefully.'),
  ('neighbourhood', '/ˈneɪbəhʊd/', 'Hàng xóm, láng giềng; tình hàng xóm.', 'All the neighbourhood likes him very much.'),
  ('occasion', '/əˈkeɪʒn/', 'Dịp, cơ hội.', 'We should take this occasion to celebrate our success.'),
  ('organizer', '/ˈɔːɡənaɪzə(r)/', 'Người tổ chức.', 'The organizer made a clear plan.'),
  ('pack', '/pæk/', 'Bó, gói; ba lô (quần áo).', 'She packed a small pack for school.'),
  ('pan', '/pæn/', 'Khay, khuôn (nướng bánh, chứa bánh).', 'She baked cookies on a pan.'),
  ('pass', '/pɑːs/', 'Đi, đi lên; đi qua, đi ngang qua.', 'Can you pass the salt please?'),
  ('passion', '/ˈpæʃn/', 'Cảm xúc mạnh mẽ, tình cảm nồng nàn, đam mê.', 'She spoke with passion about her favorite book.'),
  ('payment', '/ˈpeɪmənt/', 'Sự trả tiền, sự nộp tiền; số tiền trả.', 'I received my payment for the work yesterday.'),
  ('percentage', '/pəˈsentɪdʒ/', 'Số phần trăm, tỷ lệ phần trăm.', 'Only a small percentage finished early.'),
  ('persuade', '/pəˈsweɪd/', 'Làm cho tin; thuyết phục.', 'Can you persuade him to join our team?'),
  ('photographer', '/fəˈtɒɡrəfə(r)/', 'Nhà nhiếp ảnh, thợ nhiếp ảnh.', 'The photographer took pictures at the wedding.'),
  ('photography', '/fəˈtɑːɡrəfi/', 'Thuật nhiếp ảnh, thuật chụp ảnh; sự chụp ảnh.', 'The photography played a key role.'),
  ('pin', '/pɪn/', 'Ghim, đinh ghim.', 'Please pin the note to the board.'),
  ('pipe', '/paɪp/', 'Ống dẫn (nước, dầu...).', 'He kept the pipe in a drawer.'),
  ('planning', '/ˈplænɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của plan.', 'Please planning the note for me.'),
  ('pleasure', '/ˈpleʒə(r)/', 'Niềm vui thích, điều thích thú, điều thú vị, điều vui thú, điều khoái trá.', 'Reading books always brings me great pleasure.'),
  ('plot', '/plɒt/', 'Mảnh đất nhỏ, miếng đất.', 'They bought a small plot of land nearby.'),
  ('poem', '/ˈpəʊɪm/', 'Bài thơ.', 'She wrote a poem about the sea.'),
  ('poet', '/ˈpəʊɪt/', 'Nhà thơ, thi sĩ.', 'The poet wrote a beautiful verse today.'),
  ('poison', '/ˈpɔɪzn/', 'Chất độc, thuốc độc.', 'The snake''s bite contains a deadly poison.'),
  ('politician', '/ˌpɒləˈtɪʃn/', 'Nhà chính trị, chính khách.', 'The politician played a key role.'),
  ('politics', '/ˈpɒlɪtɪks/', 'Chính trị.', 'We should avoid talking about politics today.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B1 · Bộ 06', 'B1', 'Nền tảng B1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'Từ vựng cốt lõi CEFR B1 · Bộ 06' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('port', '/ˈpɔrt/', 'Cảng.', 'The large ship entered the busy port.'),
  ('pot', '/pɒt/', 'Ấm, bình, lọ, chậu, hũ, vại, ca (uống nước); ấm (đầy), bình (đầy), lọ (đầy), chậu (đầy), hũ (đầy), ca (đầy).', 'She poured a pot of hot tea.'),
  ('pour', '/pɔː(r)/', 'Rót, đổ, giội, trút.', 'Please pour some water into my glass.'),
  ('poverty', '/ˈpɒvəti/', 'nghèo đói', 'The word poverty is used in English.'),
  ('powder', '/ˈpaʊdə(r)/', 'Bột; bụi.', 'Dust turned the old box to powder.'),
  ('pray', '/preɪ/', 'Cầu, cầu nguyện.', 'They pray for peace every single night.'),
  ('prayer', '/preə(r)/', 'Kinh cầu nguyện, sự cầu kinh, sự cầu nguyện.', 'She said a silent prayer for peace.'),
  ('prediction', '/prɪˈdɪkʃn/', 'Sự nói trước; sự đoán trước, sự dự đoán.', 'Their prediction of rain was correct.'),
  ('presentation', '/ˌpreznˈteɪʃn/', 'Sự bày ra, sự phô ra; sự trình ra.', 'The presentation explained the new plan.'),
  ('press', '/pres/', 'Sự ép, sự nén, sự bóp, sự ấn.', 'Please press the button to start the machine.'),
  ('pressure', '/ˈpreʃə(r)/', 'Sức ép, áp lực ((nghĩa đen) & (nghĩa bóng)), áp suất.', 'A pressure of one atmosphere corresponds to about 760 millimetre of mercury.'),
  ('pretend', '/prɪˈtend/', 'Làm ra vẻ, giả vờ, giả đò, giả bộ, giả cách.', 'Do not pretend illness just to stay at home.'),
  ('priest', '/priːst/', 'Thầy tu, thầy tế, linh mục (Công giáo).', 'She saw the priest yesterday.'),
  ('prince', '/prɪns/', 'Hoàng tử; hoàng thân; ông hoàng.', 'A prince helped the team.'),
  ('princess', '/ˌprɪnˈses/', 'Bà chúa; bà hoàng; công chúa, quận chúa.', 'The princess waved from the balcony.'),
  ('printing', '/ˈprɪntɪŋ/', 'Sự in.', 'The printing looked sharp and clean.'),
  ('prisoner', '/ˈprɪznə(r)/', 'Người bị giam giữ, người tù; con vật bị nhốt.', 'The prisoner sat quietly in his cell.'),
  ('producer', '/prəˈdjuːsə(r)/', 'Người sản xuất.', 'The producer checked every detail before filming began.'),
  ('profit', '/ˈprɒfɪt/', 'Lợi, lợi ích, bổ ích.', 'Exercise provides a great profit for your health.'),
  ('protest', '/ˈprəʊtest/', 'Cuộc biểu tình.', 'Students held a protest outside the hall.'),
  ('prove', '/pruːv/', 'Chứng tỏ, chứng minh.', 'Can you prove your statement with some evidence?'),
  ('punish', '/ˈpʌnɪʃ/', 'Phạt, trừng phạt, trừng trị.', 'Teachers should punish cheating fairly.'),
  ('punishment', '/ˈpʌnɪʃmənt/', 'Sự phạt, sự trừng phạt, sự trừng trị.', 'The child understood the punishment for breaking rules.'),
  ('push', '/pʊʃ/', 'Sự xô, sự đẩy; cú đẩy.', 'The push of the crowd moved me forward.'),
  ('queue', '/kjuː/', 'Đuôi sam.', 'She wore a long queue at school.'),
  ('quit', '/kwɪt/', 'Vị ngữ thoát khỏi, giũ sạch được.', 'He finally managed to get quit of his fear.'),
  ('quotation', '/kwəʊˈteɪʃn/', 'Sự trích dẫn; đoạn trích dẫn.', 'The quotation helped explain the lesson.'),
  ('racing', '/ˈreɪsɪŋ/', 'Cuộc đua.', 'The racing drew a large crowd.'),
  ('reaction', '/riˈækʃn/', 'Sự phản tác dụng, sự phản ứng lại.', 'His reaction to the news was very surprising.'),
  ('reality', '/riːˈælɪti/', 'Sự thực, thực tế, thực tại; sự vật có thực.', 'Hard work can turn your dreams into reality.'),
  ('reference', '/ˈrefrəns/', 'Sự chuyển đến (một người, một tổ chức có thẩm quyền) để xem xét, sự giao cho giải quyết (một vấn đề gì); thẩm quyền giải quyết.', 'The case was outside the reference of the tribunal.'),
  ('relate', '/rɪˈleɪt/', 'Kể lại, thuật lại.', 'Can you relate a story about your childhood?'),
  ('relation', '/rɪˈleɪʃn/', 'Sự kể lại, sự thuật lại; chuyện kể lại.', 'He gave a relation of the event.'),
  ('religion', '/rɪˈlɪdʒən/', 'Tôn giáo, đạo; sự tín ngưỡng, sự tu hành.', 'What religion do you practice in your country?'),
  ('remain', '/rɪˈmeɪn/', 'Đồ thừa, cái còn lại.', 'Please eat the remain before it gets cold.'),
  ('repeat', '/rɪˈpiːt/', 'Sự nhắc lại, sự lặp lại; cái lặp lại.', 'Please stop that repeat in the song.'),
  ('represent', '/ˌreprɪˈzent/', 'Tiêu biểu cho, tượng trưng cho; tương ứng với.', 'This flag represents hope and unity.'),
  ('respect', '/rɪˈspekt/', 'Sự tôn trọng, sự kính trọng.', 'You should show respect for your elders.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B1 · Bộ 07', 'B1', 'Nền tảng B1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'Từ vựng cốt lõi CEFR B1 · Bộ 07' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('rise', '/raɪz/', 'Sự lên, sự đưa lên, sự kéo lên, sự dâng; lên, sự tăng lên.', 'The birds fly away at the rise of sun.'),
  ('robot', '/ˈrəʊbɒt/', 'Người máy.', 'Starwars C-3PO is a golden robot.'),
  ('roll', '/rəʊl/', 'Cuốn, cuộn, súc, ổ.', 'I bought a fresh roll of bread.'),
  ('rope', '/rəʊp/', 'Dây thừng, dây chão.', 'He tied the boat with a rope.'),
  ('rugby', '/ˈrəɡbi/', 'Môn bóng bầu dục ((cũng) rugby fooball).', 'They watch rugby every Saturday afternoon.'),
  ('safety', '/ˈseɪfti/', 'sự an toàn', 'Always wear a helmet for your personal safety on bikes.'),
  ('sail', '/seɪl/', 'Buồm.', 'The boat has a large white sail.'),
  ('sailor', '/ˈseɪlə(r)/', 'Lính thuỷ, thuỷ thủ.', 'The sailor checked the ropes carefully.'),
  ('sand', '/sænd/', 'Cát.', 'The sand was important at work.'),
  ('script', '/skrɪpt/', 'Một văn bản.', 'He kept the script in a drawer.'),
  ('security', '/sɪˈkjʊərəti/', 'an ninh, an toàn', 'Traditionally, Japanese workers have had good job security. In fact, they usually had a job for life.'),
  ('seed', '/siːd/', 'Hạt, hạt giống.', 'She planted a seed in the garden.'),
  ('servant', '/ˈsɜːvənt/', 'Người hầu, người đầy tớ, người ở.', 'The servant opened the door quietly.'),
  ('setting', '/ˈsetɪŋ/', 'Phương cách hoặc các nơi mà các vật được đặt; thiết định.', 'The setting was important at work.'),
  ('sex', '/seks/', 'Giới tính.', 'They do not distinguish between age and sex.'),
  ('shake', '/ʃeɪk/', 'Sự rung, sự lắc, sự giũ.', 'He gave a quick shake of his head.'),
  ('share', '/ʃeə(r)/', 'Lưỡi cày, lưỡi máy gieo, lưỡi máy cày.', 'He got his share of the harvest.'),
  ('shell', '/ʃel/', 'Vỏ: cấu trúc rỗng và cứng nói chung.', 'The shell was important at work.'),
  ('shine', '/ʃaɪn/', 'Ánh sáng, ánh nắng.', 'The bright shine from the sun hit my eyes.'),
  ('sight', '/saɪt/', 'Sự nhìn, thị lực.', 'The eagle has very sharp long sight for hunting.'),
  ('signal', '/ˈsɪɡnəl/', 'Dấu hiệu, tín hiệu; hiệu lệnh.', 'The electronics in the recorder convert the analogue signal from the temperature sensor into digital values.'),
  ('similarity', '/ˌsɪməˈlærəti/', 'Sự giống nhau, sự tương tự.', 'The similarity was useful in class.'),
  ('sink', '/sɪŋk/', 'Thùng rửa bát, chậu rửa bát.', 'Please put the plates in the sink.'),
  ('slice', '/slaɪs/', 'Miếng mỏng, lát mỏng.', 'Would you like a slice of chocolate cake?'),
  ('soil', '/sɔɪl/', 'Đất.', 'Farmers use rich alluvial soil for their crops.'),
  ('spending', NULL, 'chi tiêu', NULL),
  ('spirit', '/ˈspɪrɪt/', 'Tinh thần.', 'She kept a positive spirit during hard times.'),
  ('spot', '/spɒt/', 'Dấu, đốm, vết.', 'There was a dark spot on the wall.'),
  ('stadium', '/ˈsteɪdiəm/', 'Sân vận động.', 'Thousands filled the stadium on Saturday.'),
  ('statistic', '/stəˈtɪstɪk/', 'Thống kê.', 'The teacher explained the statistic clearly.'),
  ('statue', '/ˈstætʃuː/', 'Tượng.', 'A large statue stands in the city park.'),
  ('stick', '/stɪk/', 'Cái gậy.', 'He walked with a stick after the long hike.'),
  ('stranger', '/ˈstreɪndʒə(r)/', 'Người lạ mặt, người xa lạ.', 'A stranger was waiting at the bus stop.'),
  ('strength', '/streŋθ/', 'Sức mạnh, sức lực, sức khoẻ.', 'Regular exercise improved his strength.'),
  ('string', '/strɪŋ/', 'Dây, băng, dải.', 'A string with a higher linear mass density carries waves more slowly at the same tension.'),
  ('studio', '/ˈstuːdiˌoʊ/', 'Xưởng vẽ, xưởng điêu khắc...', 'She paints alone in her studio.'),
  ('stuff', '/stʌf/', 'Chất, chất liệu; thứ, món.', 'She is the right stuff for this difficult job.'),
  ('substance', '/ˈsʌbstəns/', 'Chất, vật chất.', 'The substance felt smooth and warm.'),
  ('suffer', '/ˈsʌfə(r)/', 'Chịu, bị.', 'Many people suffer from this common cold.'),
  ('summarize', '/ˈsəməˌrɑɪz/', 'Tóm tắt, tổng kết.', 'Please summarize the chapter in three points.'),
  ('summary', '/ˈsʌməri/', 'tóm tắt, sơ lược, giản lược', 'Please provide a summary of your recent trip.'),
  ('supporter', '/səˈpɔːtə(r)/', 'Vật chống đỡ.', 'The wooden supporter held the shelf in place.'),
  ('surface', '/ˈsɜːfɪs/', 'Mặt, mặt ngoài bề mặt.', 'The smooth surface of the table is clean.'),
  ('survive', '/səˈvaɪv/', 'Sống lâu hơn.', 'He managed to survive his older contemporaries.'),
  ('swim', '/swɪm/', 'Sự bơi lội.', 'Swimming is good exercise for the body.'),
  ('symptom', '/ˈsɪmptəm/', 'Triệu chứng.', 'A cough can be a symptom of flu.'),
  ('tail', '/teɪl/', 'Đuôi (thú vật, chim, cá... ).', 'The dog wagged its tail happily.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B1 · Bộ 08', 'B1', 'Nền tảng B1', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B1' AND TenBo = 'Từ vựng cốt lõi CEFR B1 · Bộ 08' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('talent', '/ˈtælənt/', 'Tài, tài ba, tài năng, tài cán.', 'She is a woman of great talent.'),
  ('tape', '/teɪp/', 'Dây, dải (để gói, buộc, viền).', 'Wrap the gift with blue tape.'),
  ('tax', '/tæks/', 'Thuế, cước.', 'The tax on tea is very high.'),
  ('technique', '/tekˈniːk/', 'Kỹ xảo.', 'Practice improved her technique quickly.'),
  ('tend', '/tend/', 'Trông nom, săn sóc, chăm sóc, chăm nom, giữ gìn.', 'She will tend to the garden this weekend.'),
  ('tent', '/tent/', 'Lều, rạp, tăng.', 'We slept in a small tent by the lake.'),
  ('theory', '/ˈθɪəri/', 'Thuyết, học thuyết.', 'Many people study Darwin''s theory of evolution.'),
  ('throat', '/θrəʊt/', 'Họng, cuống họng.', 'The giant reached out to grip him by the throat.'),
  ('tin', '/tɪn/', 'thiếc: nguyên tố hóa học trong bảng tuần hoàn nguyên tố có ký hiệu Sn và số hiệu nguyên tử bằng 50', 'He kept the tin on the desk.'),
  ('toe', '/təʊ/', 'Ngón chân.', 'He hurt his big toe while playing soccer.'),
  ('tongue', '/tʌŋ/', 'Cái lưỡi.', 'My tongue hurt after I bit it.'),
  ('touch', '/tʌtʃ/', 'Sự sờ, sự mó, sự đụng, sự chạm.', 'A gentle touch can calm a child.'),
  ('translate', '/trænsˈleɪt/', 'Dịch, phiên dịch.', 'Can you translate this letter into French?'),
  ('treat', '/triːt/', 'Sự đãi, sự thết đãi.', 'Please let me give you a treat today.'),
  ('treatment', '/ˈtriːtmənt/', 'Sự đối xử, sự đối đãi, sự cư xử (với người nào).', 'He appreciated her kind treatment at school.'),
  ('trick', '/trɪk/', 'Mưu mẹo, thủ đoạn đánh lừa; trò gian trá, trò bịp bợm.', 'He fell for the clever trick easily.'),
  ('truth', '/truːθ/', 'Sự thật, lẽ phải, chân lý.', 'We must always seek the truth in every situation.'),
  ('tube', '/tjuːb/', 'Ống', 'The old television uses a large glass tube.'),
  ('tyre', '/ˈtaɪə(r)/', 'Bản (cao su, sắt... ) cạp vành (bánh xe); lốp xe.', 'You need to replace the old rubber tyre.'),
  ('underwear', '/ˈʌndəweə(r)/', 'Quần áo trong, quần áo lót.', 'Pack extra underwear for the long trip.'),
  ('unemployment', '/ˌʌnɪmˈplɔɪmənt/', 'Sự thất nghiệp; nạn thấp nghiệp.', 'Unemployment rose after the factory closed.'),
  ('union', '/ˈjuːnjən/', 'Sự hợp nhất, sự kết hợp, sự liên kết; liên minh, liên hiệp.', 'The union of several companies created a large firm.'),
  ('version', '/ˈvɜːʃn/', 'Bản dịch.', 'I read the revised version of the novel.'),
  ('victim', '/ˈvɪktɪm/', 'Vật bị hy sinh, người bị chết vì, nạn nhân.', 'He fell victim to a very common cold.'),
  ('warn', '/wɔːn/', 'Báo cho biết.', 'Please warn him of the hidden danger ahead.'),
  ('weapon', '/ˈwepən/', 'Vũ khí ((nghĩa đen) & (nghĩa bóng)).', 'Knowledge is the most powerful weapon of all.'),
  ('weigh', '/weɪ/', 'Đang đi, dọc đường.', 'They were on the weigh home from school.'),
  ('will', '/wɪl/', 'Ý chí, chí, ý định, lòng.', 'Strong will can help you overcome any habit.'),
  ('win', '/wɪn/', 'Sự thắng cuộc.', 'Their win felt important to the team.'),
  ('wing', '/wɪŋ/', 'Cánh (chim, sâu bọ; quả, hạt).', 'The bird spread its wing to fly high.'),
  ('wonder', '/ˈwʌndə(r)/', 'Vật kỳ diệu, kỳ quan, vật phi thường; điều kỳ lạ, điều kỳ diệu; kỳ công.', 'The palace is a wonder of architecture.'),
  ('wool', '/wʊl/', 'Len; lông cừu, lông chiên.', 'My grandmother knitted a soft ball of wool.'),
  ('worry', '/ˈwʌri/', 'Sự lo lắng; điều lo nghĩ.', 'The worry appeared in the report.'),
  ('yard', '/jɑːd/', 'Da, thước Anh (bằng 0,914 mét).', 'The yard was useful in class.'),
  ('youth', '/juːθ/', 'Tuổi trẻ, tuổi xuân, tuổi thanh niên, tuổi niên thiếu.', 'He spent many happy days of youth by the sea.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Accounting', 'B2', 'Accounting', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Accounting' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('accumulate', '/ə''kju:mjuleit/', 'Tích lũy, tích góp, gom góp', 'They have accumulated more than enough information. — Họ đã tích lũy nhiều hơn mức thông tin đủ dùng.'),
  ('asset', '/''æset/', 'Tài sản, của cải', 'The company''s asset are worth millions of dollars. — Tài sản của công ty trị giá hàng triệu đô-la.'),
  ('audit', '/''ɔ:dit/', 'Kiểm toán', 'The independent accountants audited the company''s books. — Những kế toán viên độc lập đã kiểm toán sổ sách kế toán của công ty.'),
  ('budget', '/ˈbʌdʒɪt/', 'Ngân sách, ngân quỹ', 'The company will have to prepare bigger budget for this department next year. — Công ty sẽ phải dự thảo ngân sách nhiều hơn cho bộ phận này vào năm sau.'),
  ('client', '/''klaiənt/', 'Khách, khách hàng', 'We must provide excellent services for our clients, otherwise we will lose them to our competition. — Chúng ta phải cung cấp các dịch vụ xuất sắc cho khách hàng của mình, bằng không chúng ta sẽ để mất họ vào tay đối thủ.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Car Rentals', 'B2', 'Car Rentals', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Car Rentals' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('coincide', '/,kouin''said/', 'Trùng hợp', 'My cousin''s wedding coincided with a holiday weekend, so it was a perfect time to rent a car and go for a drive. — Đám cưới của người anh/em bà con của tôi trùng với kỳ nghỉ lễ cuối tuần, vậy nó là một dịp lý tưởng để thuê ô-tô và đi chơi bằng xe.'),
  ('nervously', '/ˈnɜːvəsli/', 'Bồn chồn, lo lắng', 'As we approached the city Lonnie started driving nervously, so I volunteered to drive that part of the trip. — Lúc mà chúng tôi đến thành phố thì Lonnie bắt đầu lái xe rất căng thẳng, vì vậy tôi tình nguyện lái đoạn đường đó của cuộc hành trình.'),
  ('optional', '/ˈɒpʃ(ə)n(ə)l/', 'Tùy ý lựa chọn, không bắt buộc', 'This exercise is optional; you don''t have to do it. — Bài tập này là tùy chọn; bạn không cần phải làm điều đó.'),
  ('thrill', '/θril/', 'Sự rùng rợn, ly kỳ, sự hưng phấn', 'Just taking a vacation is thrill enough, even if we are driving instead of flying. — Hãy thực hiện một kỳ nghỉ có đủ sự rộn ràng lên, cho dù ta đang lái xe thay vì đi máy bay.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Contracts', 'B2', 'Contracts', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Contracts' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('contract', '/kənˈtrakt/', 'Hợp đồng', 'Are you going to break the contract? — Bạn đang định phá vỡ hợp đồng phải không?'),
  ('assurance', '/ə''ʃuərəns/', 'Sự cam đoan, bảo đảm', 'The sales associate gave his assurance that the missing keyboard would be replaced the next day. — Đối tác bán hàng cam đoan rằng ngày mai bàn phím lỗi sẽ được thay.'),
  ('provision', '/prəˈvɪʒn/', 'Dự phòng, điều khoản', 'The father made provision for his children through his will. — Người cha đã truyền lại di chúc cho những đứa con của mình.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Cooking As A Career', 'B2', 'Cooking As A Career', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Cooking As A Career' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('incorporate', '/in''kɔ:pərit/', 'Kết hợp chặt chẽ; hợp thành tổ chức/đoàn thể', 'Here are the fresh greens for you to incorporate into a salad. — Đây là rau tươi cho anh để kết hợp thành một món salad (rau trộn).'),
  ('outlet', '/''autlet/', 'Chỗ thoát ra, lối ra', 'Many people find cooking to be a hands-on outlet for their creativity. — Nhiều người xem nấu ăn là một phương tiện thực hành để thỏa mãn óc sáng tạo của mình.'),
  ('theme', '/θi:m/', 'Đề tài, chủ đề', 'North American literature is the main theme of this year''s festival. — Văn học Bắc Mỹ là chủ đề chính của lễ hội năm nay.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Electronics', 'B2', 'Electronics', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Electronics' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('disk', '/disk/', 'Đĩa (vi tính, thể thao, đĩa hát...)', 'Rewritable compact disks are more expensive than read-only CDs. — Đĩa quang có khả năng ghi thì đắt hơn nhiều đĩa CD chỉ đọc.'),
  ('facilitate', '/fə''siliteit/', 'Làm cho dễ dàng, làm cho thuận tiện', 'The computer program facilitated the scheduling of appointments. — Chương trình máy tính làm cho việc lập lịch các buổi hẹn được thuận tiện.'),
  ('popularity', '/,pɔpju''læriti/', '‹tính/sự› đại chúng, phổ biến, nổi tiếng', 'This brand of computers was at the height of its popularity. — Thương hiệu máy tính này từng nổi tiếng rất nhiều.'),
  ('revolution', '/,revə''lu:ʃn/', 'Cuộc cách mạng', 'We see a revolution in the computer field almost every day. — Chúng ta thấy một cuộc cách mạng trong lãnh vực máy tính hầu như mỗi ngày.'),
  ('technically', '/ˈteknɪkli/', 'Nói đến/nói về mặt kỹ thuật; một cách chuyên môn/nghiêm túc', 'Technically speaking, the virus infected only script files. — Nói về mặt kỹ thuật thì virus chỉ tác động lên các tập tin script (tập tin kịch bản thi hành).')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Events', 'B2', 'Events', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Events' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('dimension', '/di''menʃn/', 'Kích thước, khổ', 'What are the dimensions of the ballroom? — Kích thước của phòng nhảy ra sao?'),
  ('ideally', '/ai''diəli/', 'Một cách lý tưởng', 'The location for the concert would ideally have plenty of parking. — Chỗ địa điểm cho buổi hòa nhạc lý tưởng nên có nhiều chỗ đậu xe.'),
  ('proximity', '/prɔk´simiti/', 'Sắp xỉ, sự gần gũi', 'The fans were worried by the proximity of the storm clouds. — Những người hâm mộ lo lắng bởi đám mây báo bão đến gần.'),
  ('regulate', '/ˈregjʊleɪt/', 'Điều chỉnh', 'The activities of credit companies are regulated by law. — Các hoạt động của các công ty tín dụng được điều chỉnh bởi pháp luật.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Financial Statements', 'B2', 'Financial Statements', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Financial Statements' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('overall', '/''ouvərɔ:l/', 'Toàn bộ, toàn thể, tất cả; nói chung', 'The person with overall responsibility for the project. — Người chịu trách nhiệm toàn bộ cho dự án.'),
  ('perspective', '/pə''spektiv/', 'Góc nhìn, khía cạnh', 'Parents and children usually see things from different perspectives. — Cha mẹ và con cái thường quan sát sự vật, sự việc từ góc nhìn khác nhau.'),
  ('project', '/ˈprɒdʒekt/', 'Kế hoạch, đồ án, dự án', 'The director projects that the company will need to hire ten new employees his year. — Người giám đốc lập kế hoạch là công ty sẽ cần phải thuê 10 nhân viên mới trong năm nay.'),
  ('translation', '/træns''leiʃn/', 'Bản dịch, bài dịch', 'The translation of the statement from Japanese into English was very helpful. — Bản dịch báo cáo từ tiếng Nhật sang tiếng Anh là rất có ích.'),
  ('yield', '/jiːld/', 'Sinh lợi', 'The company''s investment yielded high returns. — Việc đầu tư của công ty đã mang lại tiền lãi cao hơn.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Health', 'B2', 'Health', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Health' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('emphasize', '/ˈɛmfəˌsaɪz/', 'Nhấn mạnh, làm nổi bật', 'The nurse emphasized the importance of eating a balanced diet. — Người y tá nhấn mạnh tầm quan trọng của việc ăn uống theo chế độ cân bằng.'),
  ('incur', '/in''kə:/', 'Gánh chịu,bị', 'I incurred substantial expenses that my health plan does not cover. — Tôi phải gánh những chi phí phát sinh mà dự án chăm sóc sức khỏe của tôi không bao gồm.'),
  ('personnel', '/,pə:sə''nel/', 'Nhân viên', 'The employee went to see the director of personnel about taking an extended leave of absence. — Người nhân viên đi gặp giám đốc nhân sự về việc xin gia hạn thời gian nghỉ phép.'),
  ('portion', '/''pɔ:ʃn/', 'Chia phần, số phận', 'A portion of my benefits is my health care coverage. — Một phần phúc lợi của tôi là bảo hiểm chăm sóc sức khỏe.'),
  ('regardless', '/ri''gɑ:dlis/', 'Không quan tâm, bất chấp', 'Regardless of the cost, we all need health insurance. — Bất chấp phí tổn, tất cả chúng tôi đều cần bảo hiểm y tế.'),
  ('salary', '/ˈsæləri/', 'Lương hàng tháng', 'The technician was pleased to have a raise in salary after only six months on the job. — Người kỹ thuật viên đã hài lòng khi có sự tăng lương chỉ sau 6 tháng làm việc.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Inventory', 'B2', 'Inventory', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Inventory' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('adjustment', '/ə''dʤʌstmənt/', 'Điều chỉnh, chỉnh lý', 'I''ve made a few adjustments to the design. — Tôi đã thực hiện một vài điều chỉnh để thiết kế.'),
  ('crucial', '/''kru:ʃjəl/', 'Cốt yếu, chủ yếu, có tính quyết định', 'Inventory is a crucial process and must be taken seriously by all staff. — Kiểm kê là một quá trình cốt yếu và phải được thực hiện nghiêm túc bởi mọi nhân viên.'),
  ('subtract', '/səb''trækt/', 'Trừ đi, khấu trừ; loại ra, lấy ra khỏi', '6 subtracted from 9 is 3. — 9 trừ 6 được 3.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Investment', 'B2', 'Investment', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Investment' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('investment', '/ɪnˈvest mənt/', 'Sự đầu tư', 'Stocks are regarded as good long-term investments. — Cổ phiếu được coi là khoản đầu tư dài hạn tốt.'),
  ('aggressively', '/əˈɡresɪv/', 'Hung hăng, hùng hổ', 'His ideas were not well received because he spoke so aggressively. — Ý kiến của anh ta không được đón nhận nhiều vì anh ta nói quá hùng hổ.'),
  ('long-term', '/''lɔɳtə:m/', 'Dài hạn, dài ngày, lâu dài', 'The CEO''s long-term goal was to increase the return on investment. — Mục tiêu dài hạn của giám đốc điều hành (CEO) là gia tăng tiền lãi thu về từ việc đầu tư.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Invoice', 'B2', 'Invoice', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Invoice' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('compile', '/kəmˈpaɪl/', 'Soạn, biên soạn, soạn thảo', 'The clerk is responsible for compiling the orders at the end of the day. — Người nhân viên chịu trách nhiệm soạn các đơn đặt hàng vào cuối ngày.'),
  ('estimate', '/ˈestɪmət/', 'Ước lượng', 'We estimated our losses this year at about five thousand dollars. — Chúng tôi ước tính thua lỗ trong năm nay của chúng tôi là vào khoảng 5 ngàn đô-la.'),
  ('impose', '/im''pouz/', 'Bắt chịu, bắt gánh vác', 'The company will impose a surcharge for any items returned. — Công ty phải chịu một khoản phí tổn thêm với bất kỳ sản phẩm nào bị trả lại.'),
  ('promptly', '/ˈprɒmptli/', 'Mau lẹ, nhanh chóng, ngay lập tức, tức thời', 'We always reply promptly to customers'' letters. — Chúng tôi luôn hồi âm nhanh chóng các lá thư của khách hàng.'),
  ('terms', '/tɜːmz/', 'Điều kiện, điều khoản', 'The terms of payment were clearly listed at the bottom of the invoice. — Các điều kiện thanh toán đã được liệt kê rõ ràng ở bên dưới hóa đơn.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Job Ads & Recruitment', 'B2', 'Job Ads & Recruitment', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Job Ads & Recruitment' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('candidate', '/''kændidit/', 'Ứng cử viên, thí sinh, người dự tuyển', 'All of the candidates were ready for the competition. — Tất cả các ứng cử viên đã sẵn sàng cho cuộc thi.'),
  ('profile', '/ˈprəʊfaɪl/', 'Tiểu sử sơ lược, bản tóm lược các đặc tính', 'The recruiter told him that, unfortunately, he did not fit the job profile. — Người tuyển dụng nói rằng, thật không may, anh ta không hợp với bản tóm lược công việc.'),
  ('qualification', '/,kwɔlifi''keiʃn/', 'Năng lực, trình độ (để làm cái gì)', 'It is easy for him to find a good job with such good qualifications. — Rất dễ dàng cho anh ta để tìm một công việc tốt với trình độ tốt như vậy.'),
  ('recruit', '/ri''kru:t/', 'Lính mới, nhân viên mới, thành viên mới', 'The new recruits spent the entire day in training. — Những nhân viên mới đã dành ra cả ngày để rèn luyện.'),
  ('submit', '/səb''mit/', 'Trình, đệ trình; biện hộ', 'Please submit your résumé to the human resources department. — Hãy nộp sơ yếu lý lịch của anh cho bộ phận nhân sự (bộ phận nguồn nhân lực).')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Movies', 'B2', 'Movies', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Movies' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('attainment', '/ə''teinmənt/', 'Sự đạt được, thành tựu', 'The attainment of his ambitions was still a dream. — Việc đạt được những tham vọng của ông vẫn còn là một giấc mơ.'),
  ('separately', '/''seprətli/', 'Một cách riêng biệt', 'The theater was very crowded so we had to sit separately. — Rạp hát rất đông nên chúng tôi phải ngồi riêng rẽ.'),
  ('successive', '/sək''sesiv/', 'Kế tiếp, liên tiếp', 'This was their fourth successive win. — Đây là chiến thắng thứ tư liên tiếp của họ.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Music', 'B2', 'Music', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Music' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('broaden', '/ˈbrɔːdən/', 'Mở rộng', 'You will appreciate music more if you broaden your tastes and listen to several types of music. — Bạn sẽ biết thưởng thức âm nhạc hơn nếu bạn mở rộng thị hiếu của mình và lắng nghe vài loại âm nhạc.'),
  ('instinct', '/in''stiɳkt/', 'Bản năng, năng khiếu', 'The child''s ability to play the cello was so natural, it seemed an instinct. — Khả năng chơi đàn cello của cậu bé này quả là trời cho, nó dường như là 1 bản năng.'),
  ('relaxation', '/,ri:læk''seiʃn/', 'Thư giãn, giải trí', 'These powerful relaxation techniques will help you relieve stress. — Những phương pháp thư giãn tuyệt vời này sẽ giúp bạn bớt căng thẳng.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Office Procedures', 'B2', 'Office Procedures', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Office Procedures' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('casually', '/ˈkæʒuəli/', 'Bình thường, không trịnh trọng', 'On Fridays, most employees dress casually. — Vào các thứ Sáu, phần lớn nhân viên ăn mặc tùy ý (không mặc đồng phục).'),
  ('reinforce', '/,ri:in''fɔ:s/', 'Tăng cường, củng cố', 'Employees reinforced their learning with practice in the workplace. — Các nhân viên củng cố kiến thức của mình bằng việc thực hành ở nơi làm việc.'),
  ('verbally', '/''və:bəli/', 'Bằng miệng, bằng lời nói', 'The guarantee was made only verbally. — Sự bảo đảm được cam kết chỉ bằng lời.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Office Technology', 'B2', 'Office Technology', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Office Technology' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('affordable', '/əˈfɔːdəbəl/', 'Có đủ điều kiện tiền bạc', 'The company''s first priority was to find an affordable phone system. — Ưu tiên trước hết của công ty là tìm một hệ thống điện thoại có đủ khả năng (hoạt động).'),
  ('initiative', '/i''niʃiətiv/', 'Bước khởi đầu, sự khởi xướng', 'Take the initiative and engage your classmates in friendly conversation. — Hãy khởi xướng và thu hút các bạn cùng lớp tham gia vào một cuộc nói chuyện thân thiện.'),
  ('stock', '/stɒk/', 'Trữ hàng', 'The employees stocked the shelves on a weekly basis. — Các nhân viên trữ hàng lên kệ căn cứ theo mỗi tuần.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Pharmacy', 'B2', 'Pharmacy', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Pharmacy' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('consult', '/kən''sʌlt/', 'Tham khảo, hỏi ý kiến, quan tâm', 'If the pain continues, consult your doctor. — Nếu cơn đau vẫn tiếp tục, thì bạn tham khảo ý kiến bác sĩ của bạn.'),
  ('detect', '/di''tekt/', 'Tìm ra, khám phá ra, nhận thấy', 'The tests are designed to detect the disease early. — Các xét nghiệm này được thiết kế để phát hiện bệnh sớm.'),
  ('factor', '/''fæktə/', 'Nhân tố, yếu tố', 'The result will depend on a number of different factors. — Kết quả sẽ phụ thuộc vào một số lượng những nhân tố khác nhau.'),
  ('potential', '/pəˈtenʃl/', 'Tiềm năng, tiềm tàng', 'They will select potential matches and help the two people meet face to face. — Họ sẽ chọn những người phù hợp có tiềm năng và giúp hai người gặp mặt trực tiếp.'),
  ('volunteer', '/ˌvɒlənˈtɪə(r)/', 'Người tình nguyện, tình nguyện viên', 'I''ve worked as a volunteer at a special school twice since I finished Grade 10. — Tôi đã làm tình nguyện viên ở một trường học đặc biệt hai lần kể từ khi tôi học xong lớp 10.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Salaries & Benefits', 'B2', 'Salaries & Benefits', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Salaries & Benefits' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('compensate', '/''kɔmpenseit/', 'Bù, đền bù, bồi thường', 'If you are injured in a traffic accident, you can be compensated for your losses. — Nếu bạn bị thương trong một tai nạn giao thông, bạn có thể được bồi thường mọi thiệt hại.'),
  ('delicately', '/ˈdelɪkət/', '‹một cách› tinh vi, tế nhị, lịch thiệp', 'The manager delicately asked about the health of his client. — Người trưởng phòng tế nhị hỏi thăm sức khỏe khách hàng của anh ta.'),
  ('eligible', '/ˈɛlɪdʒɪb(ə)l/', 'Thích hợp, đủ tư cách, đủ tiêu chuẩn; có thể chọn được', 'Who is eligible to become president? — Ai sẽ đủ tiêu chuẩn để trở thành tổng thống?'),
  ('flexibly', '/ˈfleksəbl/', '‹một cách› mềm dẻo, linh hoạt, linh động', 'My manager thinks flexibly, enabling herself to solve many sticky problems. — Trưởng phòng của tôi suy nghĩ linh hoạt, cho phép bà tự giải quyết nhiều vấn đề khó chịu.'),
  ('wage', '/weidʤ/', 'Tiền công, tiền lương (thường trả theo giờ)', 'Hourly wages have increase by 20 percent over the last two years. — Tiền công theo giờ đã tăng 20% qua 2 năm vừa rồi.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Trains', 'B2', 'Trains', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Trains' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('comprehensive', '/,kɔmpri''hensiv/', 'Bao hàm, toàn diện', 'Our travel agent gave us a comprehensive travel package, including rail passes. — Người đại lý du lịch của chúng tôi trao cho một gói du lịch toàn diện, kể cả đi tàu lửa.'),
  ('duration', '/djuə''reiʃn/', 'Khoảng thời gian', 'Mother lent me her spare jacket for the duration of the trip. — Mẹ đã cho tôi mượn chiếc áo khoác để dành của bà cho suốt thời gian chuyến đi (của tôi).'),
  ('entitle', '/ɪnˈtaɪt(ə)l/', 'Cho phép làm cái gì', 'During the holiday rush, a train ticket entitled the passenger to a ride, but not necessarily a seat. — Trong suốt mùa cao điểm nghỉ lễ, vé xe lửa cho phép hành khách lên tàu tàu, nhưng không nhất thiết có một chỗ ngồi.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC B2 · Từ vựng mở rộng', 'B2', 'Tổng hợp TOEIC', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC B2 · Từ vựng mở rộng' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('circumstance', '/''sə:kəmstəns/', 'Trường hợp, hoàn cảnh, tình huống', 'Under the current economic circumstances, they will not be able to purchase the property. — Trong tình cảnh kinh tế hiện tại, họ không có khả năng mua sắm tài sản.'),
  ('lease', '/li:s/', 'Khế ước, hợp đồng cho thuê', 'They decided to lease the property rather than buy it. — Họ đã quyết định đi thuê tài sản thay vì mua nó.'),
  ('enhance', '/in''hɑ:ns/', 'Nâng cao, tăng cường', 'This is an opportunity to enhance the reputation of the company. — Đây là cơ hội để nâng cao danh tiếng của công ty.'),
  ('inspect', '/in''spekt/', 'Thanh tra, kiểm tra, xem xét kỹ', 'Children''s car seats are thoroughly inspected and tested for safety before being put on the market. — Chổ ngồi trên xe ô-tô của trẻ em được kiểm tra và kiểm nghiệm kỹ lưỡng trước khi có mặt trên thị trường.'),
  ('mentor', '/''mentɔ:/', 'Thầy hướng dẫn', 'She is a friend and mentor to many children. — Cô ấy là một người bạn và người hướng dẫn của nhiều đứa trẻ.'),
  ('update', '/''ʌpdeit/', 'Cập nhật', 'The personnel officer updated the employees on the latest personnel changes. — Thư ký văn phòng cập nhật cho nhân viên biết những thay đổi nhân sự mới nhất.'),
  ('enterprise', '/''entəpraiz/', 'Hãng, công ty, xí nghiệp', 'The new enterprise quickly established an account with the office supply store. — Công ty mới thiết lập một cách nhanh chóng bản thanh toán với cửa hàng đồ dùng văn phòng (bàn ghế, văn phòng phẩm, máy fax...).'),
  ('essentially', '/ɪˈsenʃəli/', 'Về cơ bản', 'He was, essentially, a teacher, not a manager. — Về cơ bản thì anh ấy như là 1 giáo viên chứ không phải người quản lý.'),
  ('marketing', '/ˈmɑːkɪtɪŋ/', 'Ngành tiếp thị', 'She works in sales and marketing. — Cô ấy bán hàng và tiếp thị.'),
  ('persuasion', '/pə''sweiʤn/', 'Sự thuyết phục, làm cho tin (chú ý: persuade > convince)', 'The seminar teaches techniques of persuasion to increase sales. — Hội thảo giảng dạy những kỹ thuật thuyết phục để gia tăng doanh số.'),
  ('penalty', '/''penlti/', 'Khoản tiền phạt', 'The penalty for travelling without a ticket is $200. — Hình phạt cho việc đi du lịch mà không có vé là 200 đô.'),
  ('criticism', '/''kritisizm/', 'Sự phê bình, chỉ trích', 'The revered artist''s criticism of the piece was particularly insightful. — Lời phê bình về tác phẩm của một họa sĩ được kính trọng là đặc biệt sâu sắc.'),
  ('specialize', '/ˈspɛʃəˌlaɪz/', 'Chuyên môn hóa, chuyên về', 'He specialized in criminal law. — Anh ấy chuyên về pháp luật hình sự.'),
  ('patron', '/''peitrən/', 'Khách hàng quen, người bảo trợ', 'This restaurant has many loyal patrons. — Nhà hàng này có nhiều người khách hàng quen rất trung thành.'),
  ('expert', '/''ekspə:t/', 'Chuyên gia', 'Do you have any questions for our computer expert today? — Các bạn có câu hỏi gì cho chuyên gia máy tính hôm nay không?'),
  ('weakly', '/''wi:kli/', 'Một cách yếu ớt, yếu, ốm yếu', 'Her hands trembled and she spoke weakly at the interview. — Tay cô ta run và cô ta nói giọng yếu ớt tại buổi phỏng vấn.'),
  ('lobby', '/''lɔbi/', 'Hành lang, sảnh chờ', 'The reception area was moved from the lobby of the building to the third floor. — Khu vực tiếp tân đã được chuyển từ hành lang của tòa nhà lên tầng ba.'),
  ('compatible', '/kəm''pætəbl/', 'Tương thích, hợp nhau', 'Because my girlfriend and I listen to the same music artists, we have compatible tastes in music. — Vì tôi và bạn gái tôi cùng nghe nhạc của những nghệ sĩ giống nhau, nên chúng tôi hợp nhau về thị hiếu âm nhạc.'),
  ('duplicate', '/''dju:plikit/', 'Sao lại, nhân đôi', 'I think the new word processing program will duplicate the success of the one introduced last year. — Tôi nghĩ rằng chương trình xử lý văn bản mới sẽ thành công gấp đôi so với chương trình được giới thiệu hồi năm ngoái.'),
  ('conference', '/ˈkɒnf(ə)r(ə)n/', 'Hội nghị', 'That room is used for exhibitions, conferences and social events. — Căn phòng đó được dùng cho triển lãm, hội nghị và các sự kiện xã hội.'),
  ('accommodate', '/ə''kɔmədeit/', 'Làm cho phù hợp', 'The meeting room was large enough to accommodate the various needs of the groups using it. — Phòng họp đủ lớn để phù hợp với nhiều nhu cầu khác nhau của các nhóm sử dụng nó.'),
  ('characteristic', '/,kæriktə''ristik/', 'Đặc trưng, đặc điểm, đặc thù, cá biệt', 'One characteristic of the store is that it is slow in mailing refund checks. — Một đặc điểm của cửa hàng là nó chậm chạp trong việc gửi hóa đơn hoàn trả.'),
  ('imply', '/im''plai/', 'Ngụ ý, hàm ý, ẩn ý, ý nói', 'The guarantees on the Walkman imply that all damages were covered under warranty for one year. — Giấy bảo đảm theo máy nghe nhạc Walkman đã ngụ ý rằng mọi hư hỏng đều được bao gồm trong thời hạn bảo hành là 1 năm.'),
  ('decade', '/ˈdekeɪd/', 'Thập kỷ, thời kỳ mười năm', 'She has been very famous for a few decades. — Cô ấy đã rất nổi tiếng trong một vài thập kỷ.'),
  ('supervisor', '/''sju:pəvaizə/', 'Người giám sát', 'I have a meeting with my supervisor about my research topic. — Tôi có một cuộc họp với người giám sát của tôi về chủ đề nghiên cứu.'),
  ('distraction', '/dis''trækʃn/', '‹sự› sao nhãng, lãng trí, rối trí; sự giải trí, trò tiêu khiển', 'To provide a distraction from the noise, Luisa''s dentist offered her a pair of earphones. — Để tránh khỏi tiếng ồn, nha sĩ của Luisa đã đưa ra cho cô một cặp tai nghe.'),
  ('lengthy', '/''leɳθi/', 'Lâu, dài, dài dòng', 'After lengthy discussions, the chairperson was reelected for another term. — Sau những cuộc tranh luận dài, vị chủ tịch đã được bầu lại một nhiệm kỳ nữa.'),
  ('priority', '/praɪˈɒrəti/', 'Quyền ưu tiên', 'My top priority now is to win a place at the university. — Điều ưu tiên lớn nhất của tôi bây giờ là đỗ đại học.'),
  ('media', '/ˈmiːdɪə/', 'Truyền thông', 'He became a media star for his part in the protests. — Ông ấy đã trở thành một ngôi sao truyền thông bởi sự tham gia của ông trong các cuộc biểu tình.'),
  ('investigate', '/in''vestigeit/', 'Điều tra, nghiên cứu', 'Reporters need to thoroughly investigate the facts before publishing their stories. — Các phóng viên cần phải điều tra kỹ lưỡng về sự kiện trước khi công bố bài báo về chúng.'),
  ('identify', '/aɪˈdentɪfaɪ/', 'Nhận diện, nhận biết, xác định', 'The tiny bracelets identified each baby in the nursery. — Những cái vòng tay bé xíu nhận diện từng em bé ở trong phòng dành riêng cho trẻ nhỏ.'),
  ('procedure', '/prəˈsidʒər/', 'Thủ tục, các bước tiến hành', 'Call the hospital to schedule this procedure for tomorrow. — Hãy gọi cho bệnh viện để sắp lịch cho thủ tục này vào ngày mai.'),
  ('assemble', '/ə''sembl/', 'Thu thập, tập hợp, lắp ráp', 'All the students were asked to assemble in the main hall. — Tất cả các sinh viên được yêu cầu tập hợp ở hội trường chính.'),
  ('elegance', '/''eligəns/', 'Tính thanh lịch, tính tao nhã', 'The elegance of the restaurant made it a pleasant place to eat. — Sự thanh lịch của nhà hàng khiến nó là một nơi thú vị để ăn uống.'),
  ('multiple', '/''mʌltipl/', 'Nhiều, bội số', 'a house in multiple ownership/occupancy (= owned/occupied by several different people or families) — căn nhà thuộc nhiều người sở hữu'),
  ('excursion', '/iks''kə:ʃn/', 'Cuộc đi tham quan, cuộc đi chơi tập thể', 'There are regular weekend excursions throughout the summer. — Có chuyến du ngoạn cuối tuần thường xuyên trong suốt mùa hè.'),
  ('sufficiently', '/səˈfɪʃnt/', 'Đủ, có đủ', 'Two stars are sufficiently close together. — Hai ngôi sao đủ gần nhau.'),
  ('assess', '/ə''ses/', 'Đánh giá, ước lượng', 'The insurance rate Mr. Victor was assessed went up this year after he admitted that he had started smoking again. — Mức phí bảo hiểm mà ông Victor được định giá tăng lên sau khi ông thú nhận đã bắt đầu hút thuốc trở lại.'),
  ('recommendation', '/,rekəmen''deiʃn/', 'Lời dặn dò, đề nghị', 'It is important to follow the doctor''s recommendations if you want to improve your health. — Thật quan trọng để làm theo những dặn dò của bác sĩ nếu bạn muốn cải thiện sức khỏe.'),
  ('prohibit', '/prə(ʊ)ˈhɪbɪt/', 'Cấm, ngăn cấm', 'Smoking is prohibited here. — Hút thuốc bị cấm ở đây.'),
  ('valid', '/''vælid/', 'Có giá trị, có hiệu lực', 'I need to make certain that my passport is valid if we plan to go overseas this December. — Tôi cần biết chắc rằng hộ chiếu của tôi có giá trị nếu chúng tôi dự tính xuất ngoại tháng 12 này.'),
  ('merchandise', '/''mə:tʃəndaiz/', 'Hàng hóa', 'I am very impressed with the selection of merchandise at this store. — Tôi rất có ấn tượng với sự tuyển chọn hàng hóa tại cửa hàng này.'),
  ('strictly', '/ˈstrɪktli/', '‹một cách› nghiêm ngặt, nghiêm khắc', 'Our store strictly enforces its return policy. — Cửa hàng chúng tôi thực thi nghiêm ngặt chính sách hoàn trả hàng của mình.'),
  ('housekeeper', '/''haus,ki:pə/', 'Quản gia; người coi nhà, người giữ nhà', 'Eloise''s first job at the hotel was as a housekeeper and now she is the manager. — Công việc đầu tiên của Eloise ở khách sạn là người trực buồng và bây giờ cô đã là người quản lý.'),
  ('quote', '/kwout/', 'Trích dẫn', 'Can I quote you on that? — Mình có thể trích ý kiến của bạn về vấn đề đó được không?'),
  ('mortgage', '/ˈmɔːɡɪdʒ/', 'Cấm cố, thế chấp', 'Hiram mortgaged his home to get extra money to invest in his business. — Hiram thế chấp nhà mình để nhận một khoản tiền phụ thêm để đầu tư cho công việc.'),
  ('mix', '/miks/', '(n.) hỗn hợp; (v.) hợp vào, trộn lẫn', 'The mix of bright colors on the plate was very pleasing. — Sự pha trộn các màu sáng ở trên đĩa thì rất thú vị.'),
  ('evaluate', '/i''væljueit/', 'Đánh giá, định giá; ước lượng', 'It''s important to evaluate your competition when making a business plan. — Đánh giá sức cạnh tranh của bạn là việc quan trọng khi lập một kế hoạch kinh doanh.'),
  ('dedication', '/,dedi''keiʃn/', '‹sự› cống hiến, hiến dâng, tận tâm, tận tụy', 'The director''s dedication to a high-quality product has motivated many of his employees. — Sự cống hiến của giám đốc cho một sản phẩm chất lượng cao đã thúc đẩy nhiều nhân viên.'),
  ('recognition', '/,rekəg''niʃn/', 'Sự ghi nhận, sự công nhận', 'She received recognition for her work. — Cô ấy đã có được sự ghi nhận cho những việc cô ấy đã làm.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 1 · Mô tả tranh (B2)', 'B2', 'TOEIC Part 1 · Mô tả tranh', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC Part 1 · Mô tả tranh (B2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Counter', '/ˈkaʊntə/', 'Quầy hàng, quầy thu tiền', 'The sale assistant serves behind the — counter — Nhân viên bán hàng phục vụ khách sau — quầy hàng'),
  ('Cyclist', '/ˈsʌɪklɪst/', 'Người đi xe đạp', 'The cyclist is riding around Hoan Kiem — Lake — Người đi xe đạp đang đạp xe vòng quanh — Hồ Hoàn Kiếm'),
  ('Hang', '/haŋ/', 'Treo', 'We could just hang the pictures on the — walls — Chúng ta chỉ có thể treo những bức tranh — lên tường'),
  ('Pave', '/peɪv/', 'Lát (đường,..)', 'The yard was paved with flagstones — Cái sân được lát gạch lát đường'),
  ('Alongside', '/ə´lɔη¸said/', 'Sát cạnh, kế bên', 'The cars stopped alongside the street — Các xe ô tô đỗ dọc theo lề đường'),
  ('Brochure', '/´brɔʃuə/', 'Cuốn sách nhỏ (để giới thiệu về sản phẩm, dịch vụ)', 'Our company have currently launched a — new product and here is the brochure for — more information. — Công ty chúng tôi gần đây đã cho ra mắt — một sản phẩm mới và đây là tập giới thiệu — về nó'),
  ('Ceiling', '/ˈsilɪŋ/', 'Trần nhà', 'The ceiling of the kindergarten have been — painted with many adorable pictures — Trần nhà của nhà trẻ đã được sơn lại với — rất nhiều tranh dễ thương'),
  ('Install', '/in''stɔ:l/', 'Cài đặt, lắp đặt', 'We''re planning to install a new shower — Chúng tôi đang lên kết hoạch để lắp đặt — một cái vòi hoa sen mới'),
  ('Sweep', '/swiːp/', 'Quét', 'I''ve swept the floor — Tôi đã quét sàn nhà rồi'),
  ('Artwork', '/´a:t¸wə:k/', 'Tranh ảnh nghệ thuật', 'A local painter was selling her artwork on — the street — Một họa sĩ nghiệp dư đã bày bán tranh của — cô ấy trên đường'),
  ('Handout', '/´hændaut/', 'Ấn phẩm, tài liệu', 'Print a handout of the 5 or 6 pictures and — give each person a copy — In một tập tài liệu gồm 5 hoặc 6 tấm hình và — đưa mỗi người một bản sao chép'),
  ('Rack', '/ræk/', 'Giá để đồ', 'Plenty of magazines are displayed on the — racks in the bookstores — Rất nhiều tạp chí được bày bán trên kệ các — ở nhà sách'),
  ('Tray', '/trei/', 'Khay, mâm', 'Please put your carry-on bags on the tray to — check through the X-ray machine at — security — Hãy để các túi xách tay của bạn vào khay — để kiểm tra qua máy X-ray tại cửa an ninh'),
  ('Lap', '/læp/', 'Lòng', 'The baby sat on his mother''s lap — Đứa bé ngồi trong lòng mẹ')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 2 · Hỏi & Đáp (B2)', 'B2', 'TOEIC Part 2 · Hỏi & Đáp', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC Part 2 · Hỏi & Đáp (B2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Crew', '/kru:/', 'Nhóm, đội', 'A member of the train crew put out a call for — medical assistance — Một thành viên của đoàn tàu đã gọi hỗ trợ y — tế'),
  ('Edit', '/''edit/', 'Chỉnh sửa', 'Feel free to use and edit the stuff I write, — please — Hãy tự nhiên sử dụng và chỉnh sửa những — gì tôi đã viết'),
  ('Salty', '/´sɔ:lti/', 'Mặn', 'This dish is too salty — Món này mặn quá'),
  ('Convention', '/kən''ven∫n/', 'Cuộc họp Quy ước', 'International conventions and the rule of — law must be observed — Công ước quốc tế và các quy định của luật — phải được tuân theo'),
  ('Draft', '/dra:ft/', 'Bản nháp', 'Maybe later today I''ll post my edited version — of the draft — Có lẽ sau hôm nay tôi sẽ đăng bản chỉnh — sửa của bản nháp'),
  ('Funding', '/´fʌndiη/', 'Sự cấp kinh phí', 'He called on the international community to — help provide resources and funding. — Anh ấy kêu gọi cộng đồng quốc tế giúp đỡ — để cung cấp tài nguyên và kinh phí'),
  ('Transfer', '/''trænsfə:/', 'dời, chuyển', 'I went to sleep on the couch before — transferring to my bedroom later in the night — Tôi đã ngủ trên ghế trước khi chuyển sang — giường vào lúc tối muộn hôm qua'),
  ('Cable', '/''keibl/', 'Dây cáp', 'How can you shorten this cable? — Bạn đã cắt ngắn dây cáp này chưa'),
  ('Employee', '/ɔm''plɔiei/', 'Người làm', 'The firm supports employees who show — ambition — Công ty hỗ trợ các nhân viên có hoài bão'),
  ('Far', '/fɑ:/', 'Xa', 'The hospital is far from here — Bệnh viện cách xa chỗ này lắm'),
  ('Reminder', '/ri''maində/', 'Nhắc nhở', 'I send her a reminder of our appointment — tomorrow — Tôi gửi cô ấy một thư nhắc nhở về cuộc — hẹn ngày mai'),
  ('Colleague', '/kɔ''li:g/', 'Đồng nghiệp', 'Han seems not to cooperate well with the — colleagues — Han có vẻ không hợp tác tốt với đồng — nghiệp lắm'),
  ('Exhibit', '/ig''zibit/', 'Phô bày, Trưng bày', 'The documents are exhibited in a lawcourt — Các tài liệu được trình ra tòa'),
  ('Import', '/''impɔ:t/', 'Nhập khẩu', 'Supermarkets may no longer import cheap — jeans from Bulgaria — Các siêu thị có thể sẽ không nhập quần — jens giá rẻ từ Bulgaria nữa'),
  ('Outside', '/''aut''said/', 'Bên ngoài', 'Put these flowers outside — Hãy để những bông hoa này ra ngoài')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 3 · Hội thoại ngắn (B2)', 'B2', 'TOEIC Part 3 · Hội thoại ngắn', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC Part 3 · Hội thoại ngắn (B2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('merger', '/ˈmɜːrdʒər/', 'Sáp nhập', 'Following the merger, he was retired — with a generous pension. — Sau sự sáp nhập, ông ấy được nghỉ hưu — với 1 khoản lương hưu lớn'),
  ('paperwork', '/ˈpeɪpərwɜːrk/', 'Giấy tờ, công việc giấy tờ', 'I spent the afternoon doing routine — paperwork. — Tôi dành buổi chiều làm công việc giấy — tờ thường ngày'),
  ('pavement', '/ˈpeɪvmənt/', 'Lề đường', 'Don’t ride your bike on the pavement — Đừng đi xe đạp lên vỉa hè'),
  ('real estate', '/ˈriː.əl ɪ steɪt/', 'Bất động sản', 'I work in real estate — Tôi làm việc trong ngành bất động sản'),
  ('trust', '/trʌst/', 'Tin tưởng', 'My sister warned me not to trust him. — Chị tôi cảnh báo tôi không được tin anh — ta'),
  ('catering', '/ˈkeɪtərɪŋ/', 'Sự phục vụ nấu nướng', 'Who did the catering for your son''s — wedding? — Ai đảm nhận phục vụ ăn uống cho đám — cưới con trai của bạn?'),
  ('domestic', '/dəˈmestɪk/', 'Nội địa, trong nước', 'Our service is aimed at domestic users. — Dịch vụ của chúng tôi nhắm đến khách — hàng trong nước'),
  ('dramatically', '/drəˈmætɪkli/', 'Đột ngột', 'Prices have fallen dramatically — Giá giảm đột ngột'),
  ('electronically', '/ɪ lekˈtrɑːnɪkli/', 'Điện tử', 'The data is all processed electronically — these days. — Dữ liệu đều được xử lý điện tử gần đây'),
  ('leak', '/liːk/', 'Rò rỉ', 'The contents of the report were leaked — to the press. — Nội dung bản báo cáo bị rò rỉ trên báo'),
  ('nationwide', '/ neɪʃnˈwaɪd/', 'Trên toàn quốc gia', 'The company has over 500 stores — nationwide. — Công ty có hơn 500 cửa hàng toàn quốc'),
  ('preliminary', '/prɪˈlɪm.ə.ner.i/', 'Mở đầu', 'The preliminary results are very positive — Những kết quả bước đầu rất khả quan'),
  ('retailer', '/ˈriːteɪlər/', 'thương nhân bán lẻ', 'The company is a retailer of office — equipment and furniture. — Công ty là nhà bán lẻ của thiết bị và nội — thất văn phòng'),
  ('expertise', '/ ekspɜːrˈtiːz/', 'Chuyên môn', 'We have the expertise to help you run — your business. — Chúng tôi có chuyên môn để giúp bạn — vận hành việc kinh doanh'),
  ('inquiry', '/ˈɪŋ.kwɚ.i/', 'Yêu cầu', 'All enquiries should be addressed to the — customer services department. — Các yêu cầu nên được gửi về phòng — dịch vụ khách hàng'),
  ('exposure', '/ɪkˈspoʊʒər/', 'Sự phơi bày, vạch trần, phơi nhiễm', 'You should always limit your exposure to — the sun. — Bạn nên hạn chế tiếp xúc với ánh nắng — mặt trời'),
  ('pharmacist', '/ˈfɑːrməsɪst/', 'Dược sĩ', 'I am studying to be a pharmacist. — Tôi đang học để trở thành dược sĩ'),
  ('prescribe', '/prɪˈskraɪb/', 'Kê đơn thuốc', 'He may be able to prescribe you — something for that cough. — Ông ấy có thể kê đơn 1 vài thứ cho bệnh — ho đó.'),
  ('supervise', '/ˈsuːpərvaɪz/', 'Giám sát, quản lý', 'She supervises 15 employees in our — department. — Cô ấy quản lý 15 nhân viên phòng chúng — tôi'),
  ('viewer', '/ˈvjuːər/', 'Người xem', 'The programme attracted millions of — viewers. — Chương trình thu hút hàng triệu người — xem'),
  ('flexible', '/ˈfleksəbl/', 'Linh hoạt', 'My schedule is flexible - I could arrange — to meet with you any day next week. — Lịch của tôi linh hoạt- Tôi có thể sắp xếp — gặp bạn bất kỳ ngày nào tuần tới'),
  ('scent', '/sent/', 'Mùi hương', 'These flowers have no scent. — Những bông hoa này không có mùi — hương'),
  ('transition', '/trænˈsɪʃn/', 'Sự chuyển giao', 'There will be a transition period before — Jenny takes over as boss. — Sẽ có 1 thời gian chuyển giao trước khi — Jenny đảm nhận chức sếp')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 4 · Bài nói ngắn (B2)', 'B2', 'TOEIC Part 4 · Bài nói ngắn', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC Part 4 · Bài nói ngắn (B2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Aircraft', '/ˈer.kræft/', 'Bất cứ máy móc hoặc cơ cấu nào bay được trên không và coi như một phương tiện đi lại hoặc chuyên chở', 'Please remember to take all your personal — possessions with you when — you leave the aircraft. — Hãy nhớ mang theo tất cả tài sản cá nhân — của bạn khi bạn rời máy bay.'),
  ('Assert', '/-ˈsɝːt/', 'Xác nhận, khẳng định', 'John asserts that she stole money from him. — John khẳng định rằng cô ấy đã ăn trộm tiền — anh ta.'),
  ('Estimated', '/ˈestɪmeɪtɪd/', 'Ước tính, dự trù', 'The estimated cost of the building project is — well over £1 million. — Chi phí ước tính của dự án xây dựng là hơn — 1 triệu bảng.'),
  ('Loan', '/loʊn/', 'Tiền cho vay; vật cho mượn', 'We could take out a loan to buy a car. — Chúng tôi có thể vay tiền để mua một chiếc — xe.'),
  ('Manufacturer', '/ mæn.jəˈfæk.tʃɚ.ɚ/', 'Nhà sản xuất', 'Germany is a major manufacturer of motor — cars. — Đức là nhà sản xuất chính của ô tô'),
  ('Prior', '/praɪr/', 'Tới trước về thời gian, trước; ưu tiên', 'The course required no prior knowledge of — Spanish. — Khóa học không đòi hỏi phải có trước kiến — thức về tiếng Tây Ban Nha.'),
  ('Province', '/ˈprɑː.vɪns/', 'Tỉnh, vùng', 'The majority of people in the province are in — favour of this policy — Đa số người dân trong tỉnh đều ủng hộ chính — sách này.'),
  ('Shift', '/ʃɪft/', 'Ca, kíp', 'Are you on the night shift or the day shift? — Bạn làm ca đêm hay ca ngày ?'),
  ('Skilled', '/skɪld/', 'Có kinh nghiệm; được đào tạo; lành nghề', 'My mother is very skilled at dressmaking. — Mẹ tôi rất có kinh nghiệm làm nghề may vá.'),
  ('Specifically', '/spəˈsɪf.ɪ.kəl.i/', 'Đặc trưng, riêng biệt', 'These jeans are designed specifically for — women. — Những chiếc quần bò này được thiết kế riêng — cho phụ nữ.'),
  ('Actively', '/ˈæk.tɪv.li/', 'Tích cực, hăng hái', 'I''ve been actively looking for a job for six — months — Tôi đã tích cực tìm kiếm một công việc trong — sáu tháng.'),
  ('Considering', '/kənˈsɪd.ər.ɪŋ/', 'Xét về (thực tế mà); tính đến', 'Considering the weather, we got here pretty — quickly. — Xét về thời tiết, chúng tôi đến đây khá nhanh.'),
  ('Detailed', '/dɪˈteɪld/', 'Cặn kẽ, tỉ mỉ, nhiều chi tiết', 'Right now I can''t accept any appology. — Please have a detailed explaination! — Ngay bây giờ tôi không thể chấp nhận bất kỳ — lời xin lỗi nào. Xin hãy giải thích — chi tiết!'),
  ('Impressed', '/ɪmˈprest/', 'Bị ấn tượng bởi cái gì', 'I was deeply impressed with her shining — smile — Tôi bị ấn tượng sâu sắc bởi nụ cười tỏa nắng — của cô ấy'),
  ('Lower', '/ˈloʊ.ɚ/', 'Thấp hơn, ở dưới, bậc thấp', 'Her lower lip trembled as if she were about — to cry. — Môi dưới của cô ấy run rẩy như thể cô sắp — khóc.'),
  ('Though', '/ðoʊ/', 'Dù cho, mặc dù, dẫu cho', 'She hasn''t called, even though she said she — would. — Cô ấy đã không gọi, mặc dù cô ấy nói cô ấy — sẽ.'),
  ('Anticipate', '/ænˈtɪs.ə.peɪt/', 'Dự kiến, dự đoán, thấy trước', 'The holiday cost a lot more than we had — anticipated. — Chi phí cho kỳ nghỉ nhiều hơn chúng tôi đã — dự đoán.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 5 · Hoàn thành câu (B2)', 'B2', 'TOEIC Part 5 · Hoàn thành câu', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC Part 5 · Hoàn thành câu (B2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Audition', '/ɔːˈdɪʃ.ən/', 'Sự thử giọng ( sân khấu )', 'His audition went well and he''s fairly hopeful — about getting the next part — Buổi thử giọng của anh ấy đã diễn ra tốt và — anh ấy khá hy vọng về việc — vào vòng sau'),
  ('Capability', '/ keɪ.pəˈbɪl.ə.ti/', 'Khả năng; năng lực', 'These tests are beyond the capability of a — secondary student — Những bài kiểm tra này vượt quá khả năng — của học sinh cấp 2'),
  ('Competent', '/ˈkɑːm.pə.tənt/', 'Rành, thành thạo', 'She is not competent to drive a car — Cô ấy không thành thạo việc lái ô tô'),
  ('Completion', '/kəmˈpliː.ʃən/', 'Sự hoàn thành, sự làm xong', 'You''ll be paid on completion of the project. — Bạn sẽ được trả tiền khi hoàn thành dự án.'),
  ('Constant', '/ˈkɑːn.stənt/', 'Không thay đổi; bất biến', 'We had a constant stream of visitors. — Chúng tôi có một lượng du khách không đổi.'),
  ('Later', '/ˈleɪ.tɚ/', 'Sau đó', 'He''ll be back later. — Anh ấy sẽ trở lại ngay sau đó'),
  ('Partnership', '/ˈpɑːrt.nɚ.ʃɪp/', 'Đối tác, quan hệ đối tác', 'Theirs was a very productive partnership. — Họ là một đối tác làm việc rất hiệu quả'),
  ('Relevant', '/ˈrel.ə.vənt/', 'Thích đáng; có liên quan', 'Education should be relevant to the child''s — needs. — Giáo dục phải phù hợp với nhu cầu của trẻ.'),
  ('Reluctant', '/rɪˈlʌk.tənt/', 'Miễn cưỡng; bất đắc dĩ', 'Many parents feel reluctant to talk openly — with their children. — Nhiều bậc cha mẹ cảm thấy miễn cưỡng khi — nói chuyện công khai với con'),
  ('Salesperson', '/ˈseɪlz pɝː.sən/', 'Nhân viên bán hàng', 'Salesperson recommended me too much — that I can''t remember anything — Nhân viên bán hàng đã gợi ý tôi quá nhiều — đến nỗi tôi không nhớ được — bất cứ cái gì nữa'),
  ('Specify', '/ˈspes.ə.faɪ/', 'Chỉ rõ, ghi rõ, định rõ', 'He said we should meet but didn''t specify a — time. — Ông nói chúng ta nên gặp nhau nhưng — không định rõ thời gian.'),
  ('State', '/steɪt/', 'Phát biểu; nói rõ, tuyên bố', 'Both of them oppotunities to state their own — opinions — Cả hai bọn họ đều có cơ hội để phát biểu — những ý kiến của riêng mình'),
  ('Thoroughly', '/ˈθɝː.oʊ.li/', 'Hòa toàn; thấu đáo; triệt để', 'I thoroughly approve of what the government — is doing. — Tôi hoàn toàn đồng ý với những gì chính phủ — đang làm'),
  ('Urban', '/ˈɝː.bən/', '(Thuộc) thành phố, đô thị', 'The speed limit is strictly enforced on urban — roads. — Giới hạn tốc độ được thi hành một cách — nghiêm túc trên đường giao thông — đô thị.'),
  ('Variation', '/ ver.iˈeɪ.ʃən/', 'Sự biến động, thay đổi', 'Currency exchange rates are always subject — to variation. — Tỷ giá hối đoái luôn phụ thuộc vào biến — động.'),
  ('Cite', '/saɪt/', 'Trích dẫn đến, đề cập đến', 'She cited three reasons why people get into — debt. — Cô ấy đã trích dẫn ba lý do vì sao mọi người — mắc nợ.'),
  ('Decoration', '/ dek.ərˈeɪ.ʃən/', 'Đồ trang hoàng, đồ trang trí', 'It looks very Christmassy in here with the — tree and all the decorations. — Trông rất có không khí Noel nơi đây với cây — và toàn bộ đồ trang trí'),
  ('Exceed', '/ɪkˈsiːd/', 'Vượt quá', 'Drivers who exceed the speed limit can — expect to be fined heavily. — Những người lái xe vượt quá giới hạn tốc độ — có thể bị phạt tiền rất nặng'),
  ('Openly', '/ˈoʊ.pən.li/', 'Thẳng thắn', 'He answered openly and honestly without — hesitation or equivocation. — Anh ấy trả lời thẳng thắn và thành thật mà — không do dự hay xáo trộn.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 6 · Hoàn thành đoạn văn (B2)', 'B2', 'TOEIC Part 6 · Hoàn thành đoạn văn', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC Part 6 · Hoàn thành đoạn văn (B2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('Account representative', '/ə''kaunt ,repri''zentətiv/', 'Người liên hệ khách hàng', 'We are looking for an Account Representative — to manage assigned client accounts. — Chúng tôi đang tìm kiếm ứng viên cho vị trí — liên hệ khách hàng để quản lý tài khoản của — các khách hàng đã được chỉ định'),
  ('Aprrove', '/ə''pru:v/', 'Chấp nhận, tán thành', 'The Prime Minister approved the request on 9 — February 1962 — Thủ tướng đã chấp thuận lời đề nghị vào ngày — 9/2/1962'),
  ('Become familiar with', '/bi''kʌm fə''miljə wi/', 'Trở nên thân quen', 'It''s a bit difficult for me to become familiar with — the new school — Thật là khó khăn cho tôi để trở nên thân quen — với trường mới'),
  ('Croquet', '/''kroukei/', 'Môn bóng cửa', 'I enjoy playing croquet every weekend — Tôi thích chơi vóng cửa vào cuối tuần'),
  ('Dietary', '/''daiətəri/', 'Thuộc chế độ ăn kiêng', 'I gave her many dietary advices based on my — experiences — Tôi cho cô ấy nhiều lời khuyên ăn kiêng dựa — trên kinh nghiệm của bản thân'),
  ('Donation', '/dou''neiʃn/', 'Sự quyên góp', 'The fund was established in 1995, mainly — based on donations from the public — Quỹ này được thành lập vào năm 1995, chủ — yếu dựa trên sự quyên góp của cộng đồng'),
  ('Lawn bowling', '/lɔ:n ˈbəʊlɪŋ/', 'Môn bowling', 'Our club''s main activities are outdoor lawn — bowling in the summer and indoor bowling in — the winter — Hoạt động chính của câu lạc bộ là chơi — bowling ngoài trời vào mùa hè và trong nhà — vào mùa đông'),
  ('Look forward to doing', '/luk ''fɔ:wəd tə ''du:iɳ/', 'Mong chờ làm việc gì đó', 'I''m looking forward to seeing you soon — Tôi mong gặp lại bạn sớm'),
  ('Migrate', '/mai''greit/', 'Di cư', 'As autumn arrives, the birds migrate south — Khi mùa thu đến, loài chim này sẽ di cư về — phương Nam'),
  ('Strive', '/straɪv/', 'Đấu tranh', 'We must strive to secure steady growth — Chúng ta phải đấu tranh để bảo vệ sự phát — triển bền vững'),
  ('Take place', '/teik pleis/', 'Diễn ra', 'The event took place in Lotus Hotel — Sự kiện diễn ra ở Khách sạn Lotus'),
  ('Thrilled', '/θril/', 'Vui sướng', 'I can honestly say that I felt a little thrill of — excitement — Thành thật mà nói thì tôi đã cảm thấy một — chút vui sướng xen lẫn phấn khích'),
  ('Analyze', '/''ænəlaiz/', 'Phân tích', 'To analyse a sentence grammatically — Phân tích ngữ pháp một câu văn'),
  ('Award-winning', '/ə''wɔ:d ''wini /', 'Giành giải thưởng', 'The award-winning author received many — bunchs of flower — Nhà văn giành giải thưởng nhận được rất — nhiều bó hoa chúc mừng'),
  ('Conversely', '/ˈkɒnvəːsli/', 'Ngược lại', 'You can move this device from left to right or, — conversely, from right to left — Bạn có thể dời thiết bị này từ trái sang phải — hoặc ngược lại, từ phải sang trái'),
  ('Craving', '/''kreiviɳ/', 'Sự thèm muốn, khao khát', 'As your mind releases its desires and — cravings, it releases the hold that it has on — you — Khi tâm trí của bạn giải tỏa những mong — muốn và khát khao của bạn, nó sẽ giải phóng — sự kìm hãm của nó lên bản thân bạn'),
  ('Efficiently', '/ɪˈfɪʃ(ə)ntli/', 'Có hiệu quả', 'How to re-educate the delinquents efficiently? — Làm thế nào cải tạo những kẻ phạm pháp cho — có hiệu quả?'),
  ('In place', '/in pleis/', 'Đúng vị trí, thích hợp', 'Put a person in his (or her) place! — Hãy đặt một người đúng chỗ của họ'),
  ('Inconvenience', '/,inkən''vi:njəns/', 'Sự bất tiện', 'It is going to cause hardship and — inconvenience to many people — Điều này sẽ gây khó khăn và bất tiện cho — nhiều người'),
  ('Infrared sensor', '/ɪnfrəˈrɛd ˈsɛnsə/', 'Cảm biến hồng ngoại', 'Infrared sensors can detect when you bring — your hand up to the screencc — Cảm biến hồng ngoại có thể phát hiện khi bạn — đưa tay lên màn hình'),
  ('Interruption', '/,intə''rʌpʃn/', 'Sự gián đoạn', 'Try to find a quiet place that has no possibility — of disturbance or interruption — Hãy cố tìm một không gian yên tĩnh mà không — có khả năng bị làm phiền hoặc bị gián đoán'),
  ('Regardless of', '/ri''gɑ:dlis əv/', 'Không kể đến, bất chấp', 'He just went ahead regardless of — consequences — Hắn cứ tiến hành bất chấp hậu quả'),
  ('Restock', '/riːˈstɒk/', 'Nạp lại', 'This product is temporary out of stock, we will — restock it next weekend — Sản phẩm này hiện đang hết hàng, chúng tôi — sẽ sản xuất lại vào tuần tới`'),
  ('Scheduling', '/ˈʃɛdjuːliɳ/', 'Lịch trình', 'She was unable to speak at the conference — because of a scheduling conflict. — Cô ấy không thể phát biểu tại hội nghị vì — vướng lịch trình'),
  ('Shipment', '/''ʃipmənt/', 'Lô hàng', 'A shipment of urgent medical supplies is — expected to arrive very soon. — Lô hàng cung cấp thuốc men khẩn cấp được — dự kiến là sẽ đến rất sớm'),
  ('Showcase', '/ˈʃəʊ.keɪs/', 'Phòng trưng bày, nơi trưng bày', 'The festival was a showcase for young — musicians. — Lễ hội là nơi trưng bày cho những nghệ sĩ trẻ'),
  ('Tend to do', '/tend tə du/', 'Có xu hướng làm gì', 'I think you tend to eat more in the winter. — Tôi nghĩ bạn có xu hướng ăn nhiều hơn vào — mùa đông'),
  ('Water main', '/''wɔ:tə mein/', 'Ống dẫn nước chính', 'The water main is the main underground pipe — in a system of pipes supplying water to an — area — Ống dẫn nước chính là ống ngầm chính trong — một hệ thống ống nước cung cấp chot toàn — khu vực'),
  ('Activate', '/ˈæk.tɪ.veɪt/', 'Kích hoạt', 'The alarm is activated by the lightest — pressure. — Báo động được kích hoạt bằng áp suất nhẹ — nhất'),
  ('Cleaning solution', '/ˈkliː.nɪŋ səˈluː.ʃən/', 'Cách làm sạch', 'I searched for some cleaning solutions for — kitchen in the Internet — Tôi đã tìm vài cách làm sạch nhà bếp trên — mạng'),
  ('Concerning', '/kənˈsɜː.nɪŋ/', 'Liên quan tới, về việc', 'I have received several letters concerning the — proposal for a new road in the area. — Tôi đã nhận được một số thư về việc xây — dựng đề án cho con đường mới trong vùng'),
  ('Cool off', '/kuːl ɑːf/', 'Làm mát', 'Would you like me to cool off this water bottle — for you? — Bạn có muốn tôi làm mát chai nước này cho — bạn không'),
  ('Corporate travel', NULL, 'Chuyến công tác', 'I have a short cooperate travel next week — Tôi có một chuyến công tác ngắn ngày vào — tuần sau'),
  ('Corresponden ce', '/ kɒr.ɪˈspɒn.dən ˌ s/', 'Thư từ', 'Any further correspondence should be sent to — my new address. — Mọi thư từ cần được gửi tới địa chỉ của tôi'),
  ('Cost-effective', '/ kɒst.ɪˈfek.tɪv/', 'Hiệu quả chi phí', 'It wouldn''t be cost-effective to buy an — expensive new computer when all you want to — do is store your photos. — Đây sẽ là một chi tiêu không hiệu quả khi bạn — mua máy tính mới đắt tiền chỉ để lưu trữ ảnh'),
  ('Expire', '/ɪkˈspaɪr/', 'Hết hạn', 'My passport expires next month. — Hộ chiếu của tôi sẽ hết hạn vào tháng tới'),
  ('Extension', '/ɪkˈsten.ʃən/', 'Sự mở rộng', 'The boss is refusing to let us have any — extension on the deadline for this job. — Sếp từ chối cho chúng tôi gia hạn thêm hạn — nộp công việc này'),
  ('From this point forward', '/frəm ðɪs pɔɪnt ˈfɔː.wəd/', 'Từ đây trở đi', 'From this point forward, she begins studying — at Havard — Từ đây trở đi, cô ấy bắt đầu học tập tại — Havard'),
  ('Interior', '/ɪnˈtɪə.ri.ər/', 'Bên trong', 'The car''s interior is very impressive - — wonderful leather seats and a wooden — dashboard. — Nội thất bên trong xe rất đẹp, ghế ngồi bằng — da và bảng điều khiển bằng gỗ'),
  ('Moist', '/mɔɪst/', 'Ẩm ướt', 'Keep the soil in the pot moist, but not too wet. — Giữ đất trong chậu ẩm ướt, nhưng đừng quá — ẩm'),
  ('Participate in', NULL, 'Tham gia vào', 'We want to encourage members to participate — fully in the running of the club. — Chúng tôi muốn khuyến khích mọi thành viên — tham gia vào các hoạt động điều hành CLB'),
  ('Patronage', '/''peitrənidʤ/', 'Sự bảo trợ', 'The charity enjoys the patronage of many — local business people. — Quỹ từ thiện nhận được sự bảo trợ từ nhiều — cá nhân doanh nghiệp địa phương'),
  ('Periodic', '/,piəri''ɔdik/', 'Thuộc định kỳ', 'He suffers periodic mental breakdowns. — Ông ấy bị mắc chứng rối loạn tâm thần định — kỳ'),
  ('Raffle', '/ˈræf.əl/', 'Xổ số', 'I have never won anything in a raffle. — Tôi chưa bao giờ thắng xổ số'),
  ('RSVP', '/ ɑː.res.viːˈpiː/', 'Xin vui lòng xác nhận bạn sẽ tham dự hay không', 'R.S.V.P stands for "répond s’il vous plaît" — which can be seen at the end of an invitation — R.S.V.P viết tắt của "répond s’il vous plaît" mà — có thể thấy ở cuối các thư mời'),
  ('Trivia game', '/ˈtrɪv.i.ə ɡeɪm/', 'Game Triva', 'I am playing Triva game — Tôi đang chơi trò chơi Triva'),
  ('Unplug', '/ʌnˈplʌɡ/', 'Rút phích cắm', 'Did you unplug the iron? — Bạn đã rút phích cắm bàn ủi chưa?'),
  ('Useful life', '/ˈjuːs.fəl laɪf/', 'Cuộc sống có ích', 'Let''s live a useful life — Hãy sống một cuộc đời có ích'),
  ('Wipe', '/waɪp/', 'Lau, chùi', 'Don''t wipe your nose on your sleeve! — Đừng có chùi nước mũi lên tay áo'),
  ('A hint of', '/ei hɪnt əv/', 'Ít, một chút ý tưởng', 'He has given no hint of his views — Anh ta không đưa ra được chút quan điểm — nào'),
  ('Be pleased to do', '/biː pliːzd tu: duː/', 'Hạnh phúc, thỏa mãn khi làm gì', 'I''m pleased to hear you''re feeling better. — Tôi mừng khi nghe nói bạn đã cảm thấy tốt — hơn'),
  ('Combine A with B', '/''kɔmbain/', 'Kết hợp cái gì với cái gì', 'She manages to combine a sharp mind with a — sympathetic manner. — Cô ấy cố gắng để kết hợp một trí óc nhạy bén — và với thái độ thông cảm'),
  ('Comly', '/kəm''plai/', 'Tuân theo', 'There are serious penalties for failure to — comply with the regulations. — Sẽ có hình phạt nặng cho việc không tuân thủ — theo điều lệ'),
  ('Construction Industry', '/kən''strʌkʃn ''indəstri/', 'Ngành xây dựng', 'She works in construction/in the construction — industry. — Cô ấy làm việc trong ngành xây dựng'),
  ('Crew member', '/kru: ''membə/', 'Thành viên nhóm', 'All crew members should return to the ship by — 6 a.m. — Các thành viên thủy thủ đoàn nên trở về — thuyền trước 6 giờ sáng'),
  ('Dozens of', '/ˈdʌz.ənz əv/', 'Một tá (12 cái)', 'This recipe makes three dozen cookies. — Công thức này có thể làm được 3 tá bánh — cookie'),
  ('Enable A to B', '/ɪˈneɪ.bəl/', 'Làm cho có thể', 'Some tests enable you to find out the sex of — your baby before it''s born — Một số bài kiểm tra có thể cho phép bạn tìm — ra giới tính của em bé trước khi chào đời'),
  ('Exclusively', '/ɪkˈskluː.sɪv.li/', 'Chỉ', 'This offer is available exclusively to our — established customers. — Quyền lợi này chỉ có sẵn với những khách — hàng đã đăng ký'),
  ('For the duration of', '/fɔːr ðə djʊəˈreɪ.ʃən əv/', 'Suốt thời gian', 'I guess we''re stuck with each other for the — duration of the journey. — Tôi đoán là chúng ta bị kẹt với nhau đến suốt — chuyến đi này'),
  ('Force A to do', '/fɔːs tu: duː/', 'Bắt ai làm gì', 'You can''t force her to make a decision. — Bạn không thể bắt cô ấy ra quyết định được'),
  ('Fragrance', '/ˈfreɪ.ɡrəns/', 'Mùi thơm, hương thơm', 'The shampoo has a light fragrance of herb — and plant extracts. — Loại dầu gội đó có hương thơm nhẹ của thảo — mộc và chiết xuất thực vật'),
  ('Freshly', '/ˈfreʃ.li/', 'Mới mẻ, tươi mới', 'I just love the smell of freshly baked bread — Tôi yêu thích mùi của bánh mì mới nướng'),
  ('Frustrating', '/frʌsˈtreɪ.tɪŋ/', 'Thất vọng', 'He doesn''t listen to what I say and it''s so — frustrating. — Anh ấy không nghe những gì tôi nói, điều đó — thật thất vọng'),
  ('Half dozen', '/hɑːf ˈdʌz.ən/', 'Nửa tá', 'The company is based in the UK but also has — large operations across half a dozen — European countries. — Công ty có trự sở ở Anh nhưng cũng có các — hoạt động kinh doanh lớn khắp 6 nước Châu — Âu'),
  ('Halt', '/hɒlt/', 'Dừng lại', 'The government has had to take measures to — halt the population explosion. — Chính phủ đã phải thực thi một và biện pháp — để ngăn chặn sự bùng nổ dân số'),
  ('Honor', '/ˈɒn.ər/', 'Danh dự', 'We fought for the honour of our country. — Chúng tôi đã chiến đấu vì danh dự đất nước'),
  ('Limited release', '/ˈlɪm.ɪ.tɪd rɪˈliːs/', 'Phát hành giới hạn', 'The latest Disney film goes on limited release — next month. — Phim mới nhất của Disney sẽ được phát hành — giới hạn vào tháng tới'),
  ('Miss a deadline', '/mɪs ei ˈded.laɪn/', 'Bỏ lỡ hạn', 'I''m afraid you''ve missed the deadline - the — deadline for applications was 30 May. — Tôi e là bạn đã bỏ lỡ thời hạn rồi, hạn để nộp — đơn xin việc là vào ngày 30/5'),
  ('Mold', '/məʊld/', 'Khuôn', 'I have to buy some new cake molds — Tôi cần mua mấy cái khuôn bánh mới'),
  ('Postpone', '/pəʊstˈpəʊn/', 'Hoãn', 'We''ve had to postpone going to France — because the children are ill. — Chúng tôi đã phải hoãn chuyến đi Pháp vì — bọn nhỏ bị ốm rồi'),
  ('Prestige', '/pres''ti:ʤ/', 'Danh thế', 'Many people are attracted by the prestige of — working for a top company. — Nhiều người bị cuốn hút bởi danh tiếng làm — việc trong các công ty lớn'),
  ('Processing fee', '/ˈprəʊsesɪŋ fiː/', 'Chi phí xử lý', 'We need to cover the processing fee. — Chúng ta phải bao hàm cả chi phí xử lý.'),
  ('Recyclable', '/ riːˈsaɪ.klə.bəl/', 'Có thể tái chế', 'Are plastic bottles recyclable or do they go in — the garbage? — Những chai nhựa này có thể tái chế được — không hay chúng sẽ bị vứt vào thùng rác'),
  ('Remain intact', '/rɪˈmeɪn ɪnˈtækt/', 'Còn nguyên vẹn', 'It''s difficult to emerge from such a scandal — with your reputation remains intact. — Thật khó để xuất hiện sau vụ bê bối nhưng — danh tiếng của bạn vẫn còn nguyên vẹn'),
  ('Risk-ing', '/rɪsk/', 'Có nguy cơ', 'He risked losing his house when his company — went bankrupt. — Anh ấy có nguy cơ mất căn nhà khi công ty — phá sản'),
  ('Skeptic', '/ˈskep.tɪk/', 'Người theo chủ nghĩa hoài nghi', 'People say it can cure colds, but I''m a — skeptic. — Mọi người nghĩ rằng nó có thể chữa bệnh — cảm lạnh, nhưng tôi là một người hoài nghi'),
  ('Streamlined', '/''stri:mlaind/', 'Được sắp xếp hợp lý', 'Thanks to new technologies, manufacturing — has become more flexible, streamlined, and — efficient — Nhờ kỹ thuật tiên tiến, sản xuất đã trở nên linh — hoạt hơn, hợp lý và hiệu quả hơn'),
  ('Throw away', '/θrəʊ əˈweɪ/', 'Bỏ đi', 'Did you throw away the bottle? — Bạn đã vứt cái chai nhựa đi chưa'),
  ('Token', '/ˈtəʊ.kən/', 'Dấu hiệu, biểu hiện', 'As a token of our gratitude for all that you — have done, we would like you to accept this — small gift. — Như là một biểu hiện của lòng biết ơn cho — những gì bạn đã làm, chúng tôi mong bạn có — thể nhận món quà nhỏ này'),
  ('Uninterrupted', '/ʌn ɪn.tərˈʌp.tɪd/', 'Liên tục', 'Most people do not get eight hours of — uninterrupted sleep every night. — Phần lớn mọi người có một giấc ngủ 8 tiếng — liên tục mỗi tối'),
  ('Uniquely', '/juːˈniːk/', 'Độc đáo', 'I''d recognize your handwriting anywhere - it''s — unique. — Tôi nhận ra chữ viết tay của bạn dù ở đâu - — nó rất độc đáo'),
  ('Air- conditioning system', '/ˈeə kən dɪʃ.ən.ɪŋ ˌ ˈsɪs.təm/', 'Hệ thống điều hòa', 'How do you manage to work in this heat — without air conditioning system? — Làm sao bạn có thể làm việc trong cái nóng — mà không có hệ thống điều hòa?'),
  ('Allow A to do', '/əˈlaʊ tu: du:/', 'Cho phép ai làm gì', 'You''re not allowed to talk during the exam. — Bạn không được phép nói trong bài kiểm tra'),
  ('Be instructed to do', '/biː ɪnˈstrʌktid tu: du:/', 'Được hướng dẫn làm gì', 'He was instructed to report back to — headquarters. — Anh ấy được hướng dẫn để báo cáo lại với — cấp trên'),
  ('Business loan', '/ˈbɪz.nɪs ləʊn/', 'Nợ doanh nghiệp', 'I had to take out a busniess bank loan to start — up — Tôi phải vay nợ doanh nghiệp để khởi nghiệp'),
  ('Carry out', '/ˈkær·I aʊt/', 'Tiến hành', 'I was elected to carry out a program — Tôi được bầu chọn để tiến hành chương trình'),
  ('City council', '/ˈsɪt.i ˈkaʊn.səl/', 'Hội đồng thành phố', 'The city council is responsible for keeping the — streets clean. — Hội đồng thành phố có trách nhiệm giữ sạch — sẽ đường phố')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'TOEIC Part 7 · Đọc hiểu văn bản (B2)', 'B2', 'TOEIC Part 7 · Đọc hiểu văn bản', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'TOEIC Part 7 · Đọc hiểu văn bản (B2)' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('aim at', '/ˈeɪm at/', 'Mục đích để, mục tiêu làm gì', 'These measures are aimed at preventing — violent crime — Các phương pháp đo lường mục đích để — ngăn chặn tội phạm'),
  ('anecdote', '/ˈænɪkdoʊt/', 'Giai thoại', 'This research is based on anecdote, not — fact — Nghiên cứu này chỉ dựa trên các giai — thoại, không phải thực tế'),
  ('analyst', '/ˈænəlɪst/', 'Nhà phân tích', 'A large number of analysts are — pessimistic about the future of the — economy. — Một lượng lớn các nhà phân tích bi quan — về tương lai của nền kinh tế'),
  ('appeal to', '/əˈpiːl/', 'Cầu khẩn', 'The police are — appealing to the public for any information — about the missing girl. — Cảnh sát đang kêu gọi cộng đồng thông — tin của cô gái mất tích'),
  ('artisanal', '/ˈɑːrtəzn/', 'Thợ thủ công', 'The hand-woven textiles were made by — skilled local artisans. — Các hàng dệt bằng tay được làm bởi — những người thợ thủ công lành nghề địa — phương'),
  ('fast-paced', NULL, 'Nhịp độ nhanh', 'Construction managers should be — adaptable and be able to work effectively — in a fast-paced environment. — Các quản lý xây dựng nên thích ứng và — có khả năng làm việc hiệu quả trong môi — trường hối hả'),
  ('at a bargain price', NULL, 'Giá rẻ, hạ giá', 'We just bought this shirt at a bargain — price — Chúng tôi vừa mua chiếc áo này ở mức — giá cực rẻ'),
  ('attendee', '/ ætenˈdiː/', 'người tham dự', 'The Technology Show attracted nearly — 90,000 attendees — Hội chợ Công nghệ thu hút gần 90,000 — người tham dự'),
  ('await', '/əˈweɪt/', 'Chờ đợi(văn phong trang trọng)', 'Who knows what dangers may await us? — Ai biết được những nguy hiểm gì đang đợi — chúng ta?'),
  ('be committed to', NULL, 'Cam kết làm gì', 'Both sides committed themselves to — settle the dispute peacefully. — Hai bên cam kết giải quyết tranh chấp — một cách hòa bình'),
  ('be eligible for', NULL, 'Đủ tư cách làm gì', 'The new regulations made a lot of — prisoners eligible for early release. — Luật lệ mới cho phép nhiều tù nhân đủ tư — cách mãn hạn sớm'),
  ('be filled with', NULL, 'Làm đầy', 'These cakes are filled with cream. — Những chiếc bánh đầy kem'),
  ('be made up of', NULL, 'Được tạo ra bởi', 'The committee was made up of all the — goverment officials. — Hội đồng được tạo nên bởi các quan — chức chính phủ'),
  ('be overrun with', NULL, 'Ngập tràn', 'Our kitchen is overrun with cockroaches. — Căn bếp của tôi tràn ngập gián'),
  ('bittersweet', '/ bɪtərˈswiːt/', 'Vui buồn lẫn lôn', 'I have some bittersweet memories — Tôi có nhiều kỷ niệm vui buồn lẫn lộn'),
  ('chocolatier', '/ˈtʃɑːk.lət.ɪr/', 'Người làm chocolate', 'To become a chocolatier one must learn — how to make and work with chocolate on — different levels — Để trở thành người làm chocolate, bạn — phải học cách làm chocolate ở nhiều mức — độ khác nhau'),
  ('chore', '/tʃɔːr/', 'Việc vặt trong nhà', 'I''ll go shopping when I''ve done my chores — Tôi sẽ đi mua sắm khi tôi xong việc nhà'),
  ('chronicle', '/ˈkrɑːnɪkl/', 'Biên niên sử, ký sự', 'Her latest novel is a chronicle of life in a — Devon village. — Tiểu thuyết cuối cùng của cô ấy về ký sự — cuộc sống ngôi làng Devon'),
  ('confection', '/kənˈfekʃn/', 'Bánh kẹo', 'On the table were all the dishes, — confections, and beverages preferred by — our parents. — Trên bàn ăn là đĩa đồ ăn, bánh kẹo và đồ — uống được bố mẹ chọn lựa'),
  ('conservancy', '/kənˈsɜːrvənsi/', 'Sự bảo vệ, bảo tồn', 'He promotes healthy living and — conservancy of the ocean. — Anh ấy ủng hộ sống lành mạnh và sự bảo — tồn môi trường biển'),
  ('coordinator', '/koʊˈɔːrdɪneɪtər /', 'Điều phối viên', 'The campaign needs an effective — coordinator. — Chiến dịch cần những điều phối viên hiệu — quả'),
  ('crystal clear', '/ krɪstl ˈklɪr/', 'Cực kì rõ ràng', 'The evidence is now crystal clear. — Bằng chứng giờ rất rõ ràng'),
  ('dock', '/dɑːk/', 'Bến tàu, bến cảng Cập cảng', '1. The ship was in dock. — Tàu đã vào bến — 2. The ferry is expected to dock at 6. — Thuyền dự đoán cập cảng lúc 6h'),
  ('donor', '/ˈdoʊnər/', 'Nhà tài trợ', 'She is one of the charity''s main donors. — Cô ấy là 1 nhà tài trợ chính của tổ chức — từ thiện'),
  ('geological', '/ˌdʒiəˈlɑːdʒɪkəl/', '(Thuộc) về địa chất', 'He works in geological science field. — Anh ấy làm việc trong lĩnh vực khoa học — địa chất'),
  ('flat tire', '/ flæt ˈtaɪr/', 'Xì lốp xe', 'I have a flat-tyre, can you give me a ride? — Tôi bị xì lốp xe, bạn cho tôi đi nhờ được — không?'),
  ('given that', NULL, 'Với việc… là', 'Given that he is the top scientist, he will — find the solution soon. — Với việc anh ấy là nhà khoa học xuất sắc, — anh ấy sẽ tìm ra câu trả lời sớm thôi'),
  ('hotelier', '/ oʊtelˈjeɪ/', 'Chủ khách sạn', 'He then left football, becoming a — successful hotelier. — Sau đó anh ấy rời bóng đá trở thành chủ — khách sạn thành công'),
  ('infuse', '/ɪnˈfjuːz/', 'Ngấm, truyền, rót(trà nước)', 'Politics infuses all aspects of our lives. — Chính trị ảnh hưởng tới tất cả các khía — cạnh của cuộc sống'),
  ('jump off', '/ˈdʒʌmp ɑːf/', 'Nhảy ra', 'Rachel lost her balance and jumped off — the diving board instead of diving. — Rachel mất lái và nhảy khỏi buồng lái — thay vì lái xe'),
  ('kick off', '/kˈɪk ˈɒf/', 'Bắt đầu', 'The three-day celebration kicks off — tomorrow with a parade. — Ba ngày chào mừng bắt đầu từ ngày mai — với 1 buổi diễu hành'),
  ('leave off', NULL, 'Dừng lại', 'I''ve decided to leave off eating meat for a — while — Tôi đã quyết định ngừng ăn một lúc'),
  ('legendary', '/ˈledʒənderi/', 'Có tính huyền thoại, nổi tiếng', 'He became editor of the legendary Irish — journal "The Bell". — Anh ấy đã trở thành biên tập viên của tờ — báo Ailen nổi tiếng "The Bell"'),
  ('long -awaited', '/ lɑːŋ ˌ əˈweɪtɪd/', 'Chờ đợi đã lâu', 'Last week the board of direct published — its long-awaited report on the current — problems of company — Tuần trước hội đồng quản trị đã công bố — báo cáo được chờ đợi đã lâu về những — vấn đề hiện tại của công ty .'),
  ('mailroom', '/ˈmeɪlruːm/', 'Phòng văn thư(nơi nhận và trả thư)', 'If you don''t receive my contract , please — contact with mail room clerk — Nếu bạn không nhận được hợp đồng vui — lòng liên hệ với văn thư'),
  ('manuscript', '/ˈmæn.jə.skrɪpt/', 'Bản thảo', 'He sent the 400-page manuscript to his — publisher. — Anh ấy đã gửi 400 trang bản thảo tới nhà — xuất bản.'),
  ('multimillion', '/ˈmʌlti mɪljən/', 'Nhiều triệu', 'The multimillion dollar lawsuit goes viral — on the Internet — Vụ kiện hàng triệu dollar đang lan truyền — trên mạng Internet'),
  ('nostalgia', '/nɒˈstældʒə/', 'Nỗi nhớ nhà', 'She is filled with nostalgia for her own — college days. — Cô ấy đầy những nỗi nhớ nhà trong — những ngày đi học.'),
  ('on the go', NULL, 'Luôn bận rộn hối hả', 'Having four children keeps her on the go. — Có 4 đứa con khiến cô ấy luôn bận rộn'),
  ('oversight', '/ˈoʊvərsaɪt/', 'Sơ xuất, bỏ quên', 'I didn''t mean to leave her name off the — list; it was an oversight. — Tôi không cố ý bỏ tên khỏi danh sách, đó — là 1 sơ xuất'),
  ('pavilion', '/pəˈvɪliən/', 'Nhà rạp, sảnh đường(thườn g dùng cùng tên với địa danh )', 'the Pauley Pavilion, home of the — university’s basketball team — Sân Pauley, ngôi nhà của đội bóng chày — đại học'),
  ('publication', '/ pʌblɪˈkeɪʃn/', 'Sự xuất bản', 'The brochure will be ready for publication — in September. — Quảng cáo sẽ được sẵn sàng xuất bản — vào tháng 9'),
  ('readability', '/ riːdəˈbɪləti/', 'Sự dễ đọc, thu hút', 'She made suggestions for improving the — readability and impact of the book. — Cô ấy đưa ra gợi ý để cải thiện việc thu — hút và ảnh hưởng của cuốn sách'),
  ('rent out', '/rˈɛnt ˈaʊt/', 'Thuê ngoài', 'The land is rented out to other farmers. — Mảnh đất được thuê ngoài bởi những — người nông dân khác'),
  ('reserve the right to do', NULL, 'Có quyền làm gì', 'He reserved the right to change his mind. — Anh ấy có quyền thay đổi ý định'),
  ('reusable', '/ riːˈjuːzəbl/', 'Có thể dùng lại được', 'We can use these reusable plastic — bottles. — Chúng ta có thể sử dụng lại nhứng chai — nhựa này'),
  ('set A apart from B', NULL, 'Tách cái gì khỏi cái gì', 'Her elegant style sets her apart from — other journalists. — Phong cách trang nhã của cô ấy làm cô — ấy khác những nhà báo khác.'),
  ('stock up on', NULL, 'Dự trữ', 'We ought to stock up on food before our — trip. — Chúng ta nên dự trữ đồ ăn trước chuyến — đi'),
  ('subsequent', '/ˈsʌbsɪkwənt/', 'Tiếp theo', 'The mistakes were corrected in a — subsequent edition of the book. — Những sai sót đã được chỉnh sửa trong — một ấn bản tiếp theo của cuốn sách.'),
  ('sustain', '/səˈsteɪn/', 'Duy trì', 'He seems to find it difficult to sustain — relationships with women. — Anh ấy có vẻ khó khăn để duy trì mối — quan hệ với phụ nữ'),
  ('ups and downs', NULL, 'Thăng trầm', 'Every business has its ups and downs. — Việc kinh doanh đều có lúc lên lúc xuống'),
  ('weary', '/ˈwɪri/', 'Kiệt sức', 'I think he''s a little weary after his long — journey. — Tôi nghĩ anh ấy kiệt sức sau chuyến đi dài'),
  ('weeklong', '/ˈwiːk lɑːŋ/', 'Kéo dài 1 tuần', 'They open weeklong talks in New — Zealand on Tuesday, aimed at reaching a — settlement. — Họ mở cuộc đối thoại ở New Zealand vào — thứ 3, mục đích đạt được thỏa thuận'),
  ('wholesome', '/ˈhoʊlsəm/', 'Lành mạnh, khoẻ mạnh', 'Wholesome food helps keep you healthy. — Thực phẩm sạch giúp bạn khoẻ mạnh'),
  ('wrapper', '/ˈræpər/', 'Tờ bọc', 'You should use this plastic wrapper to — protect food — Bạn nên sử dụng màng bọc để bảo vệ — thức ăn'),
  ('autobiography', '/ ɔːtəbaɪˈɑːɡrəfi ˌ /', 'Tự truyện', 'In his autobiography, he recalls the — poverty he grew up in. — Trong cuốn tự truyện, anh ấy nhớ về sự — nghèo khó anh ấy đã lớn lên'),
  ('carpentry', '/ˈkɑːrpəntri/', 'Nghề thợ mộc', 'That staircase is a beautiful piece of — carpentry. — Cái cầu thang là 1 tác phẩm đồ mộc đẹp'),
  ('cash flow', '/ˈkæʃ floʊ/', 'Dòng tiền', 'Small companies often have short-term — cash-flow problems. — Những công ty nhỏ thường có vấn đề với — dòng tiền ngắn hạn'),
  ('conduct a poll', NULL, 'Tổ chức 1 cuộc điều tra, thăm dò', 'We''re carrying out/conducting a poll to — find out what people think about abortion. — Chúng tôi đang tổ chức 1 cuộc điều tra để — tìm hiểu mọi người nghĩ gì về phá thai'),
  ('dedicate A to B', '/ˈded.ə.keɪt/', 'Cống hiến', 'He has dedicated his life to scientific — research. — Anh ấy dành cuộc đời của anh ấy cho — nghiên cứu khoa học'),
  ('disposable income', '/ ˈɪnˌkəm/', 'Thu nhập khả dụng sau khi trừ thuế', 'For the first six months, average — disposable income for urban residence — rose 14% — Trong 6 tháng đầu, thu nhập khả dụng — trung bình của dân thành thị tăng 14%'),
  ('disrupt', '/dɪsˈrʌpt/', 'Phá vỡ, ngăn cản', 'Bus services will be disrupted tomorrow — because of the bridge closure. — Dịch vụ xe bus sẽ bị ngừng ngày mai do — cấm cầu'),
  ('door -to -door', NULL, 'Đến từng nhà, từ đầu đến cuối', 'Instead of offering door-to-door delivery, — the firm wants to persuade customers to — pick up their purchases. — Thay vì đưa ra sự giao hàng tận nơi, công — ty muốn thuyết phục khách hàng tự sắp — xếp việc đó'),
  ('elimination', '/ɪ lɪmɪˈneɪʃn/', 'Sự loại trừ', 'There were three eliminations in the first — round of the competition. — Có 3 phần loại trừ trong vòng đầu của — cuộc thi'),
  ('enlarge', '/ɪnˈlɑːrdʒ/', 'Mở rộng', 'The city council voted to enlarge the park. — Hội đồng thành phố bầu chọn để mở — rộng công viên'),
  ('forward thinking', NULL, 'Tư duy về phía trước', 'We want to develope creativity, — innovation, and forward thinking. — Chúng tôi muốn phát triển sự sáng tạo, — cải tiến và tư duy đổi mới'),
  ('gain insight into', NULL, 'Thấu hiểu', 'I hope you have gained some insight into — the difficulties we face. — Tôi hi vọng bạn hiểu được những khó — khăn mà chúng tôi đối mặt'),
  ('get back to', '/ɡɛt bˈak tuː/', 'Trả lời lại, quay lại làm gì', 'If you skip some days, it can be hard to — get back to a regular bicycling routine. — Nếu bạn bỏ 1 vài ngày, sẽ rất khó để trở — lại với lịch trình việc đạp xe'),
  ('good deed', NULL, 'Việc tốt', 'She''s always helping people and doing — good deeds. — Cô ấy luôn giúp đỡ mọi người và làm — nhiều việc tốt'),
  ('hands -on', '/ hændz ˌ ˈɔːn/', 'Thực tiễn, thực tế', 'I would like to apply for this position to — gain hands-on experience of fashion — industry — Tôi nộp đơn cho vị trí này để có những — kinh nghiệm thưc tế trong ngành công — nghiệp thời trang'),
  ('high -income earner', NULL, 'Người có thu nhập cao', 'The fitness centre attracts a lot of high- — income earners. — Trung tâm thể dục thu hút rất nhiều — người có thu nhập cao'),
  ('ineffectual', '/ ɪnɪˈfektʃuəl/', 'Không hiệu quả', 'Government programmes have been — ineffectual, and private efforts not much — better. — Các chương trình chính phủ không hiệu — quả, các sự cố gắng tư nhân cũng không — tốt hơn'),
  ('infrastructure', '/ˈɪnfrəstrʌktʃər/', 'Cơ sở hạ tầng', 'The war has badly damaged the country''s — infrastructure. — Cuộc chiến đã tàn phá cơ sở vật chất — của đất nước một cách nghiêm trọng'),
  ('inspirational', '/ ɪnspəˈreɪʃənl/', '(thuộc )cảm hứng, truyền cảm hứng', 'He gave an inspirational talk on — overcoming obstacles in life. — Ông ấy có 1 cuộc trò chuyện đầy cảm — hứng về việc vượt qua khó khăn trong — cuộc sống'),
  ('light -duty', NULL, 'Hạng nhẹ', 'Light-duty trucks cost less and use less — gasoline than heavy-duty ones. — Xe tải hạng nhẹ giá rẻ hơn và sử dụng ít — nhiên liệu hơn xe hạng nặng'),
  ('make an informed decision', NULL, 'Đưa ra quyết định sau khi cân nhắc kỹ lưỡng', 'They provide young people with career — exploration so they can make more — informed decisions about their — occupational goals. — Họ cung cấp cho những người trẻ việc — khám phá nghề nghiệp từ đó có thể đưa — ra quyết định tốt về mục tiêu nghề nghiệp'),
  ('merchandise credit', NULL, 'Phiếu đổi hàng', 'I can give you a merchandise credit, — though, so you can buy something else in — our store. — Tôi có thể đưa bạn phiếu đổi hàng, bạn — có thẻ mua 1 thứ khác trong cửa hàng'),
  ('overhaul', '/ˈoʊvərhɔːl/', 'Xem xét kỹ lưỡng sửa đổi', 'The government has recently overhauled — the healthcare system. — Chính phủ gần đây xem xét sửa đổi lại — hệ thống chăm sóc sức khỏe.'),
  ('overuse', '/ oʊvərˈjuːs/', 'Lạm dụng', 'An overuse of graphics in reports can be — an unwelcome distraction. — Sự lạm dụng quá mức hình hoạ trong báo — cáo dẫn đến sự phân tán không đáng có'),
  ('prestigious', '/preˈstɪdʒəs/', 'Có uy tín, danh giá', 'The car won some of the industry''s most — prestigious awards. — Chiếc xe giành một giá giải thưởng danh — giá của ngành công nghiệp'),
  ('prior to', NULL, 'Trước đó', 'Passengers may board the plane twenty — minutes prior to (= before) departure. — Hành khách lên máy bay 20 phút trước — khi xuất phát'),
  ('projector', '/prəˈdʒektər/', 'Máy chiếu', 'Please prepare projector for the — presentation — Vui lòng chuẩn bị máy chiếu cho buổi — thuyết trình'),
  ('put a strain on', NULL, 'Làm căng thẳng, đặt gánh nặng', 'These repayments are putting a strain on — our finances. — Việc trả nợ này đang đặt áp lực lên tài — chính của chúng tôi'),
  ('radius', '/ˈreɪdiaɪ/', 'Phạm vi, bán kính', 'The radius of this wheel is 30 cm.. — Bán kính của cái bánh này là 30 cm'),
  ('recount', '/rɪˈkaʊnt/', 'Kể lại chi tiết', 'He recounted his adventures since he — had left home. — Anh ấy kể lại chuyến phiêu lưu từ khi anh — ấy đi khỏi nhà'),
  ('robust', '/roʊˈbʌst/', 'Khỏe và tốt', 'We should be able to generate stronger — sales with robust profit margins. — Chúng ta nên tạo ra nhiều doanh số bán — hàng với tỷ suất lợi nhuận bền vững.'),
  ('shortly thereafter', NULL, 'Không lâu sau đó', 'He left his hometown in 1970 and setted — in another country shorly thereafter — Ông ấy rời quê nhà năm 1970 và ổn định — ở quốc gia khác không lâu sau đó'),
  ('substitute for', '/ˈsʌb.stə.tuːt/', 'Thay thế cho cái gì', 'You can substitute oil for butter in this — recipe. — Bạn có thể thay dầu cho bơ trong công — thức'),
  ('unbiased', '/ʌnˈbaɪəst/', 'Không thiên vị thành kiến', 'We try to remain as unbiased as we can, — but it is difficult. — Chúng tôi cố công bằng hết sức có thể, — nhưng nó thật khó'),
  ('unlikely to do', NULL, 'Không có khả năng làm gì', 'The project seemed unlikely to succeed. — Dự án có khả năng không thành công'),
  ('vital', '/ˈvaɪtl/', 'Thiết yếu', 'Good financial accounts are vital to the — success of any enterprise. — Sổ sách tài chính tốt quan trọng tới sự — thành công của doanh nghiệp'),
  ('against all odds', NULL, 'Vượt trên tất cả trở ngại', 'He had a serious accident and was close — to death but, against all odds, he — recovered and now he''s fine. — Anh ấy gặp tai nạn nghiêm trọng và gần — đối mặt tử thần nhưng trên tất cả anh ấy — hồi phục và giờ anh ấy khoẻ mạnh'),
  ('allergen', '/ˈæl.ɚ.dʒən/', 'Chất gây dị ứng', 'Allergens can be found in a variety of — sources — Chất gây dị ứng có thể tìm thấy ở nhiều — nguồn .'),
  ('assessment', '/əˈses.mənt/', 'Sự định giá', 'Their methods of assessment produce — incorrect results. — Những phương pháp định giá của họ cho — ra kết quả không đúng'),
  ('at no charge', NULL, 'Miễn phí', 'This service is available at no charge. — Dịch vụ này cung cấp miễn phí'),
  ('be entitled to', NULL, 'Cho quyền làm gì', 'Children and the elderly are entitled to — cheap train tickets. — Trẻ em và người già được có vé tàu giá rẻ'),
  ('breathtaking', '/ˈbreθteɪkɪŋ/', 'Hấp dẫn, Ngoạn mục', 'The view from the top of the mountain is — breathtaking — Tầm nhìn từ trên cao đỉnh núi thật thú vị'),
  ('cathedral', '/kəˈθiː.drəl/', 'Nhà thờ', 'A guide conducts tours of the cathedral — every afternoon at 2.00 — Hướng dẫn viên tổ chức tour nhà thờ cứ — mỗi chiều lúc 2:00'),
  ('cityscape', '/ˈsɪt.i.skeɪp/', 'Cảnh quan thành phố', 'There is an exhibition of her photographs, — mostly landscapes and cityscapes. — Có 1 triển lãm về các bức ảnh của cô ấy, — phần lớn về các vùng đất và cảnh quan — thành phố'),
  ('clientele', '/ kliː.ɑːnˈtel/', 'Nhóm khách hàng của ai', 'The nightclub has a very fashionble — clientele — Câu lạc bộ đêm có 1 nhóm khách hàng — rất thời trang'),
  ('commendable', '/kəˈmendəbl/', 'Đáng khen ngợi', 'She showed commendable loyalty to the — family firm. — Cô ấy thể hiện sự trung thành đáng khen — ngợi tới công ty gia đình'),
  ('contemporary', '/kənˈtempəreri/', '1. Adj: Đương thời, cùng thời 2. N: Người cùng tuổi,người đương thời', '1. He was contemporary with the — dramatist Congreve — Ông ấy cùng thời với nhà viết kịch — Congreve — 2. He was a contemporary of Freud and — may have known him. — Anh ấy là 1 người cùng tuổi Freud và tôi — có thể biết anh ấy'),
  ('countertop', '/ˈkaʊn.tɚ.tɑːp/', 'Bàn bếp', 'We stacked the dirty dishes on the — kitchen countertop — Chúng tôi sếp đĩa bẩn trên bàn bếp.'),
  ('cutting board', NULL, 'Cái thớt', 'The kitchen cutting board is commonly — used in preparing food. — Thớt được dùng phổ biến khi chuẩn bị đồ — ăn'),
  ('diligently', '/ˈdɪl.ə.dʒənt/', 'Siêng năng, cần cù', 'They worked diligently on the task they — had been given. — Họ làm việc chăm chỉ nhiệm vụ họ được — giao'),
  ('double occupancy', '/ˈdʌb.əl/', 'Buồng đôi', 'Rate for double occupancy is higher than — single occupancy — Giá buồng đôi cao hơn giá buồng đơn'),
  ('exceptional', '/ɪkˈsepʃənl/', 'Nổi bật', 'At the age of five he showed exceptional — talent as a musician. — Ở tuổi thứ 5, ông ấy đã thể hiện tài năng — xuất chúng như 1 nhà soạn nhạc'),
  ('experiment with', NULL, 'Thử nghiệm', 'The school is experimenting with new — teaching methods. — Trường học đang thử nghiệm phương — pháp dạy học mới'),
  ('eye-catching', '/ˈaɪ kætʃɪŋ/', 'Bắt mắt', 'an eye-catching advertisement — 1 quảng cáo bắt mắt'),
  ('flip', '/flɪp/', 'lật', 'I flipped the book (over) to look at the — back cover. — Tôi lật quyển sách để nhìn mặt sau'),
  ('formidable', '/fərˈmɪdəbl/', 'Dữ dội, ghê ghớm', 'In debate he was a formidable opponent. — Trong cuộc tranh luận, anh là 1 đối thủ — đáng ghờm'),
  ('foyer', '/ˈfɔɪ.ɚ/', 'Sảnh trước (của 1 tòa nhà)', 'I’ll meet you in the foyer at 7 o’clock. — Tôi sẽ gặp bạn ở sảnh trước lúc 7h'),
  ('gripping', '/ˈɡrɪp.ɪŋ/', 'Hấp dẫn, thú vị', 'I found the book so gripping that I couldn''t — put it down. — Tôi thấy cuốn sách rất thú vị và không thể — bỏ nó xuống'),
  ('hub', '/hʌb/', 'Trung tâm', 'The City of London is the hub of the UK''s — financial world. — Thành phố Londo là trung tâm của thị — trường tài chính châu Âu'),
  ('hybrid', '/ˈhaɪbrɪd/', 'Trộn của 2 thứ', 'The architecture is a hybrid of classical — and modern styles. — Kiến trúc sư này là sự kết hợp giữa phong — cách cổ điển và hiện đại'),
  ('hygiene', '/ˈhaɪ.dʒiːn/', 'Việc vệ sinh', 'Poor standards of hygiene mean that the — disease spreads fast. — Việc vệ sinh không đạt chuẩn nghĩa là — dịch bênh lan ra nhanh chóng'),
  ('iconic', '/aɪˈkɑːnɪk/', 'Thuộc hình tượng', 'The complex was demolished with the — exception of its iconic cinema theater. — Khu liên hợp bị phá bỏ ngoại trừ rạp — chiếu phim mang tính biểu tượng của nó'),
  ('instantly', '/ˈɪnstəntli/', 'Ngay lập tức', 'Her voice is instantly recognizable. — Giọng cô ấy được nhận ra ngay'),
  ('journalism', '/ˈdʒɜːrnəlɪzəm/', 'Nghề báo', 'My son''s planning to go into journalism. — Con trai tôi định bước vào nghề báo'),
  ('latch', '/lætʃ/', '1. Noun: Cái chốt cửa 2. Verb: Chốt cửa', '1. He lifted the latch and opened the door. — Anh ấy đẩy chốt lên và mở cửa — 2. Make sure the cabinet door is latched — so the cat can’t get in. — Chắc chăn rằng cửa cabin được chốt — mèo không thể vào'),
  ('linger', '/ˈlɪŋɡər/', 'Chần chừ, nấn ná', 'She lingered for a few minutes to talk to — Nick. — Cô ấy nấn ná thêm 1 vài phút để nói — chuyện với Nick'),
  ('long-standing', '/ lɑːŋ ˌ ˈstændɪŋ/', 'Kéo dài', 'It’s been our long-standing policy not to — allow pets at the hotel. — Chính sách từ lâu của chúng tôi không — cho phép vật nuôi vào khách sạn'),
  ('marvel', '/ˈmɑːrvl/', 'Sự tuyệt vời, bất ngờ', 'This gadget is a technological marvel. — Thiết bị này là sự tuyệt vời của công nghệ'),
  ('masthead', '/ˈmæsthed/', 'Tiêu đề đầu trang', 'That newspaper has a great masthead. — Tờ báo đó có tiêu đề đầu trang thật tuyệt'),
  ('medieval', '/ miːdˈiːvl/', 'Thời trung cổ', 'This church is a perfect example of — medieval architecture. — Ngôi chùa này là ví dụ tiêu biểu của kiến — trúc thời trung cổ'),
  ('perk', '/pɜːrk/', 'Phúc lợi', 'A company car and a mobile phone are — some of the perks that come with the job. — Xe công ty và điện thoại di động là 1 số — phúc lợi đi kèm với công việc này'),
  ('publicist', '/ˈpʌblɪsɪst/', 'Người làm quảng cáo, quan hệ công chúng', 'Hiring a publicist and marketing team is — one of the most important responsibilities — of the producer. — Thuê người làm quan hệ công chúng và — đội marketing là 1 trong những nhiệm vụ — quan trọng nhất của nhà sản xuất'),
  ('publicity', '/pʌbˈlɪsəti/', 'Sự chú ý công khai, quảng cáo', 'Her first novel was published last year in — a blaze of (= with a lot of) publicity. — Tiểu thuyết đầu tiên của cô ấy được phát — hành năm ngoái nhận nhiều sự chú ý'),
  ('punch card', NULL, 'Thẻ bấm lỗ', 'When you walk through a train station, — you will be given a punch card. — Khi bạn đi qua một nhà ga xe lửa, bạn sẽ — được đưa một thẻ bấm lỗ'),
  ('settle the bill', NULL, 'Thanh toán hoá đơn', 'Please settle your bill before leaving the — hotel. — Vui lòng thanh toán hoá đơn trước khi rời — khách sạn'),
  ('testimonial', '/ testɪˈmoʊniəl/', 'Giấy chứng nhận', 'The catalogue is full of testimonials from — satisfied customers. — Bảng kê gồm nhiều những chứng nhận từ — các khách hàng hài lòng'),
  ('utensil', '/juːˈtensl/', 'Công cụ nhà bếp', 'Wash your hands and all cooking utensils — after preparing raw meat. — Rửa tay và các dụng cụ nhà bếp sau khi — làm thịt sống'),
  ('venue', '/ˈvenjuː/', 'Nơi gặp mặt, gặp gỡ', 'Please note the change of venue for this — event. — Xin vui lòng lưu ý sự thay đổi địa điểm — của sự kiện'),
  ('verbal skill', NULL, 'Kỹ năng giao tiếp', 'The children were tested for their physical — coordination and verbal skills. — Trẻ em được kiểm tra về sự phối hợp kỹ — năng thể chất và ngôn ngữ'),
  ('anonymous', '/əˈnɑːnɪməs/', 'Ẩn danh', 'The money was donated by a local — businessman who wishes to remain — anonymous. — Khoản tiền được tài trợ bởi nhà doanh — nghiệp địa phương người muốn được — giấu tên'),
  ('agressive', '/əˈnɑːnɪməs/', 'Hung hăng, tháo vát', 'He gets aggressive when he''s drunk. — Anh ấy trở nên hung hăng khi say'),
  ('assure', '/əˈʃʊr/', 'Bảo đảm, cam đoan', 'She assured him (that) the car would be — ready the next day. — Cô ấy bảo đảm với anh ấy rằng chiếc xe — sẽ sẵn sàng vào ngày sau đó'),
  ('associated with', NULL, 'Liên kết với', 'The cancer risks associated with smoking — have been well documented. — Rủi ro ung thư liên quan với hút thuốc đã — được dẫn chứng'),
  ('at the insistence of', NULL, 'Vì sự khăng khăng của ...', 'At her father''s insistence, Amelia''s been — moved into a new class. — Vì sự khăng khăng của bố cô ấy, Amelia — được chuyển tới lớp mới.'),
  ('attest to', '/əˈtest/', 'Chứng nhân', 'Her wealth was attested to by her fur — coat and designer shoes. — Sự giàu có của anh ấy được chứng minh — bởi áo khoác lông thú và những đôi giày — thiết kế'),
  ('auction off', '/ˈɔːkʃən ˈɒf/', 'Đấu giá', 'The family is auctioning (off) its art — collection. — Gia đình đang đấu giá bộ sưu tập tranh — của họ'),
  ('authentic', '/ɔːˈθentɪk/', 'Hàng thực, xác thực', 'I don''t know if the painting is authentic. — Tôi không biết bức họa này là hàng thật — hay không'),
  ('aversion', '/əˈvɜːrʒn/', 'Sự ác cảm, không thích', 'She has a deep aversion to getting up in — the morning. — Cô ấy không thích việc dậy sớm vào mỗi — sáng'),
  ('bistro', '/ˈbiːstroʊ/', 'Quán ăn nhỏ,', 'The store closed for a while in 2000 but — reopened as a bistro. — Cửa hàng này đóng cửa 1 thời gian vào — năm 2000 nhưng đã mở cửa lại với 1 — quán ăn nhỏ'),
  ('botanical garden', '/bə tænɪkl ˌ ˈɡɑːrdn/', 'Vườn bách thảo', 'A piece of land attached to the house — became, under Mr. Carey''s care, a — beautiful botanic garden. — Mảnh đất cạnh ngôi nhà trở thành 1 vườn — bách thảo tuyệt vời dưới sự chăm sóc của — ông Carey'),
  ('break down', '/brˈeɪk dˈaʊn/', 'Thất bại', 'Negotiations between the two sides have — broken down. — Cuộc đàm phán giữa 2 phía thất bại'),
  ('comfort zone', '/ˈkʌmfərt zoʊn/', 'Vùng an toàn', 'Sometimes you have to step out of your — comfort zone and challenge yourself. — Thỉnh thoảng bạn nên bước ra vùng an — toàn và thách thức chính mình'),
  ('comforter', '/ˈkʌm.fə.tɚ/', 'Chăn bông, chăn dày', 'Additional blankets, pillows and — comforters may be used in case of high — fever. — Chăn mỏng, gối và chăn dày có thể sử — dụng trong trường hợp sốt cao'),
  ('concession stand', NULL, 'Quầy bỏng nước', 'You can find concession stands in many — public areas, such as shopping malls, — cinema, theater,... — Bạn có thể tìm thấy quầy tiện lợi ở nhiều — nơi công cộng như trung tâm thương mại, — rap chiếu phim,...'),
  ('conserve', '/kənˈsɜːrv/', 'Bảo tồn, giữ gìn', 'Renewable energy resources can help — conserve fossil fuels and reduce carbon — emissions. — Năng lượng tái tạo giúp bảo tồn nhiên liệu — hóa thạch và giảm bớt sự thải carbon'),
  ('cuisine', '/kwɪˈziːn/', 'Phong cách ẩm thực', 'Indonesian cuisine varies greatly by — region and has many different influences — Phong cách ẩm thực người Indo biến đổi — rất nhiều và có nhiều ảnh hưởng khác — nhau'),
  ('demolish', '/dɪˈmɑːlɪʃ/', 'Phá hủy, đánh đổ', 'A number of houses were demolished so — that the supermarket could be built. — Một số ngôi nhà bị phá hủy do đó siêu thị — có thể được xây dựng'),
  ('detached', '/dɪˈtætʃt/', 'Tách riêng,không lệ thuộc', 'The label became detached from your — parcel. — Nhãn hàng tách riêng với kiện hàng'),
  ('dive into', '/daɪv/', 'Lặn, nhảy xuống', 'We dived into the river to cool off. — Chúng tôi lặn xuỗng sông để làm mát'),
  ('dominate', '/ˈdɑːmɪneɪt/', 'Chiếm ưu thế, thống trị', 'He tended to dominate the conversation. — Anh ấy có xu hướng lấn át cuộc nói — chuyện'),
  ('eatery', '/ˈiːtəri/', 'Nhà hàng, Nơi ăn uống', 'We met in a little eatery just off the main — road. — Chúng tôi đã gặp trong 1 nhà hàng nhỏ — ngay đường chính'),
  ('elucidate', '/iˈluːsɪdeɪt/', 'Làm sáng tỏ', 'The aim of the report is to elucidate the — main points of the new regulations. — Mục đích của báo cáo là làm sáng tỏ — những luận điểm chính của những luật lệ — mới'),
  ('excessive', '/ɪkˈsesɪv/', 'Quá thừa', 'Excessive drinking can lead to stomach — disorders. — Uống quá nhiều có thể dẫn đến rối loạn — dạ dày'),
  ('flatten', '/ˈflætn/', 'San phẳng, dát mỏng', 'Roll the dough into balls and flatten — slightly. — Lăn bột nhào thành viên và dàn phẳng 1 — chút'),
  ('geared toward', '/ɡɪrd/', 'Hướng đến phục vụ ai', 'Our program is geared to the needs of — children. — Chương trình của chúng tôi hướng đến — phục vụ trẻ em'),
  ('in advance', NULL, 'Trước, sớm', 'It''s cheaper if you book the tickets in — advance. — Rẻ hơn nếu bạn đặt vé sớm'),
  ('lodging', '/ˈlɑːdʒɪŋ/', 'Chỗ tạm trú', 'It was cheaper to live in lodgings than in a — hotel. — Ở nhà trọ rẻ hơn ở khách sạn'),
  ('mindset', '/ˈmaɪndset/', 'Tư duy', 'He has a conservative mindset — Anh ấy có 1 tư duy bảo thủ'),
  ('novice', '/ˈnɑːvɪs/', 'Người chưa có kinh nghiệm', 'I''m a complete novice at skiing. — Tôi hoàn toàn không có kinh nghiệp — trong việc trượt tuyết'),
  ('outcome', '/ˈaʊtkʌm/', 'Kết quả', 'We are waiting to hear the final outcome — of the negotiations. — Chúng tôi đang chờ đợi kết quả cuối cùng — của cuộc đàm phán'),
  ('padding', '/ˈpædɪŋ/', 'Vật đệm, vật độn', 'The shoes have thick padding at the — ankle to offer greater support. — Đôi giày có phần độn dày ở mắt cá chân — để hỗ trợ nhiều hơn'),
  ('pay off', '/pˈeɪ ˈɒf/', 'Thành công, được đền đáp', 'All her hard work paid off in the end, and — she finally passed the exam — Cuối cùng mọi nỗi lực được đền đáp, cô — ấy đã qua kỳ thi'),
  ('pier', '/pɪr/', 'Bến tàu', 'After lunch, the family went for a walk — along the pier. — Sau bữa trưa, gia đình đi bộ dọc bến tàu'),
  ('pillowcase', '/ˈpɪloʊkeɪs/', 'Cái vỏ gối', 'Please remember to wash the pilowcase — Nhớ giặt vỏ gối nhé!'),
  ('porthole', '/ˈpɔːrthoʊl/', 'Ô cửa sổ tròn ở mạn tàu hoặc ở sườn máy bay', 'People are looking through portholes — Mọi người đang nhìn qua ô cửa sổ tròn'),
  ('promising', '/ˈprɑːmɪsɪŋ/', 'Đầy hứa hẹn, dấu hiệu tốt', 'The research produced promising results. — Cuộc nghiên cứu cho ra nhiều kết quả — hứa hẹn'),
  ('proprietor', '/prəˈpraɪətər/', 'Người sở hữu', 'He is the proprietor of one of the best — hotels in Orlando. — Anh ấy là chủ sở hữu của 1 trong những — khách sạn tốt nhất ở Orlando'),
  ('rapt', '/ræpt/', 'Chú tâm', 'She sat with a rapt expression reading — her book. — Cô ấy ngồi với 1 sự chú tâm đọc sách'),
  ('recreational', '/ rekriˈeɪʃənl/', 'Thuộc tính giải trí', 'These areas are set aside for public — recreational use. — Những khu vực này được để dành cho — mục đích giải trí cộng đồng'),
  ('recap', '/ˈriːkæp/', 'Điểm lại, tóm tắt', 'Finally, the teacher recapped the main — points of the lesson. — Cuối cùng, cô giáo đã điểm lại những ý — chính trong bài học'),
  ('refurbished', '/ riːˈfɜːrbɪʃ/', 'Tân trang lại, tu sửa lại', 'The theatre has been extensively — refurbished. — Nhà hát được tu sửa lại một cách rộng rãi'),
  ('reimbursement', '/ riːɪmˈbɜːrsmən ˌ t/', 'Sự bồi thường', 'You will receive reimbursement for any — additional costs incurred. — Bạn sẽ nhận được bồi thường cho cá phụ — phí phát sinh'),
  ('remarkably', '/rɪˈmɑːrkəbli/', 'Đáng chú ý, ngạc nhiên', 'The two reports are remarkably similar. — Hai bản giống nhau đến mức đáng ngạc — nhiên'),
  ('roast', '/roʊst/', 'Nướng', 'Roast the lamb in a hot oven for 45 — minutes. — Nướng thịt cừu trong lò nướng trong 45 p'),
  ('seamstress', '/ˈsemstrəs/', 'Cô thợ may', 'She made her own clothes and became a — professional seamstress. — Cô ấy tự làm quần áo của mình và trở — thành thợ may chuyên nghiệp'),
  ('slumber', '/ˈslʌmbər/', 'Ngủ', '1. I don’t want to wake him from his — slumbers. — Tôi không muốn đánh thức giấc ngủ của — anh ấy — 2. The small town slumbered in the — moonlight. — Thị trấn nhỏ chìm vào giấc ngủ dưới ánh — trăng'),
  ('starring role', NULL, 'Vai diễn chính', 'He appeared in seven movies in all over — his career, although never in a starring — role. — Anh ấy xuất hiện trong 7 bộ phim trong — suốt sự nghiệp mặc dù chưa bao giờ ở — vai chính'),
  ('stiff', '/stɪf/', 'Cứng, cứng nhắc', 'This hair spray has made my hair stiff. — Cái xịt tóc này làm cứng tóc tôi'),
  ('stir-fry', '/ˈstɜːr fraɪ/', 'Xào', 'Stir-fry the chicken for one minute, then — add the vegetables. — Xào gà trong 1 phút, sau đó thêm rau củ'),
  ('tear down', '/tˈiə dˈaʊn/', 'Phá vỡ nhà, tường', 'They’re tearing down these old houses to — build a new office block. — Họ đang phá những ngôi nhà cũ để xây — khu văn phòng mới'),
  ('thought- provoking', '/ˈθɔːt prəvoʊkɪŋ/', 'Cho nhiều suy nghĩ', 'The play is wonderful and thought- — provoking — Vở kịch tuyệt vời và nhiều điều đáng suy — nghĩ'),
  ('upholstery', '/ʌpˈhoʊlstəri/', 'Vải bọc sofa', 'My house has an old sofa with green — upholstery — Nhà tôi có 1 ghế sofa với vải bọc màu — xanh lá'),
  ('versatile', '/ˈvɜːrsətl/', 'Nhiều tài, đa năng', 'This jacket is very versatile - you can — dress it up for the evening. — Chiếc áo khoác này rất đa năng- Bạn có — thể mặc nó vào buổi tối'),
  ('acclimate to', '/ˈæk.lə meɪt/', 'Thích nghi với', 'It takes many months to acclimate to life — in the tropics. — Mất vài tháng để thích nghi vùng nhiệt đới'),
  ('accrue', '/əˈkruː/', 'Đổ dồn, tích luỹ', 'Interest will accrue if you keep your — money in a savings account. — Tiền lãi sẽ tăng lên nếu bạn giữ tiền — trong tài khoản tiết kiệm'),
  ('adequate', '/ˈædɪkwət/', 'Đẩy đủ về số lượng và chất lượng', 'He didn''t give an adequate answer to the — question. — Anh ấy đã không đưa ra câu trả lời đầy đủ — cho câu hỏi'),
  ('aesthetically', '/esˈθetɪkli/', 'Có thẩm mỹ', 'The film is technically and aesthetically — brilliant. — Bộ phim tuyệt vời về thẩm mỹ và kỹ — thuật'),
  ('agitated', '/ˈædʒɪteɪtɪd/', 'Lo lắng mất kiểm soát', 'Calm down! Don''t get so agitated. — Bình tĩnh lại đi! Đừng trở nên lo lắng quá — vậy'),
  ('alleviate', '/əˈliːvieɪt/', 'Làm giảm bớt, làm dịu', 'The drugs did nothing to alleviate her pain — Thuốc không có tác dụng làm dịu vết — đau của cô ấy'),
  ('audiovisual equipment', NULL, 'Thiết bị nghe nhìn', 'This meeting room is fully equiped — audiovisual equipment. — Phòng họp này được trang bị đầy đủ thiết — bị nghe nhìn'),
  ('call in to', NULL, 'Gọi điện đến', 'Call in to this radio station and ask the — governor a question — Gọi tới trung tâm phát thanh để hỏi thống — đốc 1 câu hỏi'),
  ('ceramic', '/səˈræmɪk/', 'Thuộc về gốm', 'There are so many types of ceramic titles — for customer to choose — Có nhiều loại gạch gốm để khách hàng — lựa chọn'),
  ('circulation', '/ sɜːrkjəˈleɪʃn/', 'Tổng số phát hành(báo, tạp chí)', 'The paper has a circulation of 150,000. — Tờ báo có hơn 150,000 lượt phát hành'),
  ('consistency', '/kənˈsɪstənsi/', 'Tính kiên định', 'He has played with great consistency all — season. — Anh ấy chơi với 1 tinh thần kiên định tuyệt — với trong cả mùa giải'),
  ('count on', '/kˈaʊnt ˈɒn/', 'Tin tưởng, dựa vào', 'We can''t count on this warm weather — lasting. — Chúng ta không thể tin tưởng thời tiết ấm — áp này kéo dài'),
  ('disruptive', '/dɪsˈrʌptɪv/', 'Gây rỗi, phá vỡ', 'His teacher described him as a noisy, — disruptive influence in class. — Giáo viên miêu tả anh là người ầm ĩ, gây — rỗi trong lớp học'),
  ('flicker', '/ˈflɪkər/', 'Lập lòe, bập bùng', 'The lights flickered and went out. — Ánh sáng lóe lên rồi vụt tắt'),
  ('glaze', '/ɡleɪz/', '1. Làm láng, tráng men 2. Nước láng, nước men', '1.The cake was glazed with raspberry — syrup. — Chiếc bánh được tráng 1 lớp siro — 2. Brush the top of the cake with the — apricot glaze. — Quết phần trên bánh với 1 lớp mơ'),
  ('graciously', '/ˈɡreɪʃəsli/', 'Hòa nhã, ân cần', 'She graciously accepted our invitation. — Cô ấy chấp nhận lời mời của chúng tôi 1 — cách hòa nhã'),
  ('have no trouble - ing', NULL, 'Không có khó khăn làm việc gì', 'I have no trouble finding a job — Tôi không có khó khăn khi tìm 1 công việc'),
  ('impact of A on B', '/ɪmˈpækt/', 'Ảnh hưởng của A đến B', 'Her father''s death impacted greatly on her — childhood years. — Cái chết của bố cô ấy ảnh hưởng lớn tời — những năm tháng tuổi thơ của cô ấy'),
  ('inaugurate', '/ɪˈnɔːɡjəreɪt/', 'Khai mạc, khánh thành', 'The new theatre was inaugurated by the — mayor. — Nhà hát mới được khai mạc bởi ngài thị — trưởng'),
  ('in terms of', '/ɪn tɜːmz əv/', 'Về vấn đề, khía cạnh', 'The job is great in terms of salary, but it — has its disadvantages. — Công việc này rất tốt xét về lương nhưng — nó có những bất lợi'),
  ('pastry', '/ˈpeɪstri/', 'Bánh ngọt', 'We were offered a selection of pastries — with our tea. — Chúng tôi đưa ra 1 loạt sự lựa chọn bánh — ngọt với trà'),
  ('problematic', '/ prɑːbləˈmætɪkl/', 'Không chắc, mơ hồ, khó đối mặt', 'Social interactions are really problematic — with a lot of children. — Giao tiếp xã hội trở nên khó khăn với — nhiều trẻ em'),
  ('replicate', '/ˈreplɪkeɪt/', 'Sao chép', 'Researchers tried many times to replicate — the original experiment — Các nhà khoa học đã thử nhiều lần để — sao chép lại thí nghiệm đầu tiên'),
  ('road congestion', NULL, 'Tắc đường', 'The road congestion in the city gets — worse during the summer. — Ùn tắc đường ở thành phố tệ hơn trong — mùa hè'),
  ('spokesperson', '/ˈspoʊkspɜːrsn/', 'Phát ngôn viên', 'A spokesperson for the airline said that — flights would run as scheduled. — Phát ngôn viên của hãng bay nói các — chuyến bay vẫn chạy như lịch'),
  ('squat', '/skwɑːt/', 'Ngồi xổm', 'She squatted on the ground and warmed — her hands by the fire. — Cô ấy ngồi xổm dưới nền và hơ ấm bàn — tay bằng lửa'),
  ('tenant', '/ˈtenənt/', 'Người thuê (nhà, đất)', 'The decorating was done by a previous — tenant. — Phần trang trí được làm bởi người thuê — trước'),
  ('trial period', NULL, 'Thời gian thử nghiệm', 'They''ve employed her for a three-month — trial period — Họ vừa thuê cô ấy 3 tháng thử việc'),
  ('unbearable', '/ʌnˈberəbl/', 'Khó chịu, không thể chịu nổi', 'The atmosphere at work at the moment is — almost unbearable. — Không khí ở chỗ làm tại lúc này gần như — không thể chịu nổi'),
  ('undertake', '/ ʌndərˈteɪk/', 'Bắt đầu làm gì', 'Students are required to undertake simple — experiments. — Các sinh viên được yêu cầu bắt đầu — những thí nghiệm đơn giản — 2. The new model of the car offers the — utmost in power and performance. — Mẫu xe mới đưa ra sự tối đa về năng — lượng và hiệu suất máy'),
  ('utmost', '/ˈʌtmoʊst/', 'Cực điểm', '1. You should study this document with — the utmost care. — Bạn nên học tài liệu này với sự cẩn thận — tối đa'),
  ('widen', '/ˈwaɪdn/', 'Mở rộng', 'They may have to widen the road to cope — with the increase in traffic. — Họ có thể mở rộng con đường để đối phó — với sự tăng lên của phương tiện')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 01', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 01' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('absorb', '/əbˈsɔːb/', 'Hút, hút thu (nước).', 'Dry sand can absorb water very quickly.'),
  ('accent', '/ˈæksent/', 'Trọng âm.', 'The accent fell on the second word.'),
  ('accompany', '/əˈkʌmpəni/', 'Đi theo, đi cùng, đi kèm, đồng hành.', 'Please accompany me to the station.'),
  ('accuracy', '/ˈækjərəsi/', 'Sự đúng đắn, sự chính xác; độ chính xác.', 'We must check the accuracy of these figures.'),
  ('accuse', '/əˈkjuːz/', 'Cáo buộc, buộc tội, kết tội; tố cáo.', 'Did you accuse him of stealing the money?'),
  ('adapt', '/əˈdæpt/', 'Tra vào, lắp vào.', 'You can adapt the old chair to your room.'),
  ('addiction', '/əˈdɪkʃn/', 'Thói nghiện.', 'He fought a gaming addiction for years.'),
  ('adjust', '/əˈdʒʌst/', 'Sửa lại cho đúng, điều chỉnh.', 'I need to adjust my watch every morning.'),
  ('agency', '/ˈeɪdʒənsi/', 'Tác dụng, lực.', 'His words had a quiet agency in the room.'),
  ('agriculture', '/ˈæɡrɪkʌltʃə(r)/', 'Nông nghiệp.', 'Agriculture supports many rural families.'),
  ('aid', '/eɪd/', 'Sự giúp đỡ, sự cứu giúp, sự viện trợ.', 'She asked for aid during the storm.'),
  ('alter', '/ˈɔːltə(r)/', 'Thay đổi, biến đổi, đổi.', 'We need to alter the plan for better results.'),
  ('ambulance', '/ˈæmbjələns/', 'Xe cứu thương, xe cấp cứu.', 'The ambulance arrived in five minutes.'),
  ('ancestor', '/ˈænsestə(r)/', 'Ông bà, tổ tiên.', 'My ancestor crossed the ocean many years ago.'),
  ('anger', '/ˈæŋɡə(r)/', 'Sự tức giận, sự giận dữ; mối giận.', 'He spoke with great anger during the meeting.'),
  ('anxiety', '/æŋˈzaɪəti/', 'lo âu, căng thẳng', 'The thought of going to the dentist filled him with anxiety.'),
  ('apology', '/əˈpɒlədʒi/', 'Lời biện bạch, lời biện giải.', 'She accepted his apology with a nod.'),
  ('approval', '/əˈpruːvl/', 'Sự tán thành, sự đồng ý, sự chấp thuận.', 'She nodded in approval of my creative idea.'),
  ('arise', '/əˈraɪz/', 'Xuất hiện, nảy sinh ra, xảy ra.', 'Problems arise when people stop listening.'),
  ('arrow', '/ˈærəʊ/', 'Tên, mũi tên.', 'An arrow pointed to the door.'),
  ('assign', '/əˈsaɪn/', 'Người được quyền thừa hưởng (tài sản, quyền lợi).', 'The house passed to the assign after the will.'),
  ('attempt', '/əˈtempt/', 'Sự cố gắng, sự thử.', 'She made an attempt at climbing the hill.'),
  ('auction', '/ˈɔːkʃn/', 'Sự bán đấu giá.', 'They decided to put the old car up for auction.'),
  ('awareness', '/əˈweənəs/', 'Nhận thức.', 'Awareness of safety helps prevent many accidents.'),
  ('bacteria', '/bækˈtɪəriə/', 'Vi khuẩn.', 'Bacteria can grow quickly in warm milk.'),
  ('badge', '/bædʒ/', 'Huy hiệu, phù hiệu; quân hàm, lon.', 'His badge opened the office gate.'),
  ('balloon', '/bəˈluːn/', 'Khí cầu, quả bóng.', 'A colorful balloon floated high in the sky.'),
  ('beat', '/biːt/', 'Sự đập; tiếng đập.', 'I can hear the steady beat of a drum.'),
  ('beg', '/beɡ/', 'Ăn xin, xin.', 'The hungry man had to beg for a meal.'),
  ('bias', '/ˈbaɪəs/', 'Độ xiên, dốc, nghiêng.', 'Her bias toward tall trees was clear.'),
  ('bid', '/bɪd/', 'Sự đặt giá, sự trả giá (trong một cuộc bán đấu giá).', 'Her bid was the highest at the auction.'),
  ('blame', '/bleɪm/', 'Sự khiển trách; lời trách mắng.', 'You should take the blame for this mistake.'),
  ('blow', '/bləʊ/', 'Cú đánh đòn.', 'He dealt a heavy blow to the wooden door.'),
  ('bond', '/bɒnd/', 'Dây đai, dây buộc; mối quan hệ, mối ràng buộc.', 'Strong family bonds help children feel safe.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 02', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 02' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('boost', '/buːst/', 'Sự quảng cáo rùm beng (cho ai).', 'The new store got a boost from ads.'),
  ('breast', '/brest/', 'Ngực.', 'The breast played a key role.'),
  ('broadcast', '/ˈbrɔːdkɑːst/', 'Được tung ra khắp nơi; được gieo rắc (hạt giống...).', 'Broadcast seeds across the field evenly.'),
  ('bug', '/bʌɡ/', 'Con bọ.', 'The bug was useful in class.'),
  ('bullet', '/ˈbʊlɪt/', 'Đạn (súng trường, súng lục).', 'The soldier found a single bullet in the sand.'),
  ('bunch', '/bʌntʃ/', 'Búi, chùm, bó, cụm, buồng.', 'I bought a large bunch of grapes.'),
  ('burn', '/bɜːn/', 'Đốt cháy, tạo ra phản ứng hóa học giữa vật thể và ôxy trong không khí (thường kèm theo việc sinh ra lửa)', 'The wood will burn if you light it.'),
  ('bush', '/bʊʃ/', 'Bụi cây, bụi rậm.', 'A bush blocked the narrow path.'),
  ('cabin', '/ˈkæbɪn/', 'Cabin, buồng ngủ (ở tàu thuỷ, máy bay).', 'The cabin was small but cozy.'),
  ('calculate', '/ˈkælkjuleɪt/', 'Tính, tính toán.', 'Please calculate the total before you pay.'),
  ('canal', '/kəˈnæl/', 'Kênh, sông đào.', 'The canal carried boats through the city.'),
  ('capture', '/ˈkæptʃə(r)/', 'Sự bắt giữ, sự bị bắt.', 'The capture of the thief was quick.'),
  ('cast', '/kɑːst/', 'Sự quăng, sự ném (lưới...); sự thả (neo...); sự gieo (súc sắc...).', 'The cast landed far from shore.'),
  ('catch', '/kætʃ/', 'Sự bắt, sự nắm lấy; cái bắt, cái vồ, cái chộp.', 'He is considered a very good catch for her.'),
  ('cave', '/keɪv/', 'Hang lớn, động.', 'We hid in a cave during rain.'),
  ('cell', '/sel/', 'Phòng nhỏ.', 'He slept in a small cell.'),
  ('certainty', '/ˈsɜːtənti/', 'Điều chắc chắn.', 'It is a certainty that the sun will rise.'),
  ('certificate', '/səˈtɪfɪkət/', 'Giấy chứng nhận; bằng.', 'She received her birth certificate yesterday morning.'),
  ('chairman', '/ˈtʃeəmən/', 'Chủ tịch; người chủ toạ (buổi họp).', 'The chairman opened the meeting on time.'),
  ('chase', '/tʃeɪs/', 'Sự theo đuổi, sự đuổi theo, sự săn đuổi.', 'The police were in chase of the thief.'),
  ('cheek', '/tʃiːk/', 'Má.', 'She has a rosy cheek from the cold weather.'),
  ('cheer', '/tʃɪə(r)/', 'Sự vui vẻ, sự khoái trá.', 'Her cheer filled the room with warmth.'),
  ('choir', '/ˈkwaɪə(r)/', 'Đội hợp xướng, đội hợp ca (của nhà thờ).', 'The choir sang softly in the hall.'),
  ('chop', '/tʃɒp/', 'Chap.', 'He gave the wood a chop.'),
  ('circuit', '/ˈsɜːkɪt/', 'Chu vi, đường vòng quanh.', 'The runners completed one full circuit of the track.'),
  ('citizen', '/ˈsɪtɪzn/', 'Người dân thành thị.', 'The citizen paid taxes on time.'),
  ('civilization', '/ˌsɪvələˈzeɪʃən/', 'Sự làm cho văn minh, sự khai hoá.', 'Trade helped the civilization grow quickly.'),
  ('clarify', '/ˈklærəfaɪ/', 'Lọc, gạn.', 'Please clarify the rules before the game starts.'),
  ('classify', '/ˈklæsɪfaɪ/', 'Phân loại.', 'We classify these animals by size and shape.'),
  ('clerk', '/klɑːk/', 'Người thư ký.', 'The bank clerk helped me open a new account.'),
  ('cliff', '/klɪf/', 'Vách đá (nhô ra biển).', 'The cliff dropped into the sea.'),
  ('clinic', '/ˈklɪnɪk/', 'Bệnh viện thực hành.', 'She visited the clinic for a checkup.'),
  ('clip', '/klɪp/', 'Cái ghim, cái cặp, cái kẹp.', 'Can you give me a paper clip for this folder?'),
  ('coincidence', '/kəʊˈɪnsɪdəns/', 'Sự trùng khớp, sự trùng nhau.', 'It was a strange coincidence to meet there.'),
  ('collapse', '/kəˈlæps/', 'Đổ, sập, sụp, đổ sập.', 'The old shelf began to collapse.'),
  ('collector', '/kəˈlektə(r)/', 'Người thu thập, người sưu tầm; người thu (thuế, tiền... ).', 'The collector sorted stamps by country.'),
  ('colony', '/ˈkɒləni/', 'Thuộc địa.', 'The colony lived near the river.'),
  ('combination', '/ˌkɒmbɪˈneɪʃn/', 'Sự kết hợp, sự phối hợp.', 'I love this combination of colors for my room.'),
  ('command', '/kəˈmɑːnd/', 'Lệnh, mệnh lệnh.', 'The general gave a clear command to his soldiers.'),
  ('commander', '/kəˈmɑːndə(r)/', 'Người điều khiển, người cầm đầu người chỉ huy, sĩ quan chỉ huy.', 'The commander gave a clear order to his team.'),
  ('commission', '/kəˈmɪʃn/', 'Lệnh, mệnh lệnh.', 'The captain read the commission aloud.'),
  ('component', '/kəmˈpəʊnənt/', 'Hợp thành, cấu thành.', 'Each component of the machine must work perfectly.'),
  ('compose', '/kəmˈpəʊz/', 'Soạn, sáng tác, làm.', 'The artist will compose a beautiful piece of music.'),
  ('composer', '/kəmˈpəʊzə(r)/', 'Người soạn nhạc.', 'The composer wrote a gentle song for sleep.'),
  ('compound', '/ˈkɒmpaʊnd/', 'Hợp chất.', 'Water is an important organic compound for life.'),
  ('comprise', '/kəmˈpraɪz/', 'Gồm có, bao gồm.', 'The meal comprises soup, rice, and fruit.'),
  ('concentration', '/ˌkɒnsnˈtreɪʃn/', 'Sự tập trung; nơi tập trung.', 'He has a great power of concentration during study.'),
  ('concept', '/ˈkɒnsept/', 'Khái niệm, quan niệm.', 'The concept was easy for the class to understand.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 03', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 03' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('confess', '/kənˈfes/', 'Thú tội, thú nhận.', 'You must confess your mistake to the teacher.'),
  ('conflict', '/ˈkɒnflɪkt/', 'Sự xung đột, sự tranh giành, sự va chạm.', 'Their personal goals are in constant conflict with each other.'),
  ('conservation', '/ˌkɒnsəˈveɪʃn/', 'Sự giữ gìn, sự duy trì, sự bảo tồn, sự bảo toàn.', 'The conservation law for charge explains why the insulated sphere retains its net charge, illustrating conservation.'),
  ('consideration', '/kənˌsɪdəˈreɪʃn/', 'Sự cân nhắc, sự suy xét, sự nghiên cứu, sự suy nghĩ.', 'Your proposal is currently under consideration by the board.'),
  ('conspiracy', '/kənˈspɪrəsi/', 'Âm mưu.', 'The police discovered they were in the conspiracy together.'),
  ('consultant', '/kənˈsʌltənt/', 'Người hỏi ý kiến.', 'A consultant gave us useful advice.'),
  ('consumption', '/kənˈsʌmpʃn/', 'Sự tiêu thụ, sự tiêu dùng (hàng hoá, điện, than, nước... ).', 'We need to reduce our home consumption of electricity.'),
  ('contest', '/ˈkɒntest/', 'Cuộc tranh luận, cuộc tranh cãi.', 'The truth of the matter is beyond contest.'),
  ('contribution', '/ˌkɒntrɪˈbjuːʃn/', 'Sự đóng góp, sự góp phần; phần đóng góp, phần gánh vác.', 'Her contribution to the project was very important.'),
  ('controversy', '/ˈkɒntrəvɜːsi/', 'tranh cãi; cuộc tranh luận', 'There''s a controversy about whether cars should be allowed to drive in this part of the city.'),
  ('convenience', '/kənˈviːniəns/', 'Sự tiện lợi, sự thuận lợi; sự thích hợp.', 'The new mall offers great convenience for shoppers.'),
  ('convert', '/kənˈvɜːt/', 'Người cải đạo, người thay đổi tín ngưỡng; người theo đạo (nguyện không theo đạo nào).', 'A convert may need time to learn new customs.'),
  ('convey', '/kənˈveɪ/', 'Chở, chuyên chở, vận chuyển.', 'They convey fresh fruit to the market.'),
  ('cope', '/kəʊp/', 'Áo lễ.', 'The bishop wore a cope for the service.'),
  ('corporation', '/ˌkɔːpəˈreɪʃn/', 'Công ty cổ phần, tập đoàn.', 'The corporation opened a new office downtown.'),
  ('corridor', '/ˈkɒrɪdɔː(r)/', 'Hành lang (nhà, toa xe lửa).', 'The corridor was quiet after class.'),
  ('county', '/ˈkɑʊnti/', 'Hạt, tỉnh (đơn vị hành chính lớn nhất của Anh).', 'They live in a quiet counti near the sea.'),
  ('courage', '/ˈkʌrɪdʒ/', 'Sự can đảm, sự dũng cảm, dũng khí.', 'You must keep up your courage now.'),
  ('coverage', '/ˈkʌvərɪdʒ/', 'Vùng được gộp vào; số lượng được gôm ào.', 'The new coverage reached every town in the area.'),
  ('crack', '/kræk/', 'Cừ, xuất sắc.', 'He used a crack oar for rowing.'),
  ('craft', '/krɑːft/', 'Nghề, nghề thủ công.', 'Her craft is making wooden toys.'),
  ('creation', '/kriˈeɪʃn/', 'Sự tạo thành, sự sáng tạo (thế giới); sự sáng tác.', 'The creation of art requires great skill.'),
  ('creativity', '/ˌkriːeɪˈtɪvəti/', 'sự sáng tạo; tính sáng tạo', 'The movie was filled with creativity and imagination.'),
  ('creature', '/ˈkriːtʃə(r)/', 'Sinh vật, loài vật.', 'Every creature needs food and water.'),
  ('crisis', '/ˈkraɪsɪs/', 'Sự khủng hoảng; cơn khủng hoảng.', 'The country is facing a serious economic crisis.'),
  ('criterion', '/kraɪˈtɪəriən/', 'Tiêu chuẩn.', 'Honesty was her main criterion.'),
  ('criticize', '/ˈkrɪtəˌsɑɪz/', 'Phê bình, phê phán, bình phẩm, chỉ trích.', 'They criticize the plan at every meeting.'),
  ('cruise', '/kruːz/', 'Cuộc đi chơi biển (bằng tàu thuỷ).', 'We booked a cruise for next summer.'),
  ('cry', '/kraɪ/', 'Tiếng kêu, tiêng la, tiếng hò hét, tiếng hò reo (vì đau đớn, sợ, mừng rỡ... ).', 'She let out a loud cry for help.'),
  ('cue', '/kjuː/', 'Vĩ bạch (tiếng cuối cùng của một diễn viên dùng để nhắc diễn viên khác nói, làm động tác hoặc ra sân khấu).', 'The actor missed his cue on stage.'),
  ('cure', '/kjʊə(r)/', 'Cách chữa bệnh, cách điều trị; việc chữa bệnh, việc điều trị; đợt chữa bệnh (bằng cách ăn uống cái gì... liên tục trong một thời gian).', 'His cure took six weeks to work.'),
  ('curriculum', '/kəˈrɪkjələm/', 'Chương trình giảng dạy.', 'The new curriculum includes more writing practice.'),
  ('curve', '/ˈkɜːv/', 'Đường cong, đường vòng, chỗ quanh co.', 'The road follows a long curve toward the sea.'),
  ('dare', '/deə(r)/', 'Sự dám làm.', 'It takes dare to start a new life.'),
  ('darkness', '/ˈdɑːknəs/', 'Bóng tối, cảnh tối tăm.', 'The darkness made the road hard to follow.'),
  ('database', '/ˈdeɪtəbeɪs/', 'Trong khoa học máy tính. Cơ sở dữ liệu.', 'A database stores all the customer information.'),
  ('dealer', '/ˈdiːlə(r)/', 'Người buôn bán.', 'She is a dealer of rare and antique books.'),
  ('debate', '/dɪˈbeɪt/', 'Cuộc tranh luận, cuộc thảo luận, cuộc tranh cãi.', 'The class held a debate about homework.'),
  ('deck', '/ˈdɛk/', 'Boong tàu, sàn tàu.', 'The sailors stood on the deck of the ship.'),
  ('declare', '/dɪˈkleə(r)/', 'Tuyên bố.', 'The king decided to declare war on them.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 04', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 04' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('decrease', '/dɪˈkriːs/', 'Sự giảm đi, sự giảm sút.', 'There was a sharp decrease in the population.'),
  ('defeat', '/dɪˈfiːt/', 'Sự thất bại (của một kế hoạch... ); sự tiêu tan (hy vọng... ).', 'The plan ended in defeat after many delays.'),
  ('defence', '/dɪˈfens/', 'Cái để bảo vệ, vật để chống đỡ, vật để chặn lại.', 'A fence can serve as a defence for the yard.'),
  ('defend', '/dɪˈfend/', 'Che chở, bảo vệ, phòng thủ, chống giữ.', 'Soldiers must defend their country from any attack.'),
  ('defender', '/dɪˈfendə(r)/', 'Người che chở, người bảo vệ.', 'The defender blocked the goal in time.'),
  ('delight', '/dɪˈlaɪt/', 'Sự vui thích, sự vui sướng.', 'The beautiful garden gives great delight to us.'),
  ('democracy', '/dɪˈmɒkrəsi/', 'Nền dân chủ, chế độ dân chủ.', 'A democracy helped the team.'),
  ('demonstration', '/ˌdemənˈstreɪʃn/', 'Sự thể hiện, sự biểu hiện.', 'She gave a demonstration of her new dance moves.'),
  ('deny', '/dɪˈnaɪ/', 'Từ chối, phản đối, phủ nhận.', 'You must deny him access to your private room.'),
  ('deposit', '/dɪˈpɒzɪt/', 'Vật gửi, tiền gửi.', 'There is a large deposit in my bank account.'),
  ('depression', '/dɪˈpreʃn/', 'Chỗ lõm, chỗ đất lún, chỗ sụt xuống.', 'A small depression in the road caught the water.'),
  ('depth', '/depθ/', 'Chiều sâu, bề sâu, độ sâu; độ dày.', 'The river has a great depth near the waterfall.'),
  ('derive', '/dɪˈraɪv/', 'Nhận được từ, lấy được từ, tìm thấy nguồn gốc từ.', 'They derive profit from selling these goods.'),
  ('deserve', '/dɪˈzɜːv/', 'Đáng, xứng đáng.', 'You deserve a reward for your hard work.'),
  ('destruction', '/dɪˈstrʌkʃn/', 'Sự phá hoại, sự phá huỷ, sự tiêu diệt, sự diệt tận; tình trạng bị tàn phá, tình trạng bị tiêu diệt.', 'The destruction of the old bridge took weeks.'),
  ('determination', '/dɪˌtɜːmɪˈneɪʃn/', 'Sự xác định, sự định rõ.', 'Careful determination helped her finish early.'),
  ('devote', '/dɪˈvəʊt/', 'Hiến dâng, dành hết cho.', 'She decided to devote her life to helping others.'),
  ('differ', '/ˈdɪfə(r)/', '+ from) khác, không giống.', 'My opinions differ from yours on this topic.'),
  ('dig', '/dɪɡ/', 'Sự đào, sự bới, sự xới, sự cuốc (đất).', 'The dig took all afternoon.'),
  ('disability', '/ˌdɪsəˈbɪləti/', 'khuyết tật; sự mất khả năng', 'The word disability is used in English.'),
  ('disagreement', '/ˌdɪsəˈɡriːmənt/', 'Sự khác nhau, sự không giống nhau.', 'There is a disagreement about the time.'),
  ('disappointment', '/ˌdɪsəˈpɔɪntmənt/', 'Sự chán ngán, sự thất vọng.', 'Her disappointment showed in her face.'),
  ('disc', '/dɪsk/', 'Đĩa.', 'The disc was important at work.'),
  ('discipline', '/ˈdɪsəplɪn/', 'Kỷ luật.', 'The soldiers lived under strict discipline every day.'),
  ('discourage', '/dɪsˈkʌrɪdʒ/', 'Làm mất hết can đảm, làm chán nản, làm ngã lòng, làm nản lòng.', 'Long delays discourage new students from continuing.'),
  ('dismiss', '/dɪsˈmɪs/', 'Giải tán (đám đông tụ tập, quân đội... ).', 'The general decided to dismiss the soldiers.'),
  ('disorder', '/dɪsˈɔːdə(r)/', 'Rối loạn, bệnh.', 'The disorder made her tired and weak.'),
  ('distract', '/dɪˈstrækt/', 'làm sao lãng, làm lãng đi, làm lãng trí.', 'Music can distract you from your worries.'),
  ('distribution', '/ˌdɪstrɪˈbjuːʃn/', 'Sự phân bổ hay sự phân bố, sự phân phối, sự phân phát.', 'The distribution of books was fast and fair.'),
  ('district', '/ˈdɪstrɪkt/', 'quận; huyện; khu vực', 'Roppongi and Kabukicho are Tokyo''s main entertainment districts.'),
  ('dive', '/daɪv/', 'Sự nhảy lao đầu xuống (nước... ); sự lặn.', 'She took a dive into the cool pool.'),
  ('diversity', '/daɪˈvɜːsəti/', 'đa dạng', 'Racial diversity is very low in Japan and very high in Toronto.'),
  ('division', '/dɪˈvɪʒn/', 'Sự chia; sự phân chia.', 'The division of labor makes the factory efficient.'),
  ('divorce', '/dɪˈvɔːs/', 'Sự ly dị.', 'Their divorce was final last winter.'),
  ('dot', '/dɒt/', 'Của hồi môn.', 'She received a small dot as a gift.'),
  ('drag', '/dræɡ/', 'Cái bừa lớn, cái bừa nặng.', 'The drag left deep lines in the soil.'),
  ('drought', '/draʊt/', 'Hạn hán.', 'The drought dried the river and fields.'),
  ('dump', '/dʌmp/', 'Vật ngắn bè bè, người lùn bè bè.', 'The dump was near the river road.'),
  ('economics', '/ˌiːkəˈnɒmɪks/', 'Khoa kinh tế chính trị.', 'Economics can explain why prices rise.'),
  ('economist', '/ɪˈkɒnəmɪst/', 'Nhà kinh tế học.', 'An economist explained the market trend.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 05', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 05' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('edition', '/ɪˈdɪʃn/', 'Loại sách in ra loại sách xuất bản.', 'I bought the latest edition of the novel.'),
  ('elbow', '/ˈelbəʊ/', 'Khuỷu tay; khuỷu tay áo.', 'He rested his elbow on the desk.'),
  ('elect', '/ɪˈlekt/', 'Chọn lọc.', 'We chose the elect group for help.'),
  ('electronics', '/ɪˌlekˈtrɒnɪks/', 'Điện tử học.', 'The electronics in the recorder convert the analogue signal from the temperature sensor into digital values.'),
  ('embrace', '/ɪmˈbreɪs/', 'Sự ôm, cái ôm.', 'Their embrace lasted a long time.'),
  ('emerge', '/iˈmɜːdʒ/', 'Nổi lên, hiện ra, lòi ra.', 'When the rays emerge from a rectangular block, each emergent ray runs parallel to its incoming path.'),
  ('emission', '/iˈmɪʃn/', 'Sự phát ra (ánh sáng, nhiệt... ), sự bốc ra, sự toả ra (mùi vị, hơi... ).', 'A blackened surface can radiate more strongly at the same temperature because its emissivity gives a higher rate of emission of radiation.'),
  ('emphasis', '/ˈemfəsɪs/', 'Sự nhấn mạnh; (ngôn ngữ học) sự nhấn giọng.', 'The speaker used emphasis on the main word.'),
  ('empire', '/ˈempaɪə(r)/', 'Đế quốc; đế chế.', 'The empire grew across the sea.'),
  ('enable', '/ɪˈneɪbl/', 'Làm cho có thể (làm gì), làm cho có khả năng (làm gì).', 'This ape can enable faster learning at home.'),
  ('encounter', '/ɪnˈkaʊntə(r)/', 'Sự gặp gỡ, sự bắt gặp; sự gặp phải; cuộc gặp gỡ.', 'Our first encounter was in a busy came.'),
  ('enquiry', '/ɪnˈkwaɪəri/', 'Sự điều tra, sự thẩm tra; sự thẩm vấn, sự hỏi.', 'The police opened an enquyry into the case.'),
  ('entrepreneur', '/ˌɒntrəprəˈnɜː(r)/', 'Chủ doanh nghiệp, nhà thầu, chủ xí nghiệp', 'The entrepreneur opened a small came.'),
  ('equip', '/ɪˈkwɪp/', 'trang bị; cung cấp thiết bị', 'We equipped the buses with blankets and pillows and high-teach stereo headphones and telephones.'),
  ('era', '/ˈɪərə/', 'Thời đại, kỷ nguyên.', 'The Christian era began a long time ago.'),
  ('erupt', '/ɪˈrʌpt/', 'Phun (núi lửa).', 'The volcano began to erupt at dawn.'),
  ('estate', '/ɪˈsteɪt/', 'Tài sản, di sản.', 'She left a large estate to her children.'),
  ('ethic', '/ˈeθɪk/', 'Đạo đức, (thuộc) luân thường đạo lý, (thuộc) luân lý.', 'She made an ethic choice to tell the truth.'),
  ('evaluation', '/ɪˌvæljuˈeɪʃn/', 'Sự ước lượng.', 'Our conclusion was that the wire obeyed Ohm''s law, and the evaluation identified heating as the main limitation.'),
  ('evolution', '/ˌiːvəˈluːʃn/', 'Sự tiến triển (tình hình... ).', 'The town''s evolution was slow but steady.'),
  ('evolve', '/iˈvɒlv/', 'Mở ra ((nghĩa đen) & (nghĩa bóng)).', 'The lesson helped the idea evolve clearly.'),
  ('examination', '/ɪɡˌzæmɪˈneɪʃn/', 'Sự khám xét kỹ, sự xem xét kỹ, sự thẩm tra, sự khảo sát, sự nghiên cứu.', 'The examination took an hour.'),
  ('exception', '/ɪkˈsepʃn/', 'Sự trừ ra, sự loại ra.', 'Everyone joined with the exception of him.'),
  ('exclude', '/ɪkˈskluːd/', 'Không cho (ai... ) vào (một nơi nào... ); không cho (ai... ) hưởng (quyền... ).', 'The club may exclude visitors without tickets.'),
  ('excuse', '/ɪkˈskjuːs/', 'Lời xin lỗi; lý do để xin lỗi.', 'She gave a polite excuse for leaving early.'),
  ('existence', '/ɪɡˈzɪstəns/', 'Sự tồn tại, sự sống, sự sống còn; cuộc sống.', 'We must ensure our existence in this harsh world.'),
  ('expansion', '/ɪkˈspænʃn/', 'Sự mở rộng, sự bành trướng, sự phát triển, sự phồng ra; phần mở rộng.', 'The company''s expansion brought new jobs.'),
  ('expectation', '/ˌekspekˈteɪʃn/', 'Sự mong chờ, sự chờ đợi, sự ngóng chờ, sự trông mong.', 'Her expectation was a quiet weekend.'),
  ('exploit', '/ɪkˈsplɔɪt/', 'Kỳ công; thành tích chói lọi.', 'Finishing the puzzle was his finest exploit.'),
  ('exploration', '/ˌekspləˈreɪʃn/', 'Sự thăm dò, sự thám hiểm.', 'Their exploration of the cave took hours.'),
  ('extent', '/ɪkˈstent/', 'Khoảng rộng.', 'The forest covers a vast extent of land.'),
  ('extract', '/ˈekstrækt/', 'Đoạn trích.', 'I read a short extract from the book.'),
  ('fabric', '/ˈfæbrɪk/', 'Công trình xây dựng.', 'The fabric of the bridge needed repairs.'),
  ('faith', '/feɪθ/', 'Sự tin tưởng, sự tin cậy.', 'She has great faith in her new business.'),
  ('fame', '/feɪm/', 'Tiếng tăm, danh tiếng, danh thơm, tên tuổi.', 'The young singer began to win fame quickly.'),
  ('fantasy', '/ˈfæntəsi/', 'Kỳ ảo.', 'The film ended with a quiet fantasi.'),
  ('fault', '/fɔːlt/', 'Sự thiếu sót; khuyết điểm.', 'Everyone has a fault they should improve.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 06', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 06' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('feather', '/ˈfeðə(r)/', 'Lông vũ, lông (chim).', 'A feather drifted down from the bird.'),
  ('feed', '/fiːd/', 'Cho ăn (người, súc vật).', 'I need to feed my cat every morning.'),
  ('feedback', '/ˈfiːdbæk/', 'Sự nối tiếp.', 'We need feedback before we finish the design.'),
  ('feel', '/fiːl/', 'Sự sờ mó.', 'This silk is very soft to the feel.'),
  ('fever', '/ˈfiːvə(r)/', 'Cơn sốt.', 'She had a fever all night.'),
  ('finance', '/ˈfaɪnæns/', 'Tài chính, sở quản lý tài chính.', 'She works in the finance department of the bank.'),
  ('finding', '/ˈfaɪndɪŋ/', 'Sự tìm ra, sự khám phá; sự phát hiện; sự phát minh.', 'The finding surprised everyone in the lab.'),
  ('firefighter', '/ˈfaɪəfaɪtə(r)/', 'Lính chữa cháy.', 'The firefighter helped carry the child outside.'),
  ('firework', '/ˈfaɪəwɜːk/', '(fireworks) cơn giận bùng phát hay sự thể hiện kỹ năng tuyệt vời hay tình trạng có rất nhiều năng lượng.', 'She saw the firework yesterday.'),
  ('flame', '/fleɪm/', 'Ngọn lửa.', 'A small flame danced on the candle.'),
  ('flavour', '/ˈfleɪvə(r)/', 'Vị ngon, mùi thơm; mùi vị.', 'This ice cream has a very sweet flavour.'),
  ('float', '/fləʊt/', 'Cái phao; phao cứu đắm.', 'The float kept the child safe in the pool.'),
  ('fool', '/fuːl/', 'Món hoa quả nấu (trộn với sữa kem... ).', 'She made a sweet fool with fruit and cream.'),
  ('forbid', '/fəˈbɪd/', 'Cấm, ngăn cấm.', 'The law will forbid people from smoking here.'),
  ('forgive', '/fəˈɡɪv/', 'Tha, tha thứ.', 'Can you forgive me for my late arrival?'),
  ('format', '/ˈfɔːmæt/', 'Tạo ra hay sửa đổi định dạng của tài liệu', 'He learned to format the tool.'),
  ('formation', '/fɔːˈmeɪʃn/', 'Sự hình thành, sự tạo thành, sự lập nên.', 'The formation of clouds happened very quickly.'),
  ('fortune', '/ˈfɔːtʃuːn/', 'Vận may; sự may mắn.', 'She had great fortune on her side today.'),
  ('forum', '/ˈfɔːrəm/', 'Diễn đàn ((nghĩa đen) & (nghĩa bóng)).', 'The forum sounded clear during the online meeting.'),
  ('fossil', '/ˈfɒsl/', 'Hoá đá, hoá thạch.', 'The museum displays an ancient fossil of a fish.'),
  ('found', '/faʊnd/', 'tìm thấy (quá khứ của find); thành lập', 'They founded the company in 2003.'),
  ('foundation', '/faʊnˈdeɪʃn/', 'Sự thành lập, sự sáng lập, sự thiết lập.', 'The foundation of the club began in spring.'),
  ('founder', '/ˈfaʊndə(r)/', 'Thợ đúc (gang... ).', 'The founder made the metal parts.'),
  ('fraction', '/ˈfrækʃn/', 'Phân số.', 'Only a fraction of the cake remained.'),
  ('fragment', '/ˈfræɡmənt/', 'Mảnh, mảnh vỡ.', 'A glass fragment lay on the floor.'),
  ('framework', '/ˈfreɪmwɜːk/', 'Sườn (nhà, tàu... ); khung (máy).', 'The builder checked the framework before adding walls.'),
  ('fraud', '/frɔːd/', 'Sự gian lận, sự gian trá; sự lừa lọc, sự lừa gạt.', 'He lost his savings to a clever fraud.'),
  ('freedom', '/ˈfriːdəm/', 'Sự tự do; nền tự do.', 'People around the world fight for freedom.'),
  ('frequency', '/ˈfriːkwənsi/', 'Tính thường xuyên, tính thường hay xảy ra.', 'Scientists study the frequency of earthquakes in this region.'),
  ('fulfil', '/fʊlˈfɪl/', 'Thực hiện, hoàn thành, làm trọn (nhiệm vụ... ).', 'You must fulfil your duties at work.'),
  ('gain', '/ɡeɪn/', 'Lợi, lời; lợi lộc; lợi ích.', 'His love of gain led to many problems.'),
  ('gaming', '/ˈɡeɪmɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của game.', 'He is gaming with friends tonight.'),
  ('gang', '/ɡæŋ/', 'Đoàn, tốp, toán, kíp.', 'A gang of workmen finished the house early.'),
  ('gender', '/ˈdʒendə(r)/', 'Giới tính.', 'The company does not care about your gender.'),
  ('gene', '/dʒiːn/', 'Gen.', 'The gene was important at work.'),
  ('genius', '/ˈdʒiːniəs/', 'Thiên tài, thiên tư.', 'The poet was considered a genius of his time.'),
  ('genre', '/ˈʒɒrə/', 'Loại, thể loại.', 'This book is my favorite genre.'),
  ('gig', '/ɡɪɡ/', 'Xe độc mã hai bánh.', 'He rode to town in a small gig.'),
  ('globalization', '/ɡləʊb(ə)lʌɪˈzeɪʃ(ə)n/', 'Xem globalisation', 'The entry globalization points to globalisation.'),
  ('globe', '/ɡləʊb/', 'Quả cầu.', 'The globe shows all the continents clearly.'),
  ('goodness', '/ˈɡʊdnəs/', 'Lòng tốt, tính tốt, lòng hào hiệp.', 'Her goodness showed in every kind act.'),
  ('govern', '/ˈɡʌvn/', 'Cai trị, thống trị, cầm quyền (một nước).', 'Elected leaders govern the city fairly.'),
  ('governor', '/ˈɡʌvənə(r)/', 'Kẻ thống trị.', 'The governor approved the new school plan.'),
  ('grant', '/ɡrɑːnt/', 'Sự cho, sự ban cho, sự cấp cho.', 'The grant helped pay for books.'),
  ('graphics', '/ˈɡræfɪks/', 'Môn đồ họa, môn đồ hình; thiết bị đồ họa/đồ hình.', 'She studied graphics at school last year.'),
  ('greenhouse', '/ˈɡriːnhaʊs/', 'Nhà kính (trồng rau, hoa).', 'Tomatoes grew well in the greenhouse.'),
  ('grocery', '/ˈɡrəʊsəri/', 'Việc buôn bán tạp phẩm.', 'She works in grocery after school.'),
  ('guideline', '/ˈɡaɪdlaɪn/', 'Nguyên tắc chỉ đạo, đường lối chỉ đạo (để vạch ra chính sách... ).', 'Follow the safety guideline carefully.'),
  ('habitat', '/ˈhæbɪtæt/', 'Môi trường sống, nơi sống (của cây cối động vật).', 'This lake is the bird''s habitat.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 07', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 07' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('harbour', '/ˈhɑːbə/', 'Bến tàu, cảng.', 'The ship waited in the harbour overnight.'),
  ('harm', '/hɑːm/', 'Hại, tai hại, tổn hao, thiệt hại.', 'His actions caused serious harm to the local environment.'),
  ('headquarters', '/ˌhedˈkwɔːtəz/', 'Trụ sở.', 'The team met at headquarters before dawn.'),
  ('heal', '/hiːl/', 'Chữa khỏi (bệnh... ), làm lành (vết thương... ).', 'Time will help heal your broken heart soon.'),
  ('healthcare', '/ˈhɛlθkɛər/', 'chăm sóc sức khỏe; y tế', 'The word healthcare is used in English.'),
  ('hearing', '/ˈhɪərɪŋ/', 'Thính giác.', 'The soundproofing reduced street noise before it reached the listener''s eardrum, improving conditions for hearing tests.'),
  ('heaven', '/ˈhevn/', 'Thiên đường, thiên đàng, thiên đình (nghĩa đen & nghĩa bóng).', 'She felt like she was in heaven during vacation.'),
  ('heel', '/hiːl/', 'Gót chân.', 'Sand filled the heel of my shoe.'),
  ('hell', '/hel/', 'Địa ngục, âm ti; nơi tối tăm khổ cực.', 'Working in that hot factory can be a living hell.'),
  ('helmet', '/ˈhelmɪt/', 'Mũ sắt (bộ đội, lính cứu hoả... ).', 'Always wear a helmet when you ride.'),
  ('herb', '/hɜːb/', 'Cỏ, cây thảo, thảo mộc', 'He planted a herb beside the kitchen door.'),
  ('highway', '/ˈhaɪweɪ/', 'Đường cái, quốc lộ.', 'The highway was busy all morning.'),
  ('hip', '/hɪp/', 'Hông.', 'She hurt her hip while running.'),
  ('historian', '/hɪˈstɔːriən/', 'Nhà viết sử, sử gia.', 'The historian wrote a clear account.'),
  ('honesty', '/ˈɒnəsti/', 'sự trung thực; tính thật thà', 'Honesty is an important value. Always make sure to tell the truth, or else people would not trust you.'),
  ('honour', '/ˈɒnə(r)/', 'Danh dự, danh giá, thanh danh.', 'You must keep your word of honour.'),
  ('hook', '/hʊk/', 'Cái móc, cái mác.', 'Hang your coat on the hook.'),
  ('housing', '/ˈhaʊzɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của house.', 'I am housing two kittens in a warm box.'),
  ('humour', '/ˈhjuːmə(r)/', 'Sự hài hước, sự hóm hỉnh.', 'That movie is full of clever humour.'),
  ('hunger', '/ˈhʌŋɡə(r)/', 'Sự đói, tình trạng đói.', 'The stray dog died of hunger today.'),
  ('hunt', '/hʌnt/', 'Cuộc đi săn; sự đi săn.', 'We went on a hunt for fresh mushrooms.'),
  ('hunting', '/ˈhʌntɪŋ/', 'Sự đi săn.', 'Hunting starts early in the cold season.'),
  ('hypothesis', '/haɪˈpɒθəsɪs/', 'Giả thuyết.', 'Our experiment tested the hypothesis that warming the wire raises its resistance, and every observation was recorded in an experimental log.'),
  ('icon', '/ˈaɪkɒn/', 'biểu tượng.', 'The red heart became an icon on the screen.'),
  ('illusion', '/ɪˈluːʒn/', 'Ảo tưởng.', 'He lived under the illusion of eternal wealth.'),
  ('illustrate', '/ˈɪləstreɪt/', 'Minh hoạ, làm rõ ý (bài giảng... bằng tranh, thí dụ... ).', 'The chart illustrates the idea clearly.'),
  ('illustration', '/ˌɪləˈstreɪʃn/', 'Sự minh hoạ.', 'This chart is an illustration of the trend.'),
  ('imagination', '/ɪˌmædʒɪˈneɪʃn/', 'Sức tưởng tượng, trí tưởng tượng; sự tưởng tượng.', 'Her imagination turned the plain room into a castle.'),
  ('immigration', '/ˌɪməˈɡreɪʃən/', 'Sự nhập cư.', 'Immigration changed the city quickly.'),
  ('implement', '/ˈɪmplɪment/', 'Số nhiều) đồ dùng (đồ đạc quần áo... ), dụng cụ, công cụ; phương tiện.', 'The farmer used a heavy implement for farming.'),
  ('implication', '/ˌɪmplɪˈkeɪʃn/', 'Sự lôi kéo vào; sự liên can, sự dính líu; ẩn ý, điều ngụ ý; điều gợi ý.', 'The implication of his words was clear.'),
  ('incentive', '/ɪnˈsentɪv/', 'Khuyến khích, khích lệ; thúc đẩy.', 'A cash bonus is a great incentive for hard work.'),
  ('inch', '/ɪntʃ/', 'Đảo nhỏ (Ê-cốt).', 'The island sits on a tiny inch offshore.'),
  ('incident', '/ˈɪnsɪdənt/', 'Vốn có, vốn gắn liền với, vốn liên quan với.', 'The incident pain was mild but constant.'),
  ('independence', '/ˌɪndɪˈpendəns/', 'Sự độc lập; nền độc lập ((cũng) independency).', 'Freedom and independence matter to many people.'),
  ('index', '/ˈɪndeks/', 'Ngón tay trỏ.', 'He pointed with his index finger at the map.'),
  ('indication', '/ˌɪndɪˈkeɪʃn/', 'Sự chỉ; số chỉ.', 'The sign gave an indication of rain.'),
  ('infection', '/ɪnˈfekʃn/', 'Sự nhiễm, sự làm nhiễm độc, sự làm nhiễm trùng.', 'The cut led to a serious infection.'),
  ('infer', '/ɪnˈfɜː(r)/', 'Suy ra, luận ra; kết luận, đưa đến kết luận.', 'We can infer the answer from the clues.'),
  ('inflation', '/ɪnˈfleɪʃn/', 'Sự bơm phồng, sự thổi phồng; tình trạng được bơm phồng, tình trạng được thổi phồng.', 'Too much inflation made the bag look strange.'),
  ('info', '/ˈɪnfəʊ/', 'Thông tin không chính xác (viết tắt) của informal information.', 'They discussed the info today.'),
  ('inhabitant', '/ɪnˈhæbɪtənt/', 'Người ở, người cư trú, dân cư.', 'Each inhabitant received clean water.'),
  ('inherit', '/ɪnˈherɪt/', 'Hưởng, thừa hưởng, thừa kế.', 'She will inherit the house from her aunt.'),
  ('ink', '/ɪŋk/', 'Mực (để viết, in).', 'Ink spilled across the white page.'),
  ('innovation', '/ˌɪnəˈveɪʃn/', 'Cải tiến, sự đưa vào những cái mới.', 'This innovation made the ape easier to use.'),
  ('input', '/ˈɪnpʊt/', 'Cái cho vào.', 'Please give your input before we decide.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 08', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 08' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('insert', '/ɪnˈsɜːt/', 'Vật lồng vào, vật gài vào.', 'Please add an insert to the magazine.'),
  ('insist', '/ɪnˈsɪst/', 'Cứ nhất định; khăng khăng đòi, cố nài.', 'Please insist on clear instructions.'),
  ('inspector', '/ɪnˈspektə(r)/', 'Người thanh tra.', 'The inspector checked the bridge carefully.'),
  ('inspire', '/ɪnˈspaɪə(r)/', 'truyền (cảm hứng, ý nghĩ... ); truyền cảm hứng cho (ai), gây cảm hứng cho (ai).', 'Teachers inspire students to ask better questions.'),
  ('installation', '/ˌɪnstəˈleɪʃn/', 'Sự đặt (hệ thống máy móc, hệ thống sưởi... ); sự đặt (ai) vào (nơi nào, tình trạng nào... ).', 'The installation took two hours to finish.'),
  ('instance', '/ˈɪnstəns/', 'Thí dụ, ví dụ (chứng minh, minh hoạ).', 'You can see that for instance in his work.'),
  ('institution', '/ˌɪnstɪˈtjuːʃn/', 'Sự thành lập, sự lập.', 'The institution opened a new training center.'),
  ('insurance', '/ɪnˈʃʊərəns/', 'Sự bảo hiểm.', 'We bought insurance for the car.'),
  ('integrate', '/ˈɪntɪɡreɪt/', 'Hợp thành một thể thống nhất, bổ sung thành một thể thống nhất, hợp nhất.', 'The school will integrate new students quickly.'),
  ('interact', '/ˌɪntərˈækt/', 'Ảnh hưởng lẫn nhau, tác động qua lại.', 'People interact more when they work together.'),
  ('interpret', '/ɪnˈtɜːprɪt/', 'Giải thích, làm sáng tỏ.', 'Can you interpret the hidden meaning of this poem?'),
  ('interpretation', '/ɪnˌtɜːprɪˈteɪʃn/', 'Sự giải thích, sự làm sáng tỏ, sự lý giải.', 'Her interpretation made the poem easier to understand.'),
  ('interval', '/ˈɪntəvl/', 'Khoảng (thời gian, không gian), khoảng cách.', 'There was a long interval between trains.'),
  ('invade', '/ɪnˈveɪd/', 'Xâm lược, xâm chiếm, xâm lấn.', 'The hungry army began to invade the neighboring territory.'),
  ('invasion', '/ɪnˈveɪʒn/', 'Sự xâm lược, sự xâm chiếm, sự xâm lấn.', 'The country faced a sudden military invasion.'),
  ('investigation', '/ɪnˌvestɪˈɡeɪʃn/', 'Sự điều tra nghiên cứu.', 'The investigation took several weeks.'),
  ('investor', '/ɪnˈvestə(r)/', 'Người đầu tư.', 'The investor put money into the small shop.'),
  ('isolate', '/ˈaɪsəleɪt/', 'Cô lập.', 'Please isolate the noisy machine.'),
  ('jail', '/dʒeɪl/', 'Tù, ngục, nhà lao.', 'He spent a night in jail.'),
  ('jet', '/dʒet/', 'Bằng huyền.', 'The jet coat looked very dark.'),
  ('joy', '/dʒɔɪ/', 'Sự vui mừng, sự hân hoan, sự vui sướng.', 'She began to jump for joy when she won.'),
  ('judgement', '/ˈdʒʌdʒmənt/', 'Xem judgment', 'You will need good judgement to decide on a school.'),
  ('jury', '/ˈdʒʊri/', 'Ban hội thẩm, ban bồi thẩm.', 'The jury reached a verdict after three days.'),
  ('justice', '/ˈdʒʌstɪs/', 'Sự công bằng.', 'We must act in justice to every person involved.'),
  ('justify', '/ˈdʒʌstɪfaɪ/', 'Bào chữa, biện hộ, chứng minh là đúng.', 'She tried to justify her choice with clear facts.'),
  ('kit', '/kɪt/', 'Của kitten.', 'The kit slept under the chair.'),
  ('labour', '/ˈleɪbə(r)/', 'Lao động.', 'He does manual labour every morning at the farm.'),
  ('landing', '/ˈlændɪŋ/', 'Sự đổ bộ, sự ghé vào bờ (tàu biển, thuyền bè); sự hạ cánh (máy bay).', 'The landing was smooth and quick.'),
  ('landscape', '/ˈlændskeɪp/', 'Phong cảnh, thắng cảnh.', 'We hiked through beautiful landscape yesterday.'),
  ('lane', '/leɪn/', 'Làn (đường).', 'Take the left lane after the bridge.'),
  ('launch', '/lɔːntʃ/', 'Xuồng lớn (lớn nhất trên một tàu chiến).', 'The launch waited beside the ship all morning.'),
  ('leadership', '/ˈliːdəʃɪp/', 'Sự lãnh đạo.', 'She showed great leadership during the difficult project.'),
  ('leaflet', '/ˈliːflət/', 'Lá non.', 'A tiny leaflet grew at the stem''s tip.'),
  ('league', '/liːɡ/', 'Dặm, lý (đơn vị chiều dài, quãng 4 km).', 'The old map shows a distance of one league.'),
  ('lean', '/liːn/', 'Độ nghiêng, độ dốc.', 'The road has a sharp lean downhill.'),
  ('legend', '/ˈledʒənd/', 'Truyện cổ tích, truyền thuyết.', 'That story became a local legend over time.'),
  ('lens', '/lenz/', 'Thấu kính.', 'We modelled the lens as a thin lens because its thickness was small compared with its focal length.'),
  ('licence', '/ˈlaɪsns/', 'Xem license', 'The entry licence points to license.'),
  ('lifetime', '/ˈlaɪftaɪm/', 'Đời, cả cuộc đời.', 'He spent a lifetime learning new skills.'),
  ('lighting', '/ˈlaɪtɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của light.', 'She is lighting the candle on the table.'),
  ('limitation', '/ˌlɪmɪˈteɪʃn/', 'Sự hạn chế, sự hạn định, sự giới hạn.', 'The new rule put a limitation on noise.'),
  ('litre', '/ˈliːtə(r)/', 'Lít.', 'We diluted one millilitre of dye in a litre of water.'),
  ('litter', '/ˈlɪtə(r)/', 'Rác rưởi bừa bãi.', 'Please pick up the litter in the park.'),
  ('logo', '/ˈləʊɡəʊ/', 'Biểu trưng.', 'The company changed its logo this year.'),
  ('lord', '/lɔːd/', 'Lãnh chúa, chúa tể, vua.', 'The lord of the manor lived here.'),
  ('lottery', '/ˈlɒtəri/', 'Cuộc xổ số.', 'Winning the lottery felt like a dream.'),
  ('lung', '/lʌŋ/', 'Phổi.', 'He breathed deeply through one lung.'),
  ('lyric', '/ˈlɪrɪk/', 'Bài thơ trữ tình.', 'He shared a short lyric at the meeting.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 09', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 09' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('make', '/meɪk/', 'Hình dáng, cấu tạo (của một vật); kiểu (quần áo); tầm vóc, dáng, tư thế (người).', 'I like the make of this chair.'),
  ('make-up', '/ˈmeɪkˈəp/', 'Đồ hoá trang, son phấn (để tô điểm); sự hoá trang.', 'She wore heavy make-up to the fancy party.'),
  ('making', '/ˈmeɪkɪŋ/', 'Sự làm, sự chế tạo; cách làm, cách chế tạo.', 'The making of bread takes patience.'),
  ('manufacture', '/ˌmænjuˈfæktʃə(r)/', 'Sự chế tạo, sự sản xuất.', 'The factory specializes in high quality manufacture.'),
  ('manufacturing', '/ˌmænjuˈfæktʃərɪŋ/', 'Sự sản xuất; sự chế tạo.', 'Manufacturing creates many local jobs.'),
  ('marathon', '/ˈmærəθən/', 'Cuộc chạy đua maratông ((cũng) marathon race).', 'He trained hard for the marathon.'),
  ('margin', '/ˈmɑːdʒɪn/', 'Mép, bờ, lề.', 'They sat on the margin of the quiet lake.'),
  ('marker', '/ˈmɑːrkɜː/', 'Người ghi.', 'The marker wrote the answers on the board.'),
  ('master', '/ˈmɑːstə(r)/', 'Chủ, chủ nhân.', 'Who is the master of this large house?'),
  ('mate', '/meɪt/', 'Nước chiếu tướng.', 'The king was in mate on the board.'),
  ('means', '/miːnz/', 'Số nhiều của mean', 'Both means can help us solve the problem.'),
  ('measurement', '/ˈmeʒəmənt/', 'Sự đo lường; phép đo.', 'To measure the physical quantity length, record each measurement and give the mean quantity in metres.'),
  ('mechanic', '/məˈkænɪk/', 'Thợ máy, công nhân cơ khí.', 'The mechanic fixed my bike quickly.'),
  ('mechanism', '/ˈmekənɪzəm/', 'Máy móc, cơ cấu, cơ chế ((nghĩa đen) & (nghĩa bóng)).', 'The mechanism of government is quite complex.'),
  ('medal', '/ˈmedl/', 'Huy chương, mề đay.', 'She won a gold medal in swimming.'),
  ('medication', '/ˌmedɪˈkeɪʃn/', 'Sự bốc thuốc, sự cho thuốc.', 'The doctor adjusted my medication this morning.'),
  ('melt', '/melt/', 'Sự nấu chảy; sự tan.', 'The melt happened quickly in the warm pan.'),
  ('membership', '/ˈmembəʃɪp/', 'Tư cách hội viên, địa vị hội viên.', 'You need a membership card to enter here.'),
  ('metaphor', '/ˈmetəfə(r)/', 'Phép ẩn dụ.', 'She used a metaphor to explain the feeling.'),
  ('miner', '/ˈmaɪnə(r)/', 'Công nhân mỏ.', 'The miner worked deep underground each day.'),
  ('mineral', '/ˈmɪnərəl/', 'Khoáng.', 'This mineral is commonly used in making jewelry.'),
  ('minister', '/ˈmɪnɪstə(r)/', 'Bộ trưởng.', 'The minister spoke to the public today.'),
  ('minority', '/maɪˈnɒrəti/', 'thiểu số; số ít', 'Most people agreed, but a sizable minority were upset by the decision.'),
  ('mode', '/məʊd/', 'Cách, cách thức, lối, phương thức.', 'What is your favorite mode of transport for travel?'),
  ('modify', '/ˈmɒdɪfaɪ/', 'Giảm bớt, làm nhẹ, làm dịu.', 'Please modify your tone during the meeting.'),
  ('monster', '/ˈmɒnstə(r)/', 'Quái vật, yêu quái.', 'The child drew a funny monster.'),
  ('monument', '/ˈmɒnjumənt/', 'Vật kỷ niệm, đài kỷ niệm, bia kỷ niệm, công trình kỷ niệm; khu lưu niệm, đài tưởng niệm.', 'The monument honors the town''s founders.'),
  ('mosque', '/mɒsk/', 'Nhà thờ Hồi giáo.', 'They met outside the mosque at noon.'),
  ('motion', '/ˈməʊʃn/', 'Sự vận động, sự chuyển động, sự di động.', 'The gates recorded the motion of the cart along the rail.'),
  ('motivate', '/ˈməʊtɪveɪt/', 'Thúc đẩy, làm động cơ thúc đẩy.', 'Good results can motivate students to keep learning.'),
  ('motivation', '/ˌməʊtɪˈveɪʃn/', 'Sự thúc đẩy, động lực, động cơ thúc đẩy.', 'Praise gave her the motivation to keep studying.'),
  ('multiply', '/ˈməltəˌplɑɪ/', 'Nhân lên, làm bội lên, làm tăng lên nhiều lần.', 'Warm weather can multipli the number of bugs.'),
  ('myth', '/mɪθ/', 'Thần thoại.', 'The myth explained the mountain''s name.'),
  ('navigation', '/ˌnævɪˈɡeɪʃn/', 'Nghề hàng hải, sự đi biển, sự đi sông.', 'Aerial navigation has changed how we travel today.'),
  ('necessity', '/nɪˈsɛsəti/', 'Sự cần thiết, điều tất yếu, điều bắt buộc.', 'We must act quickly in case of necessity.'),
  ('negotiation', '/nɪˌɡəʊʃiˈeɪʃn/', 'Sự điều đình, sự đàm phán, sự thương lượng, sự dàn xếp.', 'They entered into a negotiation with the city.'),
  ('nerve', '/nɜːv/', 'Dây thần kinh.', 'The injury damaged a nerve in his leg.'),
  ('nightmare', '/ˈnaɪtmeə(r)/', 'Cơn ác mộng.', 'The strange dream turned into a nightmare.'),
  ('norm', '/nɔːm/', 'Quy tắc tiêu chuẩn.', 'This rule is our main norm at school.'),
  ('notion', '/ˈnəʊʃn/', 'Ý niệm, khái niệm.', 'I have a vague notion of how this works.'),
  ('novelist', '/ˈnɒvəlɪst/', 'Người viết tiểu thuyết.', 'The novelist wrote a book about family life.'),
  ('nutrition', '/njuˈtrɪʃn/', 'Sự nuôi dưỡng, sự dinh dưỡng.', 'Good nutrition helps children grow strong.'),
  ('obesity', '/əʊˈbiːsəti/', 'béo phì', 'The word obesity is used in English.'),
  ('obey', '/əˈbeɪ/', 'Vâng lời nghe lời, tuân theo, tuân lệnh.', 'The resistor will obey Ohm''s law while its temperature stays constant.'),
  ('obligation', '/ˌɒblɪˈɡeɪʃn/', 'Nghĩa vụ, bổn phận.', 'It is your obligation to tell the truth.'),
  ('observation', '/ˌɒbzəˈveɪʃn/', 'Sự quan sát, sự để ý, sự chú ý, sự theo dõi.', 'Our experiment tested the hypothesis that warming the wire raises its resistance, and every observation was recorded in an experimental log.'),
  ('observe', '/əbˈzɜːv/', 'Quan sát, nhận xét, theo dõi.', 'We observe the birds at dawn.'),
  ('observer', '/əbˈzɜːvə(r)/', 'Người theo dõi, người quan sát.', 'Because of the relativity of simultaneity, two flashes can be simultaneous for one observer but not for another.'),
  ('occupation', '/ˌɒkjuˈpeɪʃn/', 'Sự chiếm, sự giữ, sự chiếm giữ, sự chiếm đóng.', 'The occupation of the city lasted for years.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 10', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 10' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('offence', '/əˈfens/', 'Sự phạm tội; tội, lỗi.', 'Leaving early was no offence at all.'),
  ('offend', '/əˈfend/', 'Xúc phạm, làm bực mình, làm khó chịu, làm mất lòng, làm tổn thương.', 'Please do not offend your host with rude comments.'),
  ('offender', '/əˈfendə(r)/', 'Người phạm tội, người phạm lỗi.', 'The offender apologized for breaking the rule.'),
  ('opera', NULL, 'nhạc kịch', NULL),
  ('operator', '/ˈɒpəreɪtə(r)/', 'người thợ máy; người sử dụng máy móc.', 'The operator fixed the broken line.'),
  ('opponent', '/əˈpəʊnənt/', 'Phản đối, đối lập, chống lại.', 'The opponent team scored first.'),
  ('oppose', '/əˈpəʊz/', 'Đối kháng, đối lại, đối chọi, đối lập.', 'The two motors exert equal and opposite forces, so they oppose one another and counteract any tendency to move.'),
  ('opposition', '/ˌɒpəˈzɪʃn/', 'Sự đối lập, sự đối nhau.', 'There was strong opposition to the plan.'),
  ('orchestra', '/ˈɔrkəstrə/', 'Ban nhạc, dàn nhạc.', 'The orchestra played a soft opening.'),
  ('organ', '/ˈɔːɡən/', 'Đàn ống (dùng trong nhà thờ); đàn hộp (có tay quay) ((cũng) barrel organ).', 'The heart is a vital organ in humans.'),
  ('origin', '/ˈɔrədʒən/', 'Gốc, nguồn gốc, căn nguyên, khởi nguyên.', 'The origin of the river is very far.'),
  ('outfit', '/ˈaʊtfɪt/', 'Đồ trang bị, quần áo giày mũ...; bộ đồ nghề.', 'He bought a new outfit for the mountain trip.'),
  ('outline', '/ˈaʊtlaɪn/', 'Nét ngoài, đường nét.', 'The outline showed the shape of the house.'),
  ('output', '/ˈaʊtpʊt/', 'Sự sản xuất.', 'The factory''s output increased this month.'),
  ('overcome', '/ˌəʊvəˈkʌm/', 'Thắng, chiến thắng.', 'You must overcome your fear of heights.'),
  ('ownership', '/ˈəʊnəʃɪp/', 'Quyền sở hữu.', 'They discussed the rules of collective ownership today.'),
  ('oxygen', '/ˈɒksɪdʒən/', 'Oxy.', 'The oxygen was important at work.'),
  ('pace', '/peɪs/', 'Bước chân, bước.', 'He took one more pace toward the gate.'),
  ('packet', '/ˈpækɪt/', 'Gói nhỏ.', 'I bought a small packet of seeds at the market.'),
  ('palm', '/ˈpɑːm/', 'Cây cọ, cây họ cau dừa.', 'A tall palm shaded the beach path.'),
  ('panel', '/ˈpænl/', 'Một vùng hình chữ nhật, làm tường hay hàng rào.', 'A panel helped the team.'),
  ('panic', '/ˈpænɪk/', 'Cây tắc.', 'The panic flower grows well in warm soil.'),
  ('parade', '/pəˈreɪd/', 'Sự phô trương.', 'His speech was just a parade of facts.'),
  ('parliament', '/ˈpɑːləmənt/', 'Nghị viện; nghị trường.', 'The parliament met to discuss the new law.'),
  ('participant', '/pɑːˈtɪsɪpənt/', 'Người tham gia, người tham dự.', 'Every participant received a small badge.'),
  ('participation', '/pɑːˌtɪsɪˈpeɪʃn/', 'Sự tham gia, sự tham dự, sự góp phần vào.', 'Her participation made the event more lively.'),
  ('passage', '/ˈpæsɪdʒ/', 'Sự đi qua, sự trôi qua.', 'The passage of time heals many old wounds.'),
  ('password', '/ˈpɑːswɜːd/', 'Một từ được giữ bí mật dùng để nhận dạng người biết nó, trong cấp phép truy cập (truy cập vào một khu vực hay truy cập thông tin); từ bí mật.', 'Keep your password secure and do not share it.'),
  ('patience', '/ˈpeɪʃns/', 'Tính kiên nhẫn, tính nhẫn nại; sự bền chí, sự nhẫn nại.', 'You need a lot of patience to learn this skill.'),
  ('pause', '/ˈpɔz/', 'Sự tạm nghỉ, sự tạm ngừng.', 'Let''s take a short pause before the next song.'),
  ('peer', '/pɪə(r)/', 'Người cùng địa vị xã hội, người ngang hàng, người tương đương.', 'She talked openly with her peers.'),
  ('pension', '/ˈpenʃn/', 'Lương hưu.', 'He will retire on a pension next month.'),
  ('perceive', '/pəˈsiːv/', 'Hiểu, nhận thức, lĩnh hội.', 'How do you perceive the current situation?'),
  ('perception', '/pəˈsepʃn/', 'Sự nhận thức.', 'Her perception changed after the talk.'),
  ('phase', '/feɪz/', 'Tuần (trăng... ).', 'He kept the phase on the desk.'),
  ('phenomenon', '/fəˈnɒmɪnən/', 'Hiện tượng.', 'The wave theory of light explains the phenomenon of diffraction.'),
  ('pile', '/paɪl/', 'Cọc, cừ.', 'The pile was mentioned in the report.'),
  ('pill', '/pɪl/', 'Viên thuốc.', 'Take the pill with water.'),
  ('pitch', '/pɪtʃ/', 'Hắc ín.', 'Black pitch covered the road.'),
  ('pity', '/ˈpɪti/', 'lòng thương hại, lòng thương xót, lòng trắc ẩn.', 'I feel great pity for the poor man.'),
  ('placement', '/ˈpleɪsmənt/', 'Sắp đặt, sắp xếp việc làm.', 'Her placement in the class was excellent.'),
  ('pose', '/pəʊz/', 'Tư thế (chụp ảnh... ), kiểu.', 'What kind of pose is best for this photograph?'),
  ('possess', '/pəˈzes/', 'Có, chiếm hữu.', 'The old house seems to possess a mystery.'),
  ('praise', '/ˈpreɪz/', 'Sự khen ngợi, sự ca ngợi, sự tán tụng, sự tán dương, sự ca tụng, lời khen ngợi, lời ca ngợi, lời ca tụng, lời tán tụng, lời tán dương.', 'The students received much praise from teachers.'),
  ('precede', '/prɪˈsiːd/', 'Đi trước; đứng trước; đặt trước; ở trước; có trước, đến trước.', 'Safety duties precede all other tasks here.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 11', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 11' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('presence', '/ˈprezns/', 'Sự có mặt.', 'She felt nervous in the presence of the king.'),
  ('preserve', '/prɪˈzɜːv/', 'Mứt.', 'The fruit preserve tasted very sweet and delicious.'),
  ('pride', '/praɪd/', 'Sự kiêu hãnh, sự hãnh diện; niềm kiêu hãnh, niềm hãnh diện, tính tự cao, tính tự phụ, tính kiêu căng.', 'You should take pride in your hard work.'),
  ('print', '/prɪnt/', 'Chữ in.', 'The newspaper print is very clear and easy to read.'),
  ('privacy', '/ˈprɪvəsi/', 'Sự riêng tư.', 'She asked for privacy while making the call.'),
  ('probability', '/ˌprɑːbəˈbɪləti/', 'Sự có thể có, sự chắc hẳn, sự có khả năng xảy ra; sự có lẽ đúng, sự có lẽ thật.', 'There is a high probability that it will snow tonight.'),
  ('proceed', '/prəˈsiːd/', 'Tiến lên; theo đuổi; đi đến.', 'Please proceed to the main gate now.'),
  ('produce', '/prəˈdjuːs/', 'Sản lượng.', 'The factory''s annual produce is very high.'),
  ('programming', '/ˈprəʊɡræmɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của program.', 'He is programming the new ape.'),
  ('promotion', '/prəˈməʊʃn/', 'Sự thăng chức, sự thăng cấp, sự đề bạt; sự cho lên lớp.', 'She worked hard to earn a quick promotion.'),
  ('prompt', '/prɒmpt/', 'Xúi giục; thúc giục; thúc đẩy.', 'Please prompt the students to start working.'),
  ('proportion', '/prəˈpɔːʃn/', 'Sự cân xứng, sự cân đối.', 'The two shapes are in perfect proportion.'),
  ('propose', '/prəˈpəʊz/', 'Đề nghị, đề xuất, đưa ra.', 'I propose a new plan for our next project.'),
  ('prospect', '/ˈprɒspekt/', 'Cảnh, toàn cảnh, viễn cảnh.', 'The prospect of a new job is exciting.'),
  ('protein', '/ˈprəʊtiːn/', 'Protein.', 'Eggs are a good source of protein.'),
  ('protester', '/prəˈtestə(r)/', 'Người biểu tình.', 'The protesters gathered outside the station.'),
  ('psychologist', '/saɪˈkɒlədʒɪst/', 'Nhà tâm lý học.', 'The psychologist helped her handle worry.'),
  ('psychology', '/saɪˈkɒlədʒi/', 'Tâm lý.', 'Her psychology improved after the break.'),
  ('publishing', '/ˈpʌblɪʃɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của publish.', 'She was publishing her first short story.'),
  ('punk', '/ˈpəŋk/', 'Mục (gỗ).', 'The old table was held together by punk.'),
  ('pupil', '/ˈpjuːpl/', 'Học trò, học sinh.', 'Each pupil opened a notebook and listened.'),
  ('purchase', '/ˈpɜːtʃəs/', 'Sự mua, sự tậu được; vật mua được, vật tậu được.', 'The car was a costly purchase.'),
  ('pursue', '/pəˈsjuː/', 'Theo, đuổi theo, đuổi bắt, truy nã, truy kích.', 'Police officers will pursue the thief through town.'),
  ('pursuit', '/pəˈsjuːt/', 'Sự đuổi theo, sự đuổi bắt, sự truy nã, sự truy kích.', 'The police stayed in pursuit of the thief.'),
  ('puzzle', '/ˈpʌzl/', 'Trò chơi đố; câu đố.', 'She tried to solve the difficult puzzle.'),
  ('questionnaire', '/ˌkwestʃəˈneə(r)/', 'Bản câu hỏi (để điều tra, để thăm dò ý kiến).', 'Please complete the questionnaire before leaving.'),
  ('racism', '/ˈreɪsɪzəm/', 'Chủ nghĩa phân biệt chủng tộc.', 'Racism hurts communities and families.'),
  ('radiation', '/ˌreɪdiˈeɪʃən/', 'sự bức xạ, sự phát xạ, sự toả ra.', 'Scientists study radiation to keep people safe.'),
  ('rail', '/reɪl/', 'Tay vịn (cầu thang, lan can... ); bao lơn, lan can, thành (cầu tàu... ); lá chắn (xe bò... ).', 'She saw the rail near the door.'),
  ('rank', '/ræŋk/', 'Hàng, dãy.', 'The books stood in a neat rank.'),
  ('rat', '/ræt/', 'Con chuột.', 'A rat hid behind the kitchen shelf.'),
  ('reach', '/riːtʃ/', 'Sự chìa ra, sự trải ra.', 'The vine had a long reach across the fence.'),
  ('rebuild', '/ˌriːˈbɪld/', 'Xây lại, xây dựng lại.', 'We rebuild the shed every summer.'),
  ('recall', '/rɪˈkɔːl/', 'Sự gọi về, sự đòi về, sự triệu về, sự triệu hồi (một đại sứ...).', 'The government issued letters of recall for the ambassadors.'),
  ('receiver', '/rɪˈsiːvə(r)/', 'Người nhận, người lĩnh.', 'The receiver signed for the package.'),
  ('recession', '/rɪˈseʃn/', 'Sự lùi lại, sự thụt lại, sự lùi vào, sự thụt vào; chỗ thụt vào, chỗ lõm vào (ở tường).', 'There was a small recession in the wall.'),
  ('reckon', '/ˈrekən/', 'Tính, đếm.', 'I reckon the total cost will be high.'),
  ('recover', '/rɪˈkʌvə(r)/', 'Lấy lại, giành lại, tìm lại được.', 'He tried hard to recover what was lost in fire.'),
  ('recovery', '/rɪˈkʌvəri/', 'Sự lấy lại được, sự tìm lại được (vật đã mất... ).', 'Her recovery took several weeks.'),
  ('recruitment', '/rɪˈkruːtmənt/', 'Sự tuyển mộ (lính), sự lấy thêm, sự tuyển thêm (người vào một tổ chức... ).', 'Recruitment for the new class starts next week.'),
  ('referee', '/ˌrefəˈriː/', ', (pháp lý) trọng tài.', 'The referee stopped the match after the injury.'),
  ('refugee', '/ˌrefjuˈdʒiː/', 'Người lánh nạn, người tị nạn.', 'The refugee found shelter and food.'),
  ('regard', '/rɪˈɡɑːd/', 'Cái nhìn.', 'He has a high regard for his teacher.'),
  ('regret', '/rɪˈɡret/', 'Lòng thương tiếc.', 'A regret helped the team.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 12', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 12' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('regulation', '/ˌreɡjuˈleɪʃn/', 'Sự điều chỉnh, sự sửa lại cho đúng.', 'The regulation improved the machine''s speed.'),
  ('relief', '/rɪˈliːf/', 'Sự giảm nhẹ, sự bớt đi, sự làm khuây (đau đớn, buồn rầu).', 'This new medicine gives relief from chronic pain.'),
  ('relieve', '/rɪˈliːv/', 'Làm an tâm, làm yên lòng, làm dịu, làm khuây khoả, an ủi.', 'Good news will always relieve your heavy heart.'),
  ('remark', '/rɪˈmɑːk/', 'Sự lưu ý, sự chú ý.', 'His sudden success was worthy of remark.'),
  ('reporting', '/rɪˈpɔːtɪŋ/', 'hiện tại phân từ của report', 'He is reporting the results now.'),
  ('requirement', '/rɪˈkwaɪəmənt/', 'yêu cầu; điều kiện cần; nhu cầu', 'There is a minimum age requirement of 18 years.'),
  ('rescue', '/ˈreskjuː/', 'Sự giải thoát, sự cứu, sự cứu nguy.', 'She ran to go to his rescue.'),
  ('resign', '/rɪˈzaɪn/', 'Từ chức, xin thôi.', 'She chose to resign after dinner.'),
  ('resist', '/rɪˈzɪst/', 'Chất cản màu (phết vào vải để cho thuốc nhuộm không ăn ở những chỗ không cần nhuộm màu).', 'The resist protected the cloth from dye.'),
  ('resolution', '/ˌrezəˈluːʃn/', 'Nghị quyết.', 'The committee passed a new resolution today.'),
  ('resort', '/rɪˈzɔːt/', 'Cái dùng đến, phương kế, phương sách.', 'They solved the problem without resort to force.'),
  ('restrict', '/rɪˈstrɪkt/', 'Hạn chế, giới hạn, thu hẹp.', 'Strict rules restrict the use of alcohol in this area.'),
  ('restriction', '/rɪˈstrɪkʃn/', 'Sự hạn chế, sự giới hạn, sự thu hẹp.', 'The new law puts a restriction on travel.'),
  ('retail', '/ˈriːteɪl/', 'Sự bán lẻ.', 'What is the retail price of this new phone?'),
  ('retain', '/rɪˈteɪn/', 'Giữ, cầm lại.', 'These large dams retain water during the dry season.'),
  ('retirement', '/rɪˈtaɪəmənt/', 'Sự ẩn dật.', 'He chose to live in retirement by the sea.'),
  ('reveal', '/rɪˈviːl/', 'Để lộ, tỏ ra, biểu lộ; bộc lộ, tiết lộ (điều bí mật).', 'Her smile revealed her surprise.'),
  ('revenue', '/ˈrɛvəˌnjuː/', 'Thu nhập (quốc gia).', 'Higher oil prices should raise government revenue by 13%.'),
  ('revision', '/rɪˈvɪʒn/', 'Sự xem lại, sự xét lại, sự duyệt lại.', 'The teacher asked for a revision.'),
  ('reward', '/rɪˈwɔːd/', 'Sự thưởng, sự thưởng công; sự báo ơn, sự báo oán.', 'Hard work brought her a fair reward.'),
  ('rhythm', '/ˈrɪðəm/', 'Nhịp điệu (trong thơ nhạc).', 'The song had a strong rhythm.'),
  ('rid', '/rɪd/', 'Giải thoát (cho ai khỏi... ).', 'You should rid yourself of all old debt.'),
  ('rob', '/rɒb/', 'Cướp, cướp đoạt; lấy trộm.', 'The thief tried to rob the bank yesterday.'),
  ('robbery', '/ˈrɒbəri/', 'Sự ăn cướp, vụ ăn cướp; sự ăn trộm, vụ ăn trộm.', 'The police are investigating a highway robbery.'),
  ('rocket', '/ˈrɒkɪt/', 'Cải lông.', 'She saw the rocket near the door.'),
  ('romance', '/rəʊˈmæns/', 'Truyện anh hùng hiệp sĩ (thời Trung cổ, thường viết theo thể thơ).', 'He kept the romance in a drawer.'),
  ('root', '/ruːt/', 'Rễ (cây).', 'The tree has a very deep and strong root.'),
  ('rose', NULL, 'hoa hồng', NULL),
  ('rub', '/rʌb/', 'Sự cọ xát, sự chà xát.', 'A gentle rub helped ease the sore spot.'),
  ('ruin', '/ˈruːɪn/', 'Sự đổ nát, sự suy đồi.', 'The ancient city lies in ruin after the war.'),
  ('rush', '/rʌʃ/', 'Cây bấc.', 'The rush was useful in class.'),
  ('satellite', '/ˈsætəlaɪt/', 'Vệ tinh; vệ tinh nhân tạo.', 'The Moon is a natural satellite, and a weather satellite launched by a rocket is an artificial satellite.'),
  ('satisfy', '/ˈsætɪsfaɪ/', 'Làm thoả mãn, làm vừa lòng, đáp ứng (được yêu cầu, điều kiện... ).', 'Please satisfy the requirements before you submit it.'),
  ('saving', '/ˈseɪvɪŋ/', 'Sự tiết kiệm.', 'Saving money every week is a smart habit.'),
  ('scandal', '/ˈskændl/', 'Sự tai tiếng', 'The scandal surprised everyone in the office.'),
  ('scare', '/skeə(r)/', 'Sự sợ hãi, sự kinh hoàng, sự hoang mang lo sợ (chiến tranh xảy ra... ).', 'The scare spread through the crowd quickly.'),
  ('scenario', '/səˈnɑːriəʊ/', 'Trường hợp.', 'In one scenario, the train arrives late.'),
  ('scheme', '/skiːm/', 'Sự sắp xếp theo hệ thống, sự phối hợp.', 'I really like the color scheme of this room.'),
  ('scholar', '/ˈskɒlə(r)/', 'Người có học thức, nhà thông thái; nhà học giả (giỏi về văn chương cổ điển Hy-lạp La-mã).', 'The scholar spent hours studying old books.'),
  ('scholarship', '/ˈskɒləʃɪp/', 'Sự học rộng, sự uyên thâm, sự uyên bác, sự thông thái.', 'His scholarship earned him great respect.'),
  ('scratch', '/skrætʃ/', 'Hỗn tạp, linh tinh, không chọn lựa.', 'We need to find a scratch group now.'),
  ('scream', '/skriːm/', 'Tiếng thét, tiếng hét, tiếng kêu thất thanh; tiếng kêu inh ỏi.', 'A scream came from the dark hall.'),
  ('screening', '/ˈskriːnɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của screen.', 'The screening found no health problems.'),
  ('sector', '/ˈsektə(r)/', 'Hình quạt.', 'Draw a sector in the circle.'),
  ('seeker', '/ˈsiːkə(r)/', 'Người đi tìm.', 'The gold seeker traveled far across the mountains.'),
  ('selection', '/sɪˈlekʃn/', 'Sự lựa chọn, sự chọn lọc, sự tuyển lựa.', 'Her selection was based on skill.'),
  ('self', '/self/', 'Đồng màu, cùng màu.', 'The shirt was self blue and simple.'),
  ('seminar', '/ˈsemɪnɑː(r)/', 'Xêmina, hội nghị chuyên đề.', 'Our seminar starts at nine.'),
  ('sequence', '/ˈsiːkwəns/', 'Một dãy các thứ nối tiếp nhau', 'The sequence of feelings is: anger followed by sadness and finally calm.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 13', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 13' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('settler', '/ˈsetlə(r)/', 'Người giải quyết (vấn đề).', 'She was a clever settler of disputes.'),
  ('shadow', '/ˈʃædəʊ/', 'Bóng, bóng tối, bóng râm, bóng mát.', 'The Moon''s shadow has a dark umbra and a lighter penumbra during a solar eclipse.'),
  ('shame', '/ʃeɪm/', 'Sự thẹn, sự ngượng; sự hổ thẹn, sự tủi thẹn.', 'She felt a deep sense of shame.'),
  ('shelter', '/ˈʃeltə(r)/', 'Chỗ che, chỗ nương tựa, chỗ ẩn, chỗ núp, hầm.', 'They gave shelter to the homeless people nearby.'),
  ('shock', '/ʃɒk/', 'Sự đụng chạm, sự va chạm.', 'The small shock woke him up.'),
  ('shooting', '/ˈʃuːtɪŋ/', 'Sự bắn, sự phóng đi.', 'She saw the shooting near the door.'),
  ('shore', '/ʃɔː(r)/', 'Bờ biển.', 'She saw the shore yesterday.'),
  ('shortage', '/ˈʃɔːtɪdʒ/', 'Sự thiếu; số lượng thiếu.', 'The farm faces a serious shortage of water.'),
  ('shot', '/ʃɒt/', 'Bắn.', 'They shot the data carefully.'),
  ('sibling', '/ˈsɪblɪŋ/', 'Anh (chị, em) ruột.', 'Her sibling lives in another city.'),
  ('significance', '/sɪɡˈnɪfɪkəns/', 'Ý nghĩa.', 'She looked at him with a look of deep significance.'),
  ('silence', '/ˈsaɪləns/', 'Sự lặng thinh, sự nín lặng.', 'Silence gives consent in many social situations.'),
  ('silk', '/sɪlk/', 'Tơ, chỉ tơ.', 'The dress was made of soft silk.'),
  ('skull', '/skʌl/', 'Sọ, đầu lâu.', 'The fossil showed a perfectly preserved skull.'),
  ('slave', '/sleɪv/', 'Người nô lệ (đen & bóng).', 'He is a slave to his daily routine.'),
  ('slip', '/slɪp/', 'Sự trượt chân.', 'He had a small slip on the wet floor.'),
  ('slogan', '/ˈsləʊɡən/', 'Khẩu hiệu.', 'The slogan was easy to remember.'),
  ('slope', '/sləʊp/', 'Dốc, đường dốc, chỗ dốc; độ dốc.', 'The house is built on a steep slope.'),
  ('soul', '/səʊl/', 'Linh hồn.', 'She believed the soul can find peace.'),
  ('species', '/ˈspiːʃiːz/', 'Loài.', 'Scientists are studying every species in the forest.'),
  ('spectator', '/spekˈteɪtə(r)/', 'Người xem, khán giả.', 'Every spectator cheered at the end.'),
  ('speculate', '/ˈspekjuleɪt/', 'Tự biên.', 'Do not speculate about his private life.'),
  ('speculation', '/ˌspekjuˈleɪʃn/', 'Sự suy xét, sự nghiên cứu.', 'Her speculation led to a useful idea.'),
  ('spice', '/spaɪs/', 'Gia vị', 'Add a little spice to the soup.'),
  ('spill', '/spɪl/', 'Làm tràn, làm đổ, đánh đổ (nước... ).', 'Don''t spill the milk on the table.'),
  ('spite', '/spaɪt/', 'Sự giận, sự không bằng lòng.', 'She felt a lot of spite against her rival.'),
  ('spoil', '/spɔɪl/', 'Chiến lợi phẩm.', 'The rebels took the spoil and left.'),
  ('spokesman', '/ˈspəʊksmən/', 'Người phát ngôn.', 'The spokesman answered the reporters calmly.'),
  ('spokeswoman', '/ˈspoʊˌkswʊmən/', 'Nữ phát ngôn.', 'The spokeswoman spoke for the whole team.'),
  ('sponsorship', '/ˈspɒnsəʃɪp/', 'Trách nhiệm của cha đỡ đầu, trách nhiệm của mẹ đỡ đầu.', 'Her sponsorship of the event helped many children join.'),
  ('spread', '/spred/', 'Sự trải ra, sự căng ra, sự giăng ra.', 'The cloth had a wide spread across the table.'),
  ('stall', '/stɔːl/', 'chuồng (ngựa, trâu bò); ngăn chuồng', 'The horse stayed in its stall.'),
  ('stance', '/stæns/', 'Thể đứng (đánh gôn, crickê).', 'Her stance was balanced and steady.'),
  ('stand', '/stænd/', 'Sự dừng lại, sự đứng lại.', 'The construction work came to a sudden stand.'),
  ('stare', '/steə(r)/', 'Sự nhìn chòng chọc, sự nhìn chằm chằm.', 'Her stare made him look away.'),
  ('starve', '/stɑːv/', 'Chết đói.', 'Without food, the animals may starve.'),
  ('status', '/ˈsteɪtəs/', 'Địa vị, thân phận, thân thế.', 'What is your official status in this company?'),
  ('steam', '/stiːm/', 'Hơi nước.', 'Steam rose from the hot cup.'),
  ('steel', '/stiːl/', 'Thép.', 'This bridge is made of strong steel.'),
  ('stimulate', '/ˈstɪmjuleɪt/', 'Kích thích, khuyến khích.', 'Warm sunlight can stimulate plant growth.'),
  ('stream', '/striːm/', 'Dòng suối, dòng sông nhỏ.', 'A small stream crossed the field.'),
  ('strengthen', '/ˈstreŋθn/', 'Làm cho mạnh; làm cho vững, làm cho kiên cố, củng cố.', 'You should strengthen your leadership skills now.'),
  ('stretch', '/stretʃ/', 'Sự căng ra, sự duỗi ra.', 'He felt a stretch in his arm.'),
  ('strike', '/straɪk/', 'Đánh, đập.', 'Please do not strike your hand on the table.'),
  ('stroke', '/strəʊk/', 'Cú, cú đánh, đòn.', 'The soldier delivered a powerful stroke of sword.'),
  ('struggle', '/ˈstrʌɡl/', 'Sự đấu tranh; cuộc đấu tranh, cuộc chiến đấu.', 'The struggle for freedom was very long.'),
  ('suburb', '/ˈsʌbɜːb/', 'Ngoại ô.', 'They moved to a quiet suburb near the city.'),
  ('suffering', '/ˈsʌfərɪŋ/', 'Sự đau đớn, sự đau khổ.', 'Her suffering ended after the surgery.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 14', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 14' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('sum', '/sʌm/', 'Tổng số; (toán) tổng.', 'What is the sum of these two numbers?'),
  ('surgeon', '/ˈsɜːdʒən/', 'Nhà phẫu thuật, bác sĩ phẫu thuật.', 'The surgeon explained the operation clearly.'),
  ('surgery', '/ˈsɜːdʒəri/', 'Khoa phẫu thuật.', 'She decided to have plastic surgery for her nose.'),
  ('surround', '/səˈraʊnd/', 'Tấm quanh thảm (phủ khoảng sàn nhà giữa thảm và tường).', 'The rug surround was worn and faded.'),
  ('survival', '/səˈvaɪvl/', 'Sự sống sót.', 'Good food can help survival in winter.'),
  ('survivor', '/səˈvaɪvə(r)/', 'Người sống sót.', 'The survivor spoke calmly about the storm.'),
  ('suspect', '/səˈspekt/', 'Đáng ngờ, khả nghi; bị tình nghi.', 'That broken lock looks suspect.'),
  ('suspend', '/səˈspend/', 'Treo lơ lửng.', 'We suspend the lamina from a hook and add an equilibrant to balance the applied forces.'),
  ('swallow', '/ˈswɒləʊ/', 'Chim nhạn.', 'A swallow flew low over the field.'),
  ('swear', '/sweə(r)/', 'Lời thề.', 'I made a swear to finish my work.'),
  ('sympathy', '/ˈsɪmpəθi/', 'Sự thông cảm; sự đồng tình.', 'We should show sympathy for those who lost jobs.'),
  ('tag', '/tæɡ/', 'Một nhãn nhỏ.', 'The tag played a key role.'),
  ('tale', '/teɪl/', 'Truyện, truyện ngắn.', 'The old man told a long tale.'),
  ('tank', '/ˈtæŋk/', 'Thùng, két, bể (chứa nước, dầu... ).', 'Water filled the tank before dawn.'),
  ('tap', '/tæp/', 'Vòi (nước).', 'Please turn off the tap before you leave.'),
  ('tear', '/teə(r)/', 'Nước mắt, lệ.', 'A single tear fell down her cheek.'),
  ('teens', '/tiːnz/', 'Tuổi thanh thiếu niên (từ 13 đến 19), tuổi thanh xuân.', 'Many teens enjoy spending time at the local mall.'),
  ('temple', '/ˈtempl/', 'Đền, điện, miếu, thánh thất, thánh đường.', 'The temple was quiet at sunrise.'),
  ('tendency', '/ˈtendənsi/', 'Xu hướng, khuynh hướng.', 'There is a tendency to procrastinate on projects.'),
  ('tension', '/ˈtenʃn/', 'Sự căng.', 'There was tension in the room.'),
  ('terrify', '/ˈterɪfaɪ/', 'Làm khiếp sợ, làm kinh hãi.', 'Please do not terrify the little dog.'),
  ('territory', '/ˈterətri/', 'Đất đai, địa hạt, lãnh thổ.', 'This territory belongs to the village.'),
  ('terror', '/ˈterə(r)/', 'Sự kinh hãi, sự khiếp sợ.', 'She lived in terror during the storm.'),
  ('terrorism', '/ˈterərɪzəm/', 'Chính sách khủng bố.', 'They discussed the danger of terrorism.'),
  ('terrorist', '/ˈterərɪst/', 'Người khủng bố, người dùng chính sách khủng bố.', 'The car bomb at the busy market was the work of a terrorist.'),
  ('testing', '/ˈtestɪŋ/', 'Sự thử; sự nghiên cứu.', 'The team did careful testing before launch.'),
  ('textbook', '/ˈtekstbʊk/', 'Sách giáo khoa.', 'She opened her textbook before class started.'),
  ('theft', '/θeft/', 'Sự ăn trộm, sự trộm cắp.', 'The police are investigating the theft of jewelry.'),
  ('therapist', '/ˈθerəpɪst/', 'Nhà trị liệu, bác sĩ chuyên khoa về một phép chữa bệnh nào đó.', 'The therapist listened carefully and took notes.'),
  ('therapy', '/ˈθerəpi/', 'Phép chữa bệnh.', 'She needed therapy after the long illness.'),
  ('thesis', '/ˈθiːsɪs/', 'Luận văn, luận án.', 'She worked hard to uphold her thesis.'),
  ('threat', '/θret/', 'Sự đe doạ.', 'There is a threat of heavy snow tonight.'),
  ('threaten', '/ˈθretn/', 'Doạ, đe doạ, hăm doạ ((nghĩa đen) & (nghĩa bóng)).', 'Do not threaten others when you are angry.'),
  ('thumb', '/θʌm/', 'Ngón tay cái.', 'She hurt her thumb while opening the jar.'),
  ('timing', '/ˈtaɪmɪŋ/', 'hiện tại phân từ của time', 'Timing the jump was very important.'),
  ('tissue', '/ˈtɪˌʃuː/', 'Vải mỏng.', 'She wrapped the gift in thin tissue.'),
  ('ton', '/tʌn/', 'Tấn.', 'The truck can carry over one ton of cargo.'),
  ('tone', '/təʊn/', 'Tiếng; (nhạc) âm.', 'Play a pure tone one octave higher than the reference tone and adjust its loudness to match.'),
  ('tonne', '/tʌn/', 'tấn', 'One tonne contains a thousand kilograms, and each kilogram contains a thousand grams.'),
  ('tournament', '/ˈtʊənəmənt/', 'Cuộc đấu.', 'Our team won the local tennis tournament yesterday.'),
  ('trading', '/ˈtreɪdɪŋ/', 'Dạng phân từ hiện tại và danh động từ (gerund) của trade.', 'He spent the morning trading with friends.'),
  ('tragedy', '/ˈtrædʒədi/', 'Bi kịch.', 'The play ended in tragedy.'),
  ('trait', '/treɪt/', 'Nét, điểm.', 'Honesty is a very important trait for leaders.'),
  ('transform', '/trænsˈfɔːm/', 'Thay đổi, biến đổi.', 'The generator can transform mechanical energy into electricity, an energy conversion that allows power lines to transfer energy to homes.'),
  ('transmit', '/trænsˈmɪt/', 'Chuyển giao, truyền.', 'Please transmit the data to our main office.'),
  ('trap', '/træp/', 'Đồ đạc quần áo, đồ dùng riêng; hành lý.', 'Pack your trap before the long journey.'),
  ('treasure', '/ˈtreʒə(r)/', 'Bạc vàng, châu báu, của cải; kho của quý.', 'They found a hidden treasure in the old cave.'),
  ('trial', '/ˈtraɪəl/', 'Sự thử.', 'In each trial, take repeat readings and use their mean as your average.'),
  ('tribe', '/traɪb/', 'Bộ lạc.', 'The tribe lived near the forest.'),
  ('troop', '/truːp/', 'Đoàn, lũ, đàn, đám, bọn, toán.', 'A troop of children played in the park.'),
  ('try', '/traɪ/', 'Sự thử, sự làm thử.', 'to have a try at...'),
  ('tsunami', '/tsuːˈnɑːmi/', 'Sóng lớn (gây ra do động đất ngầm dưới nước); sóng do địa chấn; sóng thần.', 'A tsunami can flood low coastal roads.'),
  ('tune', '/tjuːn/', 'Điệu (hát... ), giai điệu.', 'The radio played a very beautiful tune.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)
SELECT 'en', q.MaND, 'Từ vựng cốt lõi CEFR B2 · Bộ 15', 'B2', 'Nền tảng B2', 'DaXuatBan'
FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'
ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;
WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = 'B2' AND TenBo = 'Từ vựng cốt lõi CEFR B2 · Bộ 15' LIMIT 1)
INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)
SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu
FROM bo CROSS JOIN (VALUES
  ('tunnel', '/ˈtʌnl/', 'Đường hầm.', 'She saw the tunnel yesterday.'),
  ('uncertainty', '/ʌnˈsɜːtənti/', 'Sự không chắc chắn.', 'There is some uncertainti about the plan.'),
  ('unfold', '/ʌnˈfəʊld/', 'Mở ra, trải ra.', 'Please unfold the map to see our route.'),
  ('unite', '/juˈnaɪt/', 'Nối, hợp làm một, hợp nhất, kết lại.', 'They want to unite the two small villages together.'),
  ('unity', '/ˈjuːnəti/', 'Tính đơn nhất, tính thuần nhất, tính duy nhất, tính đồng nhất.', 'We must admire the unity of the artistic painting.'),
  ('universe', '/ˈjuːnɪvɜːs/', 'Vũ trụ, vạn vật; thế giới, thiên hạ, thế gian.', 'Cosmology uses the expansion of the universe to study its history.'),
  ('usage', '/ˈjuːsɪdʒ/', 'Cách dùng, cách sử dụng.', 'The usage was important at work.'),
  ('vary', '/ˈveəri/', 'Làm cho khác nhau, thay đổi, biến đổi.', 'You should vary your diet to stay healthy.'),
  ('victory', '/ˈvɪktəri/', 'Sự chiến thắng, sự thắng cuộc; thắng lợi.', 'Hard work led to victory in the race.'),
  ('viewpoint', '/ˈvjuːpɔɪnt/', 'Chỗ đứng nhìn tốt, chỗ dễ nhìn.', 'From this viewpoint, the lake looks larger.'),
  ('violence', '/ˈvaɪələns/', 'Sự dữ dội, sự mãnh liệt; tính hung dữ.', 'Violence is never an acceptable solution.'),
  ('visa', '/ˈviːzə/', 'thị thực; visa', 'I need to renew my visa before traveling next month.'),
  ('vision', '/ˈvɪʒn/', 'Sự nhìn; sức nhìn, tầm nhìn.', 'She has a very clear vision of the future.'),
  ('vitamin', '/ˈvɪtəmɪn/', 'Sinh tố, chất bổ, vi-ta-min.', 'This fruit has a lot of vitamin C.'),
  ('voting', '/ˈvəʊtɪŋ/', 'Sự bỏ phiếu, sự bầu cử, sự biểu quyết.', 'Voting will start at noon today.'),
  ('wander', '/ˈwɒndə(r)/', 'Đi thơ thẩn, đi lang thang.', 'We like to wander about the old streets.'),
  ('warming', '/ˈwɔːmɪŋ/', 'Sự làm ấm, sự hâm, sự hơ, sự sưởi ấm.', 'A little warming helped on the cold morning.'),
  ('weakness', '/ˈwiːknəs/', 'Tính chất yếu, tính yếu đuối, tính yếu ớt; sự ốm yếu.', 'Fatigue is his main weakness after long workdays.'),
  ('wealth', '/welθ/', 'Sự giàu có, sự giàu sang.', 'A man of wealth lives in luxury.'),
  ('welfare', '/ˈwelfeə(r)/', 'Hạnh phúc; phúc lợi.', 'The government works for the welfare of citizens.'),
  ('wheat', '/wiːt/', 'Cây lúa mì.', 'The wheat grew tall after the rain.'),
  ('whisper', '/ˈwɪspɜː/', 'tiếng nói thầm, tiếng xì xào (của lá... ); tiếng vi vu xào xạc (của gió... ).', 'I heard a whisper from the garden.'),
  ('wildlife', '/ˈwaɪldlaɪf/', 'Những thú vật, chim muông... hoang dã.', 'Wildlife needs clean water and safe land.'),
  ('wire', '/ˈwaɪə(r)/', 'Dây (kim loại).', 'They used silver wire to fix the fence.'),
  ('wisdom', '/ˈwɪzdəm/', 'Tính khôn ngoan, trí tuệ.', 'Wisdom comes from listening and learning every day.'),
  ('withdraw', '/wɪðˈdrɔː/', 'Rút, rút khỏi.', 'Please withdraw your hand from your pocket.'),
  ('witness', '/ˈwɪtnəs/', 'Sự làm chứng.', 'The judge called him to witness the truth.'),
  ('workforce', '/ˈwɜːkfɔːs/', 'Lực lượng lao động.', 'The workforce is trained and experienced.'),
  ('workplace', '/ˈwɜːkpleɪs/', 'nơi làm việc; môi trường làm việc', 'The word workplace is used in English.'),
  ('workshop', '/ˈwɜːkʃɒp/', 'Xưởng.', 'A workshop helped the team.'),
  ('worm', '/wɜːm/', 'Giun; sâu, trùng.', 'A worm crawled across the wet path.'),
  ('wound', '/wuːnd/', 'Quá khứ và phân từ quá khứ của wind#Ngoại động từ 2', 'He wound the rope around the post.'),
  ('wrap', '/ræp/', 'Khăn choàng; áo choàng.', 'She wore a warm wool wrap.'),
  ('wrist', '/rɪst/', 'Cổ tay.', 'The wrist was useful in class.'),
  ('zone', '/zəʊn/', 'Đới.', 'The plants grow well in this tropical zone.')
) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)
ON CONFLICT (MaBo, TuGoc) DO NOTHING;

-- Ngân hàng câu hỏi TOEIC Part 5 (BR-02: đúng 1 đáp án đúng/câu)
DO $$
DECLARE
  v_qtv INTEGER;
  v_ch  INTEGER;
  v_bkt INTEGER;
BEGIN
  SELECT q.MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1;
  SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Ms. Tanaka _____ to the main office every Monday morning.' LIMIT 1;
  IF v_ch IS NULL THEN
    INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
    VALUES ('en', v_qtv, 'A1', 'Ms. Tanaka _____ to the main office every Monday morning.', 'Chủ ngữ ngôi thứ 3 số ít (Ms. Tanaka) + ''every Monday'' dùng thì Hiện tại đơn -> goes.')
    RETURNING MaCH INTO v_ch;
    INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES
      (v_ch, 'go', FALSE, 1),
      (v_ch, 'goes', TRUE, 2),
      (v_ch, 'going', FALSE, 3),
      (v_ch, 'gone', FALSE, 4);
  END IF;
  SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE LoaiKiemTra = 'DayDu' ORDER BY MaBKT LIMIT 1;
  IF v_bkt IS NOT NULL THEN
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 1) ON CONFLICT DO NOTHING;
  END IF;
END $$;
DO $$
DECLARE
  v_qtv INTEGER;
  v_ch  INTEGER;
  v_bkt INTEGER;
BEGIN
  SELECT q.MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1;
  SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Please submit your travel receipt _____ Friday afternoon.' LIMIT 1;
  IF v_ch IS NULL THEN
    INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
    VALUES ('en', v_qtv, 'A1', 'Please submit your travel receipt _____ Friday afternoon.', 'Giới từ ''by + mốc thời gian'' mang nghĩa ''trước hoặc chậm nhất vào lúc''.')
    RETURNING MaCH INTO v_ch;
    INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES
      (v_ch, 'by', TRUE, 1),
      (v_ch, 'at', FALSE, 2),
      (v_ch, 'on', FALSE, 3),
      (v_ch, 'of', FALSE, 4);
  END IF;
  SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE LoaiKiemTra = 'DayDu' ORDER BY MaBKT LIMIT 1;
  IF v_bkt IS NOT NULL THEN
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 2) ON CONFLICT DO NOTHING;
  END IF;
END $$;
DO $$
DECLARE
  v_qtv INTEGER;
  v_ch  INTEGER;
  v_bkt INTEGER;
BEGIN
  SELECT q.MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1;
  SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The marketing team _____ the new product brochure since last week.' LIMIT 1;
  IF v_ch IS NULL THEN
    INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
    VALUES ('en', v_qtv, 'A2', 'The marketing team _____ the new product brochure since last week.', 'Có dấu hiệu ''since last week'' nên dùng thì Hiện tại hoàn thành (has prepared).')
    RETURNING MaCH INTO v_ch;
    INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES
      (v_ch, 'prepares', FALSE, 1),
      (v_ch, 'prepared', FALSE, 2),
      (v_ch, 'has prepared', TRUE, 3),
      (v_ch, 'preparing', FALSE, 4);
  END IF;
  SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE LoaiKiemTra = 'DayDu' ORDER BY MaBKT LIMIT 1;
  IF v_bkt IS NOT NULL THEN
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 3) ON CONFLICT DO NOTHING;
  END IF;
END $$;
DO $$
DECLARE
  v_qtv INTEGER;
  v_ch  INTEGER;
  v_bkt INTEGER;
BEGIN
  SELECT q.MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1;
  SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'All employees must wear their identification badges _____ entering the building.' LIMIT 1;
  IF v_ch IS NULL THEN
    INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
    VALUES ('en', v_qtv, 'A2', 'All employees must wear their identification badges _____ entering the building.', 'Sau ''while'' có thể rút gọn chủ ngữ bằng V-ing (while entering).')
    RETURNING MaCH INTO v_ch;
    INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES
      (v_ch, 'while', TRUE, 1),
      (v_ch, 'during', FALSE, 2),
      (v_ch, 'between', FALSE, 3),
      (v_ch, 'despite', FALSE, 4);
  END IF;
  SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE LoaiKiemTra = 'DayDu' ORDER BY MaBKT LIMIT 1;
  IF v_bkt IS NOT NULL THEN
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 4) ON CONFLICT DO NOTHING;
  END IF;
END $$;
DO $$
DECLARE
  v_qtv INTEGER;
  v_ch  INTEGER;
  v_bkt INTEGER;
BEGIN
  SELECT q.MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1;
  SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Our customer service representative responded _____ to the client''s inquiry.' LIMIT 1;
  IF v_ch IS NULL THEN
    INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
    VALUES ('en', v_qtv, 'A2', 'Our customer service representative responded _____ to the client''s inquiry.', 'Cần trạng từ (promptly) để bổ nghĩa cho động từ ''responded''.')
    RETURNING MaCH INTO v_ch;
    INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES
      (v_ch, 'prompt', FALSE, 1),
      (v_ch, 'promptly', TRUE, 2),
      (v_ch, 'promptness', FALSE, 3),
      (v_ch, 'prompted', FALSE, 4);
  END IF;
  SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE LoaiKiemTra = 'DayDu' ORDER BY MaBKT LIMIT 1;
  IF v_bkt IS NOT NULL THEN
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 5) ON CONFLICT DO NOTHING;
  END IF;
END $$;
DO $$
DECLARE
  v_qtv INTEGER;
  v_ch  INTEGER;
  v_bkt INTEGER;
BEGIN
  SELECT q.MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1;
  SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'If the shipment _____ before noon, we can inspect the goods today.' LIMIT 1;
  IF v_ch IS NULL THEN
    INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
    VALUES ('en', v_qtv, 'B1', 'If the shipment _____ before noon, we can inspect the goods today.', 'Câu điều kiện loại 1: mệnh đề If chia Hiện tại đơn (arrives).')
    RETURNING MaCH INTO v_ch;
    INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES
      (v_ch, 'arrives', TRUE, 1),
      (v_ch, 'arrived', FALSE, 2),
      (v_ch, 'will arrive', FALSE, 3),
      (v_ch, 'arriving', FALSE, 4);
  END IF;
  SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE LoaiKiemTra = 'DayDu' ORDER BY MaBKT LIMIT 1;
  IF v_bkt IS NOT NULL THEN
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 6) ON CONFLICT DO NOTHING;
  END IF;
END $$;
DO $$
DECLARE
  v_qtv INTEGER;
  v_ch  INTEGER;
  v_bkt INTEGER;
BEGIN
  SELECT q.MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1;
  SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The quarterly financial report _____ by the senior auditor yesterday.' LIMIT 1;
  IF v_ch IS NULL THEN
    INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
    VALUES ('en', v_qtv, 'B1', 'The quarterly financial report _____ by the senior auditor yesterday.', 'Câu bị động quá khứ đơn (có ''by the senior auditor'' và ''yesterday'') -> was reviewed.')
    RETURNING MaCH INTO v_ch;
    INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES
      (v_ch, 'reviews', FALSE, 1),
      (v_ch, 'reviewed', FALSE, 2),
      (v_ch, 'was reviewed', TRUE, 3),
      (v_ch, 'has reviewed', FALSE, 4);
  END IF;
  SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE LoaiKiemTra = 'DayDu' ORDER BY MaBKT LIMIT 1;
  IF v_bkt IS NOT NULL THEN
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 7) ON CONFLICT DO NOTHING;
  END IF;
END $$;
DO $$
DECLARE
  v_qtv INTEGER;
  v_ch  INTEGER;
  v_bkt INTEGER;
BEGIN
  SELECT q.MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1;
  SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'Mr. Park requested an _____ of the contract deadline due to supply delays.' LIMIT 1;
  IF v_ch IS NULL THEN
    INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
    VALUES ('en', v_qtv, 'B1', 'Mr. Park requested an _____ of the contract deadline due to supply delays.', 'Sau mạo từ ''an'' cần một danh từ -> extension (sự gia hạn).')
    RETURNING MaCH INTO v_ch;
    INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES
      (v_ch, 'extend', FALSE, 1),
      (v_ch, 'extended', FALSE, 2),
      (v_ch, 'extensive', FALSE, 3),
      (v_ch, 'extension', TRUE, 4);
  END IF;
  SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE LoaiKiemTra = 'DayDu' ORDER BY MaBKT LIMIT 1;
  IF v_bkt IS NOT NULL THEN
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 8) ON CONFLICT DO NOTHING;
  END IF;
END $$;
DO $$
DECLARE
  v_qtv INTEGER;
  v_ch  INTEGER;
  v_bkt INTEGER;
BEGIN
  SELECT q.MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1;
  SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = '_____ the tight budget, the engineering division delivered the upgrade on schedule.' LIMIT 1;
  IF v_ch IS NULL THEN
    INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
    VALUES ('en', v_qtv, 'B2', '_____ the tight budget, the engineering division delivered the upgrade on schedule.', 'Trước cụm danh từ (''the tight budget'') dùng giới từ ''Despite''.')
    RETURNING MaCH INTO v_ch;
    INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES
      (v_ch, 'Although', FALSE, 1),
      (v_ch, 'Despite', TRUE, 2),
      (v_ch, 'However', FALSE, 3),
      (v_ch, 'Unless', FALSE, 4);
  END IF;
  SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE LoaiKiemTra = 'DayDu' ORDER BY MaBKT LIMIT 1;
  IF v_bkt IS NOT NULL THEN
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 9) ON CONFLICT DO NOTHING;
  END IF;
END $$;
DO $$
DECLARE
  v_qtv INTEGER;
  v_ch  INTEGER;
  v_bkt INTEGER;
BEGIN
  SELECT q.MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1;
  SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = 'The board recommended that every regional branch _____ its quarterly audit procedures.' LIMIT 1;
  IF v_ch IS NULL THEN
    INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
    VALUES ('en', v_qtv, 'B2', 'The board recommended that every regional branch _____ its quarterly audit procedures.', 'Cấu trúc giả định ''recommend that + S + V(nguyên mẫu không to)'' -> revise.')
    RETURNING MaCH INTO v_ch;
    INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES
      (v_ch, 'revises', FALSE, 1),
      (v_ch, 'revised', FALSE, 2),
      (v_ch, 'revise', TRUE, 3),
      (v_ch, 'revising', FALSE, 4);
  END IF;
  SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE LoaiKiemTra = 'DayDu' ORDER BY MaBKT LIMIT 1;
  IF v_bkt IS NOT NULL THEN
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, 10) ON CONFLICT DO NOTHING;
  END IF;
END $$;

COMMIT;
