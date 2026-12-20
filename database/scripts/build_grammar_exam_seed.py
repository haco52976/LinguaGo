"""
ETL Script: Generate idempotent PostgreSQL seed for TOEIC/CEFR A1-B2 Grammar Lessons
(BAI_HOC with LoaiKyNang='NguPhap') and TOEIC Part 5-6 Assessment Bank
(CAU_HOI, PHUONG_AN, BAI_KIEM_TRA, BAI_KIEM_TRA_CAU_HOI).
"""

import json
from pathlib import Path

OUT_SQL = Path(__file__).resolve().parent.parent / "seeds" / "003_seed_grammar_toeic.sql"


def esc(val: str) -> str:
    return "'" + str(val).replace("'", "''") + "'"


GRAMMAR_LESSONS = [
    # ======================== A1 (6 lessons) ========================
    {
        "level": "A1",
        "order": 101,
        "title": "Thì Hiện tại đơn (Present Simple) trong lịch trình & quy định",
        "formula": "S + V(s/es) / S + do(es) not + V0",
        "summary": "Diễn tả thói quen, lịch trình cố định, sự thật hiển nhiên và quy định công ty.",
        "usage": [
            "Lịch tàu xe, giờ làm việc cố định (The office opens at 8:30 AM).",
            "Sự thật chung và quy trình vận hành chuẩn trong doanh nghiệp.",
        ],
        "signalWords": ["always", "usually", "every day", "often", "quarterly", "regularly"],
        "commonMistake": "Quên thêm -s/-es với chủ ngữ ngôi thứ 3 số ít (he/she/it/the company).",
        "examples": [
            {"en": "Our department holds a briefing every Monday morning.", "vi": "Phòng ban chúng tôi tổ chức họp giao ban vào mỗi sáng thứ Hai."},
            {"en": "The shuttle bus departs from the main gate at 7:45 AM.", "vi": "Xe buýt đưa đón khởi hành từ cổng chính lúc 7:45 sáng."},
        ],
        "miniQuiz": {
            "q": "The customer service desk _____ at 6:00 PM on weekdays.",
            "opts": ["close", "closes", "closing", "closed"],
            "ans": 1,
            "exp": "Chủ ngữ số ít 'The customer service desk' + lịch trình cố định -> dùng Hiện tại đơn 'closes'.",
        },
    },
    {
        "level": "A1",
        "order": 102,
        "title": "Thì Hiện tại tiếp diễn (Present Continuous) cho kế hoạch gần",
        "formula": "S + am/is/are + V-ing",
        "summary": "Diễn tả hành động đang diễn ra lúc nói hoặc dự án tạm thời đang triển khai.",
        "usage": [
            "Sự việc đang diễn ra ngay tại thời điểm nói (currently, at the moment).",
            "Kế hoạch đã sắp xếp chắc chắn trong tương lai gần.",
        ],
        "signalWords": ["now", "currently", "at the moment", "this week", "right now"],
        "commonMistake": "Dùng V-ing với động từ trạng thái (know, believe, belong, own).",
        "examples": [
            {"en": "We are currently upgrading the warehouse inventory software.", "vi": "Chúng tôi hiện đang nâng cấp phần mềm quản lý kho."},
            {"en": "Ms. Tran is meeting the supplier tomorrow afternoon.", "vi": "Cô Trần sẽ gặp nhà cung cấp vào chiều mai."},
        ],
        "miniQuiz": {
            "q": "The IT team _____ the server room right now.",
            "opts": ["inspect", "inspects", "is inspecting", "inspected"],
            "ans": 2,
            "exp": "Có dấu hiệu 'right now' -> chia Hiện tại tiếp diễn 'is inspecting'.",
        },
    },
    {
        "level": "A1",
        "order": 103,
        "title": "Danh từ đếm được, không đếm được & Mạo từ (a/an/the)",
        "formula": "a/an + N(số ít) | the + N(xác định) | much/little + N(không đếm được)",
        "summary": "Phân biệt danh từ đếm được và không đếm được thường gặp trong TOEIC (equipment, information, advice).",
        "usage": [
            "Dùng 'a/an' trước danh từ đếm được số ít nhắc lần đầu.",
            "Không thêm -s vào danh từ không đếm được như information, equipment, luggage, furniture.",
        ],
        "signalWords": ["a/an", "the", "many / few", "much / little", "a piece of"],
        "commonMistake": "Viết sai 'informations' hoặc 'equipments' trong bài thi TOEIC Part 5.",
        "examples": [
            {"en": "Please submit an updated resume before Friday.", "vi": "Vui lòng nộp sơ yếu lý lịch đã cập nhật trước thứ Sáu."},
            {"en": "The lab purchased new testing equipment last month.", "vi": "Phòng thí nghiệm đã mua thiết bị kiểm thử mới vào tháng trước."},
        ],
        "miniQuiz": {
            "q": "Could you send me _____ information about the training schedule?",
            "opts": ["an", "many", "some", "a few"],
            "ans": 2,
            "exp": "'information' là danh từ không đếm được nên chỉ đi với 'some' (không dùng an/many/a few).",
        },
    },
    {
        "level": "A1",
        "order": 104,
        "title": "Đại từ nhân xưng, Sở hữu & Phản thân (Pronouns)",
        "formula": "Subject (I/he) | Object (me/him) | Possessive Adj (my/his) + N | Reflexive (myself/himself)",
        "summary": "Chọn đúng dạng đại từ theo vị trí trong câu — dạng bài xuất hiện đều đặn 2-3 câu mỗi đề TOEIC.",
        "usage": [
            "Tính từ sở hữu (their, its, our) luôn đứng trước danh từ.",
            "Đại từ phản thân (themselves, himself) dùng khi chủ ngữ và tân ngữ là cùng một đối tượng hoặc để nhấn mạnh.",
        ],
        "signalWords": ["by oneself", "on one's own", "their + N", "theirs"],
        "commonMistake": "Nhầm lẫn giữa 'its' (của nó) và 'it's' (it is).",
        "examples": [
            {"en": "All employees must wear their identification badges inside the building.", "vi": "Tất cả nhân viên phải đeo thẻ nhận diện của họ trong tòa nhà."},
            {"en": "The director himself reviewed every budget proposal.", "vi": "Chính giám đốc đã xem xét từng bản đề xuất ngân sách."},
        ],
        "miniQuiz": {
            "q": "The company announced that _____ new branch will open in Da Nang.",
            "opts": ["it", "its", "it's", "itself"],
            "ans": 1,
            "exp": "Trước cụm danh từ 'new branch' cần tính từ sở hữu 'its'.",
        },
    },
    {
        "level": "A1",
        "order": 105,
        "title": "Giới từ chỉ thời gian & nơi chốn (in / on / at)",
        "formula": "at (giờ/điểm cụ thể) | on (ngày/thứ/bề mặt) | in (tháng/năm/không gian kín)",
        "summary": "Dùng chuẩn 3 giới từ cốt lõi in, on, at cho lịch họp, hạn chót và địa điểm.",
        "usage": [
            "at + giờ (at 9:00 AM), địa điểm cụ thể (at the reception desk).",
            "on + ngày cụ thể (on May 15), thứ (on Tuesday), tầng (on the 3rd floor).",
            "in + tháng/quý/năm (in October, in 2026), thành phố (in Hanoi).",
        ],
        "signalWords": ["at 9 AM", "on Monday", "on the 2nd floor", "in Q3"],
        "commonMistake": "Dùng 'in' thay vì 'on' trước ngày có kèm tháng (đúng: on June 10).",
        "examples": [
            {"en": "The quarterly audit begins on April 12 at 9:00 AM.", "vi": "Đợt kiểm toán quý bắt đầu vào ngày 12 tháng 4 lúc 9:00 sáng."},
            {"en": "Conference Room B is located on the fourth floor.", "vi": "Phòng họp B nằm ở tầng bốn."},
        ],
        "miniQuiz": {
            "q": "The annual shareholders' meeting will take place _____ Friday morning.",
            "opts": ["in", "at", "on", "to"],
            "ans": 2,
            "exp": "Trước thứ trong tuần (dù có thêm morning) luôn dùng giới từ 'on'.",
        },
    },
    {
        "level": "A1",
        "order": 106,
        "title": "Động từ khuyết thiếu cơ bản (can / must / should / may)",
        "formula": "S + Modal Verb + V0 (nguyên mẫu không to)",
        "summary": "Diễn tả khả năng, nghĩa vụ, lời khuyên và sự cho phép trong thông báo văn phòng.",
        "usage": [
            "must / have to: quy định bắt buộc (Visitors must sign in).",
            "should: lời khuyên, khuyến nghị (You should back up your files).",
            "may / can: sự cho phép hoặc khả năng.",
        ],
        "signalWords": ["must", "should", "may", "can", "cannot"],
        "commonMistake": "Chia động từ có -s hoặc thêm 'to' sau động từ khuyết thiếu (sai: must to submit).",
        "examples": [
            {"en": "All expense receipts must be submitted within five business days.", "vi": "Mọi hóa đơn chi phí phải được nộp trong vòng năm ngày làm việc."},
            {"en": "Staff members may use the lounge during lunch breaks.", "vi": "Nhân viên có thể sử dụng phòng chờ trong giờ nghỉ trưa."},
        ],
        "miniQuiz": {
            "q": "Applicants must _____ the online form before the deadline.",
            "opts": ["completes", "complete", "completing", "to complete"],
            "ans": 1,
            "exp": "Sau động từ khuyết thiếu 'must' luôn dùng động từ nguyên mẫu không to 'complete'.",
        },
    },
    # ======================== A2 (6 lessons) ========================
    {
        "level": "A2",
        "order": 101,
        "title": "Thì Quá khứ đơn vs Hiện tại hoàn thành trong báo cáo",
        "formula": "Past Simple: S + V2/ed | Present Perfect: S + have/has + V3/ed",
        "summary": "Phân biệt mốc thời gian đã chấm dứt trong quá khứ với kết quả kéo dài tới hiện tại.",
        "usage": [
            "Quá khứ đơn đi với mốc thời gian xác định (yesterday, last year, in 2024, ago).",
            "Hiện tại hoàn thành đi với since, for, already, yet, recently, over the past 3 years.",
        ],
        "signalWords": ["last quarter", "ago", "since", "for", "recently", "so far"],
        "commonMistake": "Dùng Hiện tại hoàn thành với mốc quá khứ cụ thể như 'yesterday' hoặc 'last month'.",
        "examples": [
            {"en": "Sales rose by 12% last quarter.", "vi": "Doanh số đã tăng 12% vào quý trước."},
            {"en": "Our company has expanded into four new markets since 2023.", "vi": "Công ty chúng tôi đã mở rộng sang bốn thị trường mới kể từ năm 2023."},
        ],
        "miniQuiz": {
            "q": "Ms. Linh _____ as the regional manager since 2022.",
            "opts": ["worked", "works", "has worked", "is working"],
            "ans": 2,
            "exp": "Có 'since 2022' chỉ hành động kéo dài từ quá khứ đến hiện tại -> dùng 'has worked'.",
        },
    },
    {
        "level": "A2",
        "order": 102,
        "title": "So sánh hơn & So sánh nhất (Comparatives & Superlatives)",
        "formula": "adj-er / more + adj + than | the + adj-est / the most + adj",
        "summary": "So sánh hiệu suất, chi phí và sản phẩm — rất phổ biến trong TOEIC Part 5 và Part 7.",
        "usage": [
            "Tính từ ngắn thêm -er/-est; tính từ dài dùng more/most.",
            "Nhấn mạnh mức độ so sánh hơn bằng 'much / far / significantly + comparative'.",
        ],
        "signalWords": ["than", "the most", "much more", "by far", "of all"],
        "commonMistake": "Dùng 'more' cùng lúc với đuôi '-er' (sai: more faster) hoặc dùng 'very' trước so sánh hơn.",
        "examples": [
            {"en": "The new printer is significantly faster than the previous model.", "vi": "Máy in mới nhanh hơn đáng kể so với mẫu trước đó."},
            {"en": "This is the most cost-effective logistics route available.", "vi": "Đây là tuyến vận tải tiết kiệm chi phí nhất hiện có."},
        ],
        "miniQuiz": {
            "q": "The revised software runs _____ efficiently than the older version.",
            "opts": ["most", "more", "very", "too"],
            "ans": 1,
            "exp": "Có 'than' và trạng từ dài 'efficiently' -> dùng so sánh hơn 'more'.",
        },
    },
    {
        "level": "A2",
        "order": 103,
        "title": "Danh động từ (V-ing) vs Động từ nguyên mẫu (To-V)",
        "formula": "enjoy/avoid/consider/recommend + V-ing | decide/plan/expect/agree + to-V",
        "summary": "Nhận diện nhanh động từ nào theo sau bởi V-ing và động từ nào theo sau bởi To-V.",
        "usage": [
            "Sau mọi giới từ (by, for, without, in addition to, look forward to) luôn dùng V-ing.",
            "Nhóm động từ mục đích/dự định (plan, decide, promise, fail, offer) đi với to-V.",
        ],
        "signalWords": ["consider + V-ing", "look forward to + V-ing", "decide + to V", "in order to + V"],
        "commonMistake": "Dùng 'look forward to hear' thay vì 'look forward to hearing' (vì 'to' ở đây là giới từ).",
        "examples": [
            {"en": "We are considering relocating our regional warehouse.", "vi": "Chúng tôi đang cân nhắc di dời kho khu vực."},
            {"en": "The board agreed to approve the additional marketing budget.", "vi": "Hội đồng quản trị đã đồng ý phê duyệt ngân sách tiếp thị bổ sung."},
        ],
        "miniQuiz": {
            "q": "We look forward to _____ with your engineering team next month.",
            "opts": ["collaborate", "collaborating", "collaborated", "collaboration"],
            "ans": 1,
            "exp": "Cụm 'look forward to' kết thúc bằng giới từ 'to' -> theo sau bởi V-ing 'collaborating'.",
        },
    },
    {
        "level": "A2",
        "order": 104,
        "title": "Từ loại (Word Families): Danh – Động – Tính – Trạng",
        "formula": "Det + Adv + Adj + Noun | Verb + Adv",
        "summary": "Dạng câu hỏi chiếm tỷ trọng cao nhất trong TOEIC Part 5 (khoảng 25-30% đề).",
        "usage": [
            "Sau mạo từ (a/an/the) hoặc tính từ sở hữu (our/their) cần Danh từ (hoặc Adj + Noun).",
            "Trạng từ (-ly) bổ nghĩa cho động từ, tính từ, hoặc cả câu.",
        ],
        "signalWords": ["-tion/-ment (N)", "-ive/-al/-able (Adj)", "-ly (Adv)", "-ize/-ate (V)"],
        "commonMistake": "Chọn tính từ thay vì trạng từ khi đứng trước một tính từ khác (đúng: highly competitive).",
        "examples": [
            {"en": "The team delivered an impressively detailed presentation.", "vi": "Nhóm đã trình bày một bài thuyết trình chi tiết đầy ấn tượng."},
            {"en": "Regular maintenance ensures the reliability of all machines.", "vi": "Bảo trì định kỳ đảm bảo độ tin cậy của toàn bộ máy móc."},
        ],
        "miniQuiz": {
            "q": "Please review the contract _____ before signing the final copy.",
            "opts": ["care", "careful", "carefully", "carefulness"],
            "ans": 2,
            "exp": "Cần trạng từ bổ nghĩa cho động từ 'review' -> chọn 'carefully'.",
        },
    },
    {
        "level": "A2",
        "order": 105,
        "title": "Liên từ đẳng lập & Tương quan (Conjunctions)",
        "formula": "both A and B | either A or B | neither A nor B | not only A but also B",
        "summary": "Kết nối các thành phần song song trong câu hợp đồng và email công việc.",
        "usage": [
            "Cấu trúc song song: hai vế A và B phải cùng loại từ hoặc cấu trúc ngữ pháp.",
            "Với either...or / neither...nor, động từ chia theo chủ ngữ gần nhất (B).",
        ],
        "signalWords": ["both...and", "either...or", "neither...nor", "not only...but also"],
        "commonMistake": "Ghép sai cặp như 'either...and' hoặc 'neither...or'.",
        "examples": [
            {"en": "The package includes both free installation and a two-year warranty.", "vi": "Gói dịch vụ bao gồm cả lắp đặt miễn phí và bảo hành hai năm."},
            {"en": "Neither the manager nor the assistants were informed of the delay.", "vi": "Cả quản lý lẫn các trợ lý đều không được thông báo về sự chậm trễ."},
        ],
        "miniQuiz": {
            "q": "Customers may pay _____ by credit card or via bank transfer.",
            "opts": ["both", "either", "neither", "not only"],
            "ans": 1,
            "exp": "Có 'or' phía sau -> đi theo cặp tương quan 'either ... or'.",
        },
    },
    {
        "level": "A2",
        "order": 106,
        "title": "Sự hòa hợp giữa Chủ ngữ và Động từ (Subject-Verb Agreement)",
        "formula": "N1 + prep + N2 -> V chia theo N1 | Each/Every + N(số ít) -> V(số ít)",
        "summary": "Xác định đúng chủ ngữ chính khi câu có cụm giới từ dài xen giữa.",
        "usage": [
            "Bỏ qua cụm giới từ (of..., in..., with...) để tìm danh từ làm chủ ngữ chính.",
            "'A number of + N(số nhiều)' chia số nhiều, nhưng 'The number of + N(số nhiều)' chia số ít.",
        ],
        "signalWords": ["each of", "every", "the number of", "a number of", "along with"],
        "commonMistake": "Chia động từ theo danh từ đứng ngay trước động từ thay vì chủ ngữ chính.",
        "examples": [
            {"en": "The list of approved vendors is updated every Friday.", "vi": "Danh sách các nhà cung cấp được duyệt được cập nhật mỗi thứ Sáu."},
            {"en": "The number of online orders has doubled this quarter.", "vi": "Số lượng đơn hàng trực tuyến đã tăng gấp đôi trong quý này."},
        ],
        "miniQuiz": {
            "q": "Each of the conference rooms _____ equipped with a smart projector.",
            "opts": ["are", "is", "were", "have"],
            "ans": 1,
            "exp": "Chủ ngữ 'Each of + N(số nhiều)' luôn chia động từ số ít -> 'is'.",
        },
    },
    # ======================== B1 (6 lessons) ========================
    {
        "level": "B1",
        "order": 101,
        "title": "Câu bị động (Passive Voice) trong thông báo & quy trình",
        "formula": "S + be + V3/ed (+ by Agent)",
        "summary": "Nhấn mạnh đối tượng chịu tác động — cấu trúc cực phổ biến trong thông báo nội bộ TOEIC.",
        "usage": [
            "Nhận diện bị động: sau chỗ trống thường KHÔNG có tân ngữ trực tiếp (thay vào đó là giới từ/trạng từ).",
            "Bị động với Modal Verbs: must/should/will + be + V3/ed.",
        ],
        "signalWords": ["by", "be + V3/ed", "is scheduled to", "was approved"],
        "commonMistake": "Dùng bị động cho nội động từ như happen, occur, arrive, consist.",
        "examples": [
            {"en": "All defective units will be replaced free of charge.", "vi": "Mọi sản phẩm lỗi sẽ được thay thế miễn phí."},
            {"en": "The merger agreement was signed by both CEOs yesterday.", "vi": "Thỏa thuận sáp nhập đã được ký bởi hai CEO vào hôm qua."},
        ],
        "miniQuiz": {
            "q": "The updated employee handbook _____ to all staff tomorrow.",
            "opts": ["will distribute", "will be distributed", "distributes", "is distributing"],
            "ans": 1,
            "exp": "Chủ ngữ 'handbook' (vật) không tự phân phát và sau chỗ trống là giới từ 'to' -> bị động 'will be distributed'.",
        },
    },
    {
        "level": "B1",
        "order": 102,
        "title": "Câu điều kiện loại 1, 2, 3 (Conditionals)",
        "formula": "Type 1: If + Present, will + V0 | Type 2: If + V2/were, would + V0 | Type 3: If + had V3, would have V3",
        "summary": "Diễn tả điều kiện thương mại, giả định kinh doanh và tình huống không có thật trong quá khứ.",
        "usage": [
            "Loại 1: điều kiện có thể xảy ra (If you order 50 units, we will offer a 10% discount).",
            "Loại 2: giả định trái hiện tại (If we had more staff, we would finish earlier).",
            "Loại 3: giả định trái quá khứ (If they had checked the invoice, they would have noticed the error).",
        ],
        "signalWords": ["if", "unless", "provided that", "as long as", "in case"],
        "commonMistake": "Dùng 'will' ngay trong mệnh đề 'if' (sai: If it will rain).",
        "examples": [
            {"en": "If the shipment arrives before noon, we will dispatch it today.", "vi": "Nếu lô hàng đến trước trưa, chúng tôi sẽ gửi đi ngay hôm nay."},
            {"en": "Unless you submit the claim by Friday, it will not be processed.", "vi": "Trừ khi bạn nộp yêu cầu trước thứ Sáu, hồ sơ sẽ không được xử lý."},
        ],
        "miniQuiz": {
            "q": "If the client _____ the proposal earlier, we would have started production.",
            "opts": ["approves", "approved", "had approved", "would approve"],
            "ans": 2,
            "exp": "Mệnh đề chính dùng 'would have started' (Điều kiện loại 3) -> mệnh đề If dùng Quá khứ hoàn thành 'had approved'.",
        },
    },
    {
        "level": "B1",
        "order": 103,
        "title": "Mệnh đề quan hệ (Relative Clauses: who / which / whose / where)",
        "formula": "N(người) + who/whom | N(vật) + which | N + whose + N | N(nơi) + where + S + V",
        "summary": "Bổ nghĩa chính xác cho danh từ trong câu dài của TOEIC Part 5–7.",
        "usage": [
            "'whose + N' diễn tả sở hữu cho cả người và vật.",
            "Không dùng 'that' sau dấu phẩy (mệnh đề quan hệ không xác định) hoặc sau giới từ.",
        ],
        "signalWords": ["who", "whom", "which", "whose", "where", "in which"],
        "commonMistake": "Dùng 'that' sau dấu phẩy hoặc nhầm 'which' với 'where' (where + mệnh đề đủ S-V-O).",
        "examples": [
            {"en": "The candidate whose portfolio impressed the panel was hired immediately.", "vi": "Ứng viên có hồ sơ năng lực gây ấn tượng với hội đồng đã được tuyển ngay lập tức."},
            {"en": "The summit, which was originally set for May, has been postponed.", "vi": "Hội nghị thượng đỉnh, vốn dự kiến vào tháng 5, đã bị hoãn."},
        ],
        "miniQuiz": {
            "q": "We are looking for a consultant _____ experience covers international tax law.",
            "opts": ["who", "whom", "whose", "which"],
            "ans": 2,
            "exp": "Trước danh từ 'experience' cần đại từ quan hệ sở hữu 'whose'.",
        },
    },
    {
        "level": "B1",
        "order": 104,
        "title": "Liên từ vs Giới từ chỉ nhượng bộ & nguyên nhân",
        "formula": "Although / Because + S + V | Despite / Because of / Due to + Noun/V-ing",
        "summary": "Cặp bẫy kinh điển xuất hiện gần như trong MỌI đề thi TOEIC.",
        "usage": [
            "Nhượng bộ: Although / Even though / Whereas + Mệnh đề vs Despite / In spite of + Cụm danh từ.",
            "Nguyên nhân: Because / Since / As + Mệnh đề vs Because of / Due to / Owing to + Cụm danh từ.",
        ],
        "signalWords": ["although vs despite", "because vs due to", "while vs during"],
        "commonMistake": "Viết 'Despite of' (thừa 'of') hoặc dùng 'Despite' trước cả mệnh đề có chủ ngữ + động từ.",
        "examples": [
            {"en": "Despite the heavy rain, the outdoor trade fair drew over 2,000 visitors.", "vi": "Mặc dù mưa lớn, hội chợ thương mại ngoài trời vẫn thu hút hơn 2.000 khách."},
            {"en": "The flight was delayed because technical checks took longer than expected.", "vi": "Chuyến bay bị trễ vì công tác kiểm tra kỹ thuật kéo dài hơn dự kiến."},
        ],
        "miniQuiz": {
            "q": "_____ the tight deadline, the design team delivered all mockups on time.",
            "opts": ["Although", "Despite", "Even though", "Because"],
            "ans": 1,
            "exp": "Phía sau là cụm danh từ 'the tight deadline' (không có động từ chia thì) -> chọn giới từ 'Despite'.",
        },
    },
    {
        "level": "B1",
        "order": 105,
        "title": "Phân từ hiện tại (V-ing) & Phân từ quá khứ (V-ed) làm tính từ",
        "formula": "V-ing (gây ra cảm giác / chủ động) | V-ed (cảm thấy / bị động)",
        "summary": "Phân biệt cặp tính từ phân từ (interested/interesting, attached/attaching, enclosed).",
        "usage": [
            "V-ing mô tả bản chất sự vật/sự việc (an encouraging report, a demanding schedule).",
            "V-ed mô tả cảm xúc con người hoặc trạng thái bị động (satisfied customers, enclosed documents).",
        ],
        "signalWords": ["attached", "enclosed", "satisfied", "challenging", "revised"],
        "commonMistake": "Nhầm lẫn giữa 'attaching file' (sai) và 'attached file' (tệp được đính kèm - đúng).",
        "examples": [
            {"en": "Please find the revised contract attached to this email.", "vi": "Vui lòng xem hợp đồng đã chỉnh sửa được đính kèm trong email này."},
            {"en": "The quarterly results were very encouraging for investors.", "vi": "Kết quả quý rất đáng khích lệ đối với các nhà đầu tư."},
        ],
        "miniQuiz": {
            "q": "All _____ passengers should proceed immediately to Gate 14.",
            "opts": ["delay", "delaying", "delayed", "delays"],
            "ans": 2,
            "exp": "Hành khách bị trễ chuyến (mang nghĩa bị động) -> dùng quá khứ phân từ 'delayed'.",
        },
    },
    {
        "level": "B1",
        "order": 106,
        "title": "Thì Quá khứ hoàn thành & Tương lai hoàn thành",
        "formula": "Past Perfect: S + had + V3/ed (before + Past) | Future Perfect: S + will have + V3/ed (by + Future)",
        "summary": "Diễn tả trình tự 2 mốc thời gian trong quá khứ hoặc cột mốc hoàn tất trong tương lai.",
        "usage": [
            "Quá khứ hoàn thành: hành động xảy ra TRƯỚC một hành động quá khứ khác.",
            "Tương lai hoàn thành: hành động sẽ hoàn tất TRƯỚC một mốc tương lai ('by next Friday', 'by the end of Q4').",
        ],
        "signalWords": ["by the time", "prior to", "by next year", "already...before"],
        "commonMistake": "Dùng Hiện tại hoàn thành thay vì Tương lai hoàn thành khi có mốc tương lai 'by next month'.",
        "examples": [
            {"en": "By the time the auditor arrived, the team had compiled all ledgers.", "vi": "Vào lúc kiểm toán viên đến, nhóm đã tổng hợp xong toàn bộ sổ cái."},
            {"en": "By December, we will have trained 500 regional technicians.", "vi": "Tính đến tháng 12, chúng tôi sẽ đã đào tạo xong 500 kỹ thuật viên khu vực."},
        ],
        "miniQuiz": {
            "q": "By the end of this year, the factory _____ over one million units.",
            "opts": ["produces", "produced", "will have produced", "has produced"],
            "ans": 2,
            "exp": "Có mốc hoàn tất tương lai 'By the end of this year' -> dùng Tương lai hoàn thành 'will have produced'.",
        },
    },
    # ======================== B2 (6 lessons) ========================
    {
        "level": "B2",
        "order": 101,
        "title": "Đảo ngữ Câu điều kiện (Should / Were / Had)",
        "formula": "Should + S + V0 | Were + S + (to V) | Had + S + V3/ed",
        "summary": "Bỏ 'If' và đảo trợ động từ lên đầu câu — văn phong trang trọng chuẩn TOEIC 800+.",
        "usage": [
            "Should you have any questions, please contact us (= If you should have...).",
            "Had we known about the shortage, we would have ordered earlier (= If we had known...).",
        ],
        "signalWords": ["Should you...", "Were we to...", "Had the team..."],
        "commonMistake": "Dùng 'If' cùng lúc với đảo ngữ (sai: If should you need...).",
        "examples": [
            {"en": "Should you require further assistance, please dial extension 204.", "vi": "Nếu quý khách cần hỗ trợ thêm, vui lòng bấm số máy lẻ 204."},
            {"en": "Had the shipment left on schedule, it would have cleared customs yesterday.", "vi": "Giá như lô hàng rời cảng đúng lịch, nó đã thông quan hôm qua rồi."},
        ],
        "miniQuiz": {
            "q": "_____ you wish to cancel your subscription, please notify us 14 days in advance.",
            "opts": ["Should", "Had", "Were", "Unless"],
            "ans": 0,
            "exp": "Sau chủ ngữ là động từ nguyên mẫu 'wish' (điều kiện loại 1 đảo ngữ) -> dùng 'Should'.",
        },
    },
    {
        "level": "B2",
        "order": 102,
        "title": "Thức giả định (Subjunctive Mood) trong đề xuất & yêu cầu",
        "formula": "suggest / recommend / insist / require / essential + that + S + (should) + V0",
        "summary": "Động từ sau 'that' luôn ở dạng nguyên mẫu không chia (kể cả với he/she/it hay bị động 'be + V3').",
        "usage": [
            "Động từ: recommend, suggest, propose, request, demand, insist, stipulate.",
            "Tính từ: essential, imperative, mandatory, advisable, crucial + that + S + V0.",
        ],
        "signalWords": ["recommend that", "essential that", "insist that", "be + V3"],
        "commonMistake": "Chia '-s' hoặc 'is' sau 'that' trong câu giả định (sai: recommend that he submits -> đúng: submit).",
        "examples": [
            {"en": "The safety committee recommended that every lab technician wear goggles.", "vi": "Ủy ban an toàn khuyến nghị mọi kỹ thuật viên phòng thí nghiệm phải đeo kính bảo hộ."},
            {"en": "It is imperative that the final report be submitted before 5:00 PM.", "vi": "Điều bắt buộc là báo cáo cuối cùng phải được nộp trước 5 giờ chiều."},
        ],
        "miniQuiz": {
            "q": "The legal department requested that the clause _____ revised immediately.",
            "opts": ["is", "was", "be", "being"],
            "ans": 2,
            "exp": "Cấu trúc thức giả định 'requested that + S + (should) be + V3' -> chọn 'be'.",
        },
    },
    {
        "level": "B2",
        "order": 103,
        "title": "Rút gọn Mệnh đề quan hệ & Mệnh đề phân từ",
        "formula": "Chủ động: V-ing | Bị động: V3/ed | Mục đích/Số thứ tự: to-V",
        "summary": "Rút gọn câu dài trong báo cáo tài chính và hợp đồng để đọc hiểu nhanh ở TOEIC Part 6–7.",
        "usage": [
            "Rút gọn mệnh đề quan hệ: The staff (who are) working overtime -> working overtime.",
            "Rút gọn mệnh đề trạng ngữ cùng chủ ngữ: Having reviewed the data, the CFO approved the deal.",
        ],
        "signalWords": ["V-ing...", "V3/ed...", "Having + V3...", "the first to V"],
        "commonMistake": "Tạo phân từ lơ lửng (dangling participle) khi 2 vế không cùng chủ ngữ.",
        "examples": [
            {"en": "Applications received after June 30 will not be considered.", "vi": "Các hồ sơ nhận được sau ngày 30 tháng 6 sẽ không được xem xét."},
            {"en": "Having secured Series B funding, the startup opened two new offices.", "vi": "Sau khi huy động thành công vòng Series B, công ty khởi nghiệp đã mở thêm hai văn phòng."},
        ],
        "miniQuiz": {
            "q": "Any expenses _____ during the business trip will be reimbursed.",
            "opts": ["incur", "incurring", "incurred", "incurs"],
            "ans": 2,
            "exp": "Rút gọn mệnh đề quan hệ bị động 'which are incurred' -> chọn 'incurred'.",
        },
    },
    {
        "level": "B2",
        "order": 104,
        "title": "Đảo ngữ với Trạng từ phủ định (Not only / Rarely / Seldom)",
        "formula": "Negative Adv + Auxiliary + S + V",
        "summary": "Nhấn mạnh ý trong bài diễn văn, thông cáo báo chí và báo cáo phân tích cấp B2.",
        "usage": [
            "Not only did the product boost revenue, but it also cut support costs.",
            "Rarely / Seldom / Never / Little / Only after + Trợ động từ + S + V.",
        ],
        "signalWords": ["Not only", "Rarely", "Seldom", "Never", "Under no circumstances"],
        "commonMistake": "Quên đảo trợ động từ (do/does/did/have) lên trước chủ ngữ sau 'Not only'.",
        "examples": [
            {"en": "Not only did the campaign exceed its target, but it also won an industry award.", "vi": "Chiến dịch không chỉ vượt mục tiêu mà còn giành giải thưởng ngành."},
            {"en": "Under no circumstances should confidential client data be shared externally.", "vi": "Trong mọi trường hợp tuyệt đối không được chia sẻ dữ liệu khách hàng mật ra bên ngoài."},
        ],
        "miniQuiz": {
            "q": "Rarely _____ such strong demand for eco-friendly packaging.",
            "opts": ["we have seen", "have we seen", "we saw", "did we saw"],
            "ans": 1,
            "exp": "Trạng từ phủ định 'Rarely' đứng đầu câu -> đảo trợ động từ 'have' lên trước chủ ngữ 'we'.",
        },
    },
    {
        "level": "B2",
        "order": 105,
        "title": "Trạng từ liên kết (However / Therefore / Nevertheless / Moreover)",
        "formula": "Clause 1; however, Clause 2. | Clause 1. Therefore, Clause 2.",
        "summary": "Phân biệt trạng từ liên kết (đi với dấu chấm/chấm phẩy) với liên từ phụ thuộc (nối 2 mệnh đề trong 1 câu).",
        "usage": [
            "Tương phản: however, nevertheless, nonetheless, conversely.",
            "Hệ quả: therefore, consequently, accordingly, thus.",
            "Bổ sung: furthermore, moreover, in addition.",
        ],
        "signalWords": ["; however,", ". Therefore,", ". Nevertheless,", ". Furthermore,"],
        "commonMistake": "Dùng dấu phẩy đơn nối 2 mệnh đề với 'however' (comma splice) thay vì dấu chấm phẩy hoặc dấu chấm.",
        "examples": [
            {"en": "Raw material costs rose sharply; nevertheless, retail prices remained unchanged.", "vi": "Chi phí nguyên liệu tăng mạnh; tuy nhiên, giá bán lẻ vẫn giữ nguyên."},
            {"en": "Demand surged in Q3. Consequently, we expanded night-shift production.", "vi": "Nhu cầu tăng vọt trong quý 3. Do đó, chúng tôi đã mở rộng sản xuất ca đêm."},
        ],
        "miniQuiz": {
            "q": "The prototype passed all stress tests; _____, mass production will begin in July.",
            "opts": ["although", "therefore", "despite", "unless"],
            "ans": 1,
            "exp": "Đứng sau dấu chấm phẩy và trước dấu phẩy chỉ kết quả -> dùng trạng từ liên kết 'therefore'.",
        },
    },
    {
        "level": "B2",
        "order": 106,
        "title": "Mệnh đề danh ngữ (Noun Clauses: that / whether / what / whoever)",
        "formula": "What + V / Whether + S + V + (or not) / Whoever + V -> đóng vai trò Chủ ngữ hoặc Tân ngữ",
        "summary": "Phân biệt chính xác 'what' (= the thing that), 'that' (mệnh đề đủ), và 'whether' (liệu có... hay không).",
        "usage": [
            "Dùng 'whether' (không dùng 'if') khi đứng đầu câu làm chủ ngữ, sau giới từ, hoặc đi ngay với 'or not'.",
            "Dùng 'what' khi mệnh đề thiếu chủ ngữ hoặc tân ngữ; dùng 'that' khi mệnh đề đã đầy đủ thành phần.",
        ],
        "signalWords": ["whether ... or not", "what matters is", "whoever", "that + S + V + O"],
        "commonMistake": "Dùng 'that' thay vì 'what' khi phía sau thiếu tân ngữ (sai: I heard that he said -> đúng: what he said).",
        "examples": [
            {"en": "Whether the merger proceeds depends on regulatory approval.", "vi": "Liệu thương vụ sáp nhập có tiếp tục hay không phụ thuộc vào sự phê duyệt của cơ quan quản lý."},
            {"en": "Please forward the invoice to whoever handles vendor payments.", "vi": "Vui lòng chuyển hóa đơn cho bất kỳ ai phụ trách thanh toán nhà cung cấp."},
        ],
        "miniQuiz": {
            "q": "The committee has not yet decided _____ to renew the lease for another five years.",
            "opts": ["that", "what", "whether", "which"],
            "ans": 2,
            "exp": "Chỉ sự phân vân lựa chọn trước 'to-V' -> chỉ dùng 'whether' (không dùng if/that trước to-V).",
        },
    },
]

# 48 TOEIC Part 5-6 Questions (12 per CEFR level A1, A2, B1, B2)
EXAM_QUESTIONS = {
    "A1": [
        ("The reception desk _____ at 8:00 AM from Monday to Friday.", ["open", "opens", "opening", "opened"], 1, "Chủ ngữ số ít 'The reception desk' + lịch cố định -> Hiện tại đơn 'opens'."),
        ("Ms. Lan is _____ an email to the client right now.", ["write", "writes", "writing", "written"], 2, "Có 'right now' và 'is' -> Hiện tại tiếp diễn 'writing'."),
        ("We need to buy new office _____ for the conference room.", ["furniture", "furnitures", "a furniture", "many furniture"], 0, "'furniture' là danh từ không đếm được -> không thêm -s hoặc a/many."),
        ("Please bring _____ employee badge to the security gate.", ["you", "your", "yours", "yourself"], 1, "Trước danh từ 'employee badge' cần tính từ sở hữu 'your'."),
        ("The training workshop starts _____ 2:30 PM in Room 402.", ["in", "on", "at", "by"], 2, "Trước giờ cụ thể luôn dùng giới từ 'at'."),
        ("All visitors must _____ at the front desk upon arrival.", ["register", "registers", "registering", "to register"], 0, "Sau động từ khuyết thiếu 'must' dùng động từ nguyên mẫu 'register'."),
        ("Our new warehouse is located _____ the industrial park.", ["on", "at", "in", "to"], 2, "Bên trong một khu vực rộng (industrial park) -> dùng 'in'."),
        ("There _____ twelve computers in the training lab.", ["is", "are", "was", "be"], 1, "Danh từ số nhiều 'twelve computers' -> dùng 'are'."),
        ("Mr. Park _____ to Singapore for a conference last week.", ["fly", "flies", "flew", "flying"], 2, "Mốc quá khứ 'last week' -> Quá khứ đơn 'flew'."),
        ("Could you give _____ a copy of the quarterly report?", ["I", "my", "me", "mine"], 2, "Sau động từ 'give' cần đại từ tân ngữ 'me'."),
        ("The store is closed _____ Sundays.", ["in", "at", "on", "for"], 2, "Trước thứ trong tuần luôn dùng 'on'."),
        ("She _____ her own business five years ago.", ["start", "starts", "started", "starting"], 2, "Có 'five years ago' -> chia Quá khứ đơn 'started'."),
    ],
    "A2": [
        ("Our company _____ over 200 engineers since it opened in 2020.", ["hired", "hires", "has hired", "is hiring"], 2, "Có 'since 2020' -> dùng Hiện tại hoàn thành 'has hired'."),
        ("The new laptop model is much _____ than the previous version.", ["light", "lighter", "lightest", "more light"], 1, "Tính từ ngắn 1 âm tiết + 'than' -> so sánh hơn 'lighter'."),
        ("We are considering _____ our customer support hours.", ["extend", "to extend", "extending", "extended"], 2, "Động từ 'consider' luôn đi với V-ing -> 'extending'."),
        ("The marketing team prepared a very _____ presentation.", ["impress", "impression", "impressive", "impressively"], 2, "Trước danh từ 'presentation' cần tính từ 'impressive'."),
        ("Customers can choose _____ express delivery or standard shipping.", ["both", "either", "neither", "not only"], 1, "Cặp liên từ tương quan 'either ... or'."),
        ("The number of international clients _____ increased this year.", ["have", "has", "are", "were"], 1, "Cụm 'The number of + N số nhiều' luôn chia động từ số ít 'has'."),
        ("Please check the invoice _____ before approving the payment.", ["care", "careful", "carefully", "carefulness"], 2, "Bổ nghĩa cho động từ 'check' cần trạng từ 'carefully'."),
        ("The director decided _____ the product launch until October.", ["postpone", "to postpone", "postponing", "postponed"], 1, "Động từ 'decide' đi với 'to-V' -> 'to postpone'."),
        ("This hotel offers the _____ conference facilities in the city.", ["good", "better", "best", "most good"], 2, "Có 'the' và phạm vi 'in the city' -> so sánh nhất 'best'."),
        ("We look forward to _____ your feedback on the draft.", ["receive", "receiving", "received", "reception"], 1, "Sau 'look forward to' dùng V-ing -> 'receiving'."),
        ("Each of the applicants _____ required to take a short test.", ["are", "is", "were", "have"], 1, "Chủ ngữ 'Each of + N số nhiều' chia động từ số ít 'is'."),
        ("Neither the CEO nor the vice presidents _____ attending the dinner.", ["is", "are", "was", "has been"], 1, "Với 'neither...nor', động từ chia theo chủ ngữ gần nhất 'vice presidents' (số nhiều) -> 'are'."),
    ],
    "B1": [
        ("All travel expenses will _____ within ten working days.", ["reimburse", "be reimbursed", "reimbursing", "have reimbursed"], 1, "Chủ ngữ 'expenses' (vật) -> câu bị động 'will be reimbursed'."),
        ("If the shipment _____ on time, we will notify the warehouse.", ["arrive", "arrives", "arrived", "will arrive"], 1, "Điều kiện loại 1: mệnh đề If chia Hiện tại đơn 'arrives'."),
        ("The engineer _____ designed this sensor won a national award.", ["which", "whom", "who", "whose"], 2, "Đại từ quan hệ làm chủ ngữ chỉ người -> 'who'."),
        ("_____ the budget cuts, the R&D lab completed the prototype.", ["Although", "Even though", "Despite", "Because"], 2, "Theo sau là cụm danh từ 'the budget cuts' -> dùng giới từ 'Despite'."),
        ("Please review the _____ schedule before booking your flight.", ["attach", "attaching", "attached", "attachment"], 2, "Lịch trình được đính kèm (bị động) -> dùng quá khứ phân từ 'attached'."),
        ("By the time the CEO arrived, the board _____ the resolution.", ["signed", "has signed", "had signed", "will sign"], 2, "Xảy ra trước một hành động quá khứ khác -> Quá khứ hoàn thành 'had signed'."),
        ("The conference was postponed _____ severe weather conditions.", ["because", "since", "due to", "although"], 2, "Trước cụm danh từ 'severe weather conditions' -> dùng 'due to'."),
        ("We are hiring a specialist _____ background includes cloud security.", ["who", "whom", "whose", "which"], 2, "Chỉ sở hữu trước danh từ 'background' -> 'whose'."),
        ("By next quarter, the company _____ three new retail stores.", ["opens", "opened", "will have opened", "is opening"], 2, "Có mốc hoàn tất tương lai 'By next quarter' -> Tương lai hoàn thành 'will have opened'."),
        ("If we had checked the figures earlier, we _____ the error.", ["would catch", "would have caught", "caught", "will catch"], 1, "Điều kiện loại 3 -> mệnh đề chính dùng 'would have caught'."),
        ("Customers were very _____ with the speed of the repair service.", ["satisfy", "satisfying", "satisfied", "satisfaction"], 2, "Diễn tả cảm xúc của khách hàng (người) -> tính từ đuôi -ed 'satisfied'."),
        ("The proposal, _____ was drafted in March, needs minor edits.", ["that", "which", "what", "who"], 1, "Mệnh đề quan hệ không xác định (sau dấu phẩy) chỉ vật -> bắt buộc dùng 'which'."),
    ],
    "B2": [
        ("_____ you need any clarification regarding the contract, please email us.", ["Should", "Had", "Were", "Unless"], 0, "Đảo ngữ điều kiện loại 1 với động từ nguyên mẫu 'need' -> 'Should'."),
        ("The auditor insisted that the financial statement _____ revised today.", ["is", "was", "be", "being"], 2, "Thức giả định 'insisted that + S + (should) be + V3' -> 'be'."),
        ("Orders _____ before 3:00 PM qualify for same-day dispatch.", ["place", "placing", "placed", "to place"], 2, "Rút gọn mệnh đề quan hệ bị động 'which are placed' -> 'placed'."),
        ("Not only _____ the deadline, but the team also stayed under budget.", ["they met", "did they meet", "met they", "have they meet"], 1, "Đảo ngữ sau 'Not only' ở quá khứ -> 'did they meet'."),
        ("Shipping costs rose sharply; _____, our profit margin remained stable.", ["although", "despite", "nevertheless", "because"], 2, "Trạng từ liên kết đứng sau dấu chấm phẩy chỉ sự tương phản -> 'nevertheless'."),
        ("The board has not decided _____ to acquire the regional distributor.", ["if", "that", "whether", "what"], 2, "Trước 'to-V' chỉ sự phân vân -> dùng 'whether'."),
        ("_____ the firm invested in automation earlier, costs would be lower now.", ["Should", "Had", "Were", "Did"], 1, "Đảo ngữ điều kiện hỗn hợp (loại 3 + loại 2): 'Had + S + V3'."),
        ("It is essential that every applicant _____ two letters of reference.", ["submits", "submit", "submitted", "submitting"], 1, "Thức giả định 'It is essential that + S + V0' -> 'submit'."),
        ("_____ the market survey, the directors approved the new product line.", ["Having reviewed", "Reviewed", "Reviewing of", "To review"], 0, "Rút gọn mệnh đề phân từ hoàn thành chủ động (xảy ra trước hành động chính) -> 'Having reviewed'."),
        ("Seldom _____ such a rapid turnaround in quarterly earnings.", ["analysts witness", "have analysts witnessed", "analysts have witnessed", "did analysts witnessed"], 1, "Đảo ngữ với trạng từ phủ định 'Seldom' -> 'have analysts witnessed'."),
        ("Please forward any billing inquiries to _____ manages corporate accounts.", ["who", "whom", "whoever", "whichever"], 2, "Mệnh đề danh ngữ sau giới từ 'to' đóng vai trò chủ ngữ của 'manages' -> 'whoever'."),
        ("The merger was approved; _____, both companies will unify their IT systems.", ["consequently", "even though", "whereas", "in spite of"], 0, "Trạng từ liên kết chỉ hệ quả đứng sau dấu chấm phẩy -> 'consequently'."),
    ],
}

EXAM_META = [
    ("A1", "Đề TOEIC Part 5 — Nền tảng Ngữ pháp A1 (12 câu)", "DayDu", 10),
    ("A2", "Đề TOEIC Part 5 — Thì & Từ loại công sở A2 (12 câu)", "DayDu", 10),
    ("B1", "Đề TOEIC Part 5–6 — Bị động, Điều kiện & Mệnh đề B1 (12 câu)", "DayDu", 12),
    ("B2", "Đề TOEIC Part 5–6 — Đảo ngữ, Giả định & Liên từ B2 (12 câu)", "DayDu", 15),
]


def main():
    lines = [
        "-- ============================================================================",
        "-- Seed 003: TOEIC/CEFR A1-B2 Grammar Lessons (24) & Exam Questions (48 MCQs)",
        "-- Idempotent PostgreSQL seed obeying BR-02 (1 correct option per question)",
        "-- ============================================================================",
        "BEGIN;",
        "",
        "-- Clean legacy plain-text grammar stub so all 24 lessons use structured JSON",
        "DELETE FROM BAI_HOC WHERE LoaiKyNang = 'NguPhap' AND NoiDung NOT LIKE '{%';",
        "",
        "-- 1. Insert 24 Grammar Lessons into BAI_HOC (6 per CEFR level A1-B2)",
    ]

    for g in GRAMMAR_LESSONS:
        content_json = json.dumps(
            {
                "formula": g["formula"],
                "summary": g["summary"],
                "usage": g["usage"],
                "signalWords": g["signalWords"],
                "commonMistake": g["commonMistake"],
                "examples": g["examples"],
                "miniQuiz": g["miniQuiz"],
            },
            ensure_ascii=False,
        )
        lines.append(
            f"""INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, ThuTu, TrangThai)
SELECT MaKH, {esc(g['title'])}, 'NguPhap', {esc(content_json)}, {g['order']}, 'DaXuatBan'
FROM KHOA_HOC WHERE CapDo = {esc(g['level'])} LIMIT 1
ON CONFLICT (MaKH, ThuTu) DO UPDATE SET
  TieuDe = EXCLUDED.TieuDe,
  NoiDung = EXCLUDED.NoiDung,
  TrangThai = 'DaXuatBan';"""
        )

    lines.append("")
    lines.append("-- 2. Insert 4 CEFR TOEIC Assessments + 48 MCQs + 192 Options (idempotent)")
    lines.append("DO $$")
    lines.append("DECLARE")
    lines.append("    v_qtv INT;")
    lines.append("    v_bkt INT;")
    lines.append("    v_ch  INT;")
    lines.append("BEGIN")
    lines.append("    SELECT MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG LIMIT 1;")

    for level, title, loai, mins in EXAM_META:
        lines.append(f"    -- Level {level} Exam")
        lines.append(f"    SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE TieuDe = {esc(title)} LIMIT 1;")
        lines.append("    IF v_bkt IS NULL THEN")
        lines.append(
            f"        INSERT INTO BAI_KIEM_TRA (MaNN, MaQTV, TieuDe, CapDo, LoaiKiemTra, ThoiGianPhut, TrangThai) "
            f"VALUES ('en', v_qtv, {esc(title)}, {esc(level)}, {esc(loai)}, {mins}, 'DaXuatBan') RETURNING MaBKT INTO v_bkt;"
        )
        lines.append("    END IF;")

        for q_idx, (q_text, opts, ans_idx, exp) in enumerate(EXAM_QUESTIONS[level], start=1):
            lines.append(f"    SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = {esc(q_text)} LIMIT 1;")
            lines.append("    IF v_ch IS NULL THEN")
            lines.append(
                f"        INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich) "
                f"VALUES ('en', v_qtv, {esc(level)}, {esc(q_text)}, {esc(exp)}) RETURNING MaCH INTO v_ch;"
            )
            for o_idx, o_text in enumerate(opts, start=1):
                is_right = "TRUE" if (o_idx - 1) == ans_idx else "FALSE"
                lines.append(
                    f"        INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) "
                    f"VALUES (v_ch, {esc(o_text)}, {is_right}, {o_idx}) ON CONFLICT (MaCH, ThuTu) DO NOTHING;"
                )
            lines.append("    END IF;")
            lines.append(
                f"    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) "
                f"VALUES (v_bkt, v_ch, {q_idx}) ON CONFLICT DO NOTHING;"
            )

    lines.append("END $$;")
    lines.append("")
    lines.append("COMMIT;")

    OUT_SQL.parent.mkdir(parents=True, exist_ok=True)
    OUT_SQL.write_text("\n".join(lines), encoding="utf-8")
    print(f"Generated {OUT_SQL} ({len(GRAMMAR_LESSONS)} grammar lessons, {sum(len(v) for v in EXAM_QUESTIONS.values())} MCQs)")


if __name__ == "__main__":
    main()
