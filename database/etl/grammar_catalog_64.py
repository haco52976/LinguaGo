"""
Curated 64 CEFR A1-B2 TOEIC Grammar Topics (16 per level, grouped into 4-5 categories/level)
Mapped directly against openlanguageprofiles/olp-en-cefrj (CEFR-J Grammar Profile)
and seikaikyo/toeic-practice grammar keys.
"""


def _topic(
    level,
    order,
    category,
    grammar_key,
    cefrj_ref,
    title,
    formula,
    summary,
    usage,
    signals,
    mistake,
    examples,
    quiz_q,
    quiz_opts,
    quiz_ans,
    quiz_exp,
):
    return {
        "level": level,
        "order": order,
        "category": category,
        "grammarKey": grammar_key,
        "cefrjRef": cefrj_ref,
        "title": title,
        "formula": formula,
        "summary": summary,
        "usage": usage,
        "signalWords": signals,
        "commonMistake": mistake,
        "examples": [{"en": e[0], "vi": e[1]} for e in examples],
        "miniQuiz": {"q": quiz_q, "opts": quiz_opts, "ans": quiz_ans, "exp": quiz_exp},
    }


GRAMMAR_CATALOG_64 = [
    # =========================================================================
    # CEFR A1 — 16 CHUYÊN ĐỀ (5 nhóm chủ điểm)
    # =========================================================================
    _topic(
        "A1", 101, "Các thì & Động từ cốt lõi", "verb_tense", "PP.I_am / EX.there_is",
        "Động từ To Be & Cấu trúc There is / There are",
        "S + am/is/are + N/Adj | There is + N(số ít) / There are + N(số nhiều)",
        "Giới thiệu chức danh, trạng thái, vị trí văn phòng và mô tả số lượng vật hiện diện.",
        ["Giới thiệu nhân sự, phòng ban, trạng thái dự án (The report is ready).", "Mô tả cơ sở vật chất bằng There is/There are (There are 3 meeting rooms)."],
        ["am/is/are", "there is", "there are", "here is"],
        "Dùng 'There is' trước danh từ số nhiều hoặc quên 'be' trước tính từ (sai: The office busy).",
        [
            ("There are twelve workstations in the new design studio.", "Có mười hai bàn làm việc trong phòng thiết kế mới."),
            ("Our reception desk is right next to the main elevator.", "Quầy lễ tân của chúng tôi nằm ngay cạnh thang máy chính."),
        ],
        "There _____ several brochures on the reception counter.",
        ["is", "are", "be", "was"], 1,
        "Danh từ số nhiều 'several brochures' nên đi với 'There are'."
    ),
    _topic(
        "A1", 102, "Các thì & Động từ cốt lõi", "verb_tense", "TA.pres_simple",
        "Thì Hiện tại đơn (Present Simple) trong lịch trình & quy định",
        "S + V(s/es) | S + do/does not + V0",
        "Diễn tả lịch trình cố định, thói quen làm việc, sự thật hiển nhiên và nội quy doanh nghiệp.",
        ["Giờ mở cửa, lịch tàu xe, lịch họp định kỳ (The office opens at 8:30 AM).", "Mô tả nhiệm vụ thường xuyên của phòng ban hoặc cá nhân."],
        ["always", "usually", "every day", "quarterly", "regularly"],
        "Quên chia -s/-es với chủ ngữ ngôi thứ 3 số ít (he/she/it/the company).",
        [
            ("Our department holds a briefing every Monday morning.", "Phòng ban chúng tôi tổ chức họp giao ban vào mỗi sáng thứ Hai."),
            ("The shuttle bus departs from the main gate at 7:45 AM.", "Xe buýt đưa đón khởi hành từ cổng chính lúc 7:45 sáng."),
        ],
        "The customer service desk _____ at 6:00 PM on weekdays.",
        ["close", "closes", "closing", "closed"], 1,
        "Chủ ngữ số ít 'The customer service desk' + lịch trình cố định → dùng Hiện tại đơn 'closes'."
    ),
    _topic(
        "A1", 103, "Các thì & Động từ cốt lõi", "verb_tense", "TA.pres_prog",
        "Thì Hiện tại tiếp diễn (Present Continuous) cho kế hoạch gần",
        "S + am/is/are + V-ing",
        "Diễn tả hành động đang diễn ra lúc nói, dự án tạm thời hoặc lịch hẹn chắc chắn sắp tới.",
        ["Hành động đang diễn ra ngay lúc này (currently, right now).", "Kế hoạch đã ấn định thời gian trong tương lai gần (tomorrow, next week)."],
        ["now", "currently", "at the moment", "this week", "right now"],
        "Chia V-ing với động từ trạng thái (know, own, belong, believe).",
        [
            ("We are currently upgrading the warehouse inventory software.", "Chúng tôi hiện đang nâng cấp phần mềm quản lý kho."),
            ("Ms. Tran is meeting the supplier tomorrow afternoon.", "Cô Trần sẽ gặp nhà cung cấp vào chiều mai."),
        ],
        "The IT team _____ the server room right now.",
        ["inspect", "inspects", "is inspecting", "inspected"], 2,
        "Có dấu hiệu 'right now' → dùng Hiện tại tiếp diễn 'is inspecting'."
    ),
    _topic(
        "A1", 104, "Các thì & Động từ cốt lõi", "verb_tense", "TA.past_simple",
        "Thì Quá khứ đơn (Past Simple) tường thuật sự kiện đã kết thúc",
        "S + V2/ed | S + did not + V0",
        "Diễn tả hành động, giao dịch hoặc cuộc họp đã hoàn tất tại mốc thời gian xác định trong quá khứ.",
        ["Báo cáo số liệu tuần/tháng/quý trước (last month, yesterday, in 2024).", "Kể lại chuỗi sự việc đã xảy ra theo trình tự thời gian."],
        ["yesterday", "last week", "ago", "in 2023", "last quarter"],
        "Vẫn chia V2/ed sau trợ động từ 'did/didn't' (sai: didn't received → đúng: didn't receive).",
        [
            ("Mr. Park flew to Singapore for a trade conference last week.", "Ông Park đã bay sang Singapore dự hội chợ thương mại tuần trước."),
            ("The supplier delivered the spare parts two days ago.", "Nhà cung cấp đã giao linh kiện thay thế hai ngày trước."),
        ],
        "Our branch _____ a new customer loyalty program last month.",
        ["launch", "launches", "launched", "launching"], 2,
        "Mốc quá khứ xác định 'last month' → chia Quá khứ đơn 'launched'."
    ),
    _topic(
        "A1", 105, "Tương lai & Động từ khuyết thiếu", "verb_tense", "TA.future_will",
        "Thì Tương lai đơn: Will vs Be Going To",
        "S + will + V0 | S + am/is/are going to + V0",
        "Diễn tả thông báo, quyết định ngay lúc nói (will) và kế hoạch đã định trước (be going to).",
        ["'will + V0' dùng trong thông báo chính thức, cam kết dịch vụ, dự đoán.", "'be going to + V0' dùng cho kế hoạch đã chuẩn bị sẵn hoặc dấu hiệu rõ ràng."],
        ["tomorrow", "next month", "soon", "in the future", "shortly"],
        "Thêm 'to' sau 'will' hoặc chia động từ có -s sau 'will'.",
        [
            ("The accounting team will release the payroll report tomorrow.", "Nhóm kế toán sẽ phát hành báo cáo bảng lương vào ngày mai."),
            ("We are going to renovate the second-floor lounge next quarter.", "Chúng tôi dự định cải tạo phòng chờ tầng hai vào quý tới."),
        ],
        "The technician _____ inspect the air conditioner this afternoon.",
        ["will", "is", "has", "going"], 0,
        "Trước động từ nguyên mẫu 'inspect' dùng trợ động từ tương lai 'will'."
    ),
    _topic(
        "A1", 106, "Tương lai & Động từ khuyết thiếu", "verb_tense", "MD.can_may",
        "Động từ khuyết thiếu chỉ khả năng & xin phép (Can / Could / May)",
        "S + can/could/may + V0",
        "Diễn tả năng lực, đề nghị lịch sự và sự cho phép trong giao tiếp công sở.",
        ["'May / Could' dùng cho yêu cầu lịch sự với khách hàng và cấp trên.", "'Can / Cannot' diễn tả khả năng vận hành hoặc điều được phép."],
        ["can", "could", "may", "might", "be able to"],
        "Dùng 'can' chung với 'will' (sai: will can → đúng: will be able to).",
        [
            ("Staff members may use the lounge during lunch breaks.", "Nhân viên có thể sử dụng phòng chờ trong giờ nghỉ trưa."),
            ("Could you forward the updated invoice to the client?", "Bạn có thể chuyển tiếp hóa đơn cập nhật cho khách hàng không?"),
        ],
        "Visitors _____ park in the guest area near the east entrance.",
        ["may", "are", "have", "were"], 0,
        "Diễn tả sự cho phép trước động từ nguyên mẫu 'park' → dùng 'may'."
    ),
    _topic(
        "A1", 107, "Tương lai & Động từ khuyết thiếu", "verb_tense", "MD.must_should",
        "Nghĩa vụ & Lời khuyên (Must / Have to / Should)",
        "S + must/should + V0 | S + have/has to + V0",
        "Phân biệt quy định bắt buộc (must/have to) với khuyến nghị (should) trong nội quy công ty.",
        ["'must' / 'must not': quy định bắt buộc hoặc điều nghiêm cấm.", "'should' / 'ought to': lời khuyên hữu ích, khuyến nghị thao tác tốt."],
        ["must", "have to", "should", "must not", "don't have to"],
        "Nhầm 'must not' (cấm tuyệt đối) với 'don't have to' (không cần thiết phải làm).",
        [
            ("All employees must wear their identification badges inside the building.", "Tất cả nhân viên phải đeo thẻ nhận diện trong tòa nhà."),
            ("You should back up your project files before updating the system.", "Bạn nên sao lưu tệp dự án trước khi cập nhật hệ thống."),
        ],
        "Applicants must _____ the online registration form before Friday.",
        ["completes", "complete", "completing", "to complete"], 1,
        "Sau động từ khuyết thiếu 'must' luôn dùng động từ nguyên mẫu không to 'complete'."
    ),
    _topic(
        "A1", 108, "Danh từ, Mạo từ & Lượng từ", "quantifier", "DT.uncountable",
        "Danh từ đếm được & Không đếm được kinh điển trong TOEIC",
        "Countable: a/an + N(số ít), N-s | Uncountable: NO a/an, NO -s",
        "Nhận diện nhóm danh từ không đếm được thường hay gài bẫy nhất trong TOEIC.",
        ["Danh từ không đếm được hay gặp: information, equipment, furniture, luggage, advice, staff, news.", "Luôn chia động từ số ít với danh từ không đếm được."],
        ["information", "equipment", "furniture", "luggage", "advice"],
        "Thêm -s vào 'equipments', 'informations', 'furnitures' hoặc đặt 'a/an' phía trước.",
        [
            ("The lab purchased new testing equipment last month.", "Phòng thí nghiệm đã mua thiết bị kiểm thử mới vào tháng trước."),
            ("We need to order office furniture for the new branch.", "Chúng ta cần đặt mua nội thất văn phòng cho chi nhánh mới."),
        ],
        "The brochure provides useful _____ about our warranty policy.",
        ["information", "informations", "an information", "many information"], 0,
        "'information' là danh từ không đếm được → không thêm -s, không dùng 'an' hay 'many'."
    ),
    _topic(
        "A1", 109, "Danh từ, Mạo từ & Lượng từ", "quantifier", "DT.articles",
        "Mạo từ (a / an / the / Ø)",
        "a/an + N(đếm được số ít chưa xác định) | the + N(đã xác định / duy nhất)",
        "Dùng đúng mạo từ theo âm đầu (a university / an hour) và ngữ cảnh xác định.",
        ["'an' đứng trước âm nguyên âm (an hour, an email, an honest review).", "'the' dùng khi cả người nói và người nghe đều biết rõ đối tượng hoặc trước so sánh nhất."],
        ["a/an", "the", "an hour", "a uniform", "the first"],
        "Chọn 'a/an' theo chữ cái viết thay vì âm đọc (đúng: an MBA, a university).",
        [
            ("Please submit an updated resume before the Friday deadline.", "Vui lòng nộp sơ yếu lý lịch đã cập nhật trước hạn thứ Sáu."),
            ("The manager approved the travel request this morning.", "Người quản lý đã phê duyệt yêu cầu công tác sáng nay."),
        ],
        "Ms. Rivera will give _____ opening speech at the annual summit.",
        ["a", "an", "many", "few"], 1,
        "Trước cụm danh từ số ít bắt đầu bằng âm nguyên âm 'opening' dùng 'an'."
    ),
    _topic(
        "A1", 110, "Danh từ, Mạo từ & Lượng từ", "quantifier", "DT.some_any_much",
        "Lượng từ cơ bản (some / any / many / much / a few / a little)",
        "many / a few + N(đếm được số nhiều) | much / a little + N(không đếm được)",
        "Chọn đúng lượng từ đi kèm danh từ đếm được hoặc không đếm được trong câu khẳng định/phủ định.",
        ["'some' dùng trong câu khẳng định và câu mời/đề nghị lịch sự; 'any' dùng trong phủ định và nghi vấn.", "'a few / a little' mang nghĩa tích cực (một vài/một ít), còn 'few / little' mang nghĩa rất ít, hầu như không đủ."],
        ["some", "any", "many", "much", "a few", "a little"],
        "Dùng 'many' hoặc 'a few' trước danh từ không đếm được như time, money, budget.",
        [
            ("Could you send me some information about the training schedule?", "Bạn có thể gửi cho tôi một ít thông tin về lịch đào tạo không?"),
            ("There are only a few seats left for the afternoon seminar.", "Chỉ còn lại vài chỗ ngồi cho buổi hội thảo buổi chiều."),
        ],
        "We do not have _____ time left before the client arrives.",
        ["many", "much", "a few", "several"], 1,
        "'time' là danh từ không đếm được trong câu phủ định → dùng 'much'."
    ),
    _topic(
        "A1", 111, "Đại từ, Tính từ & Trạng từ", "pronoun", "PP.pronouns",
        "Đại từ nhân xưng, Sở hữu & Phản thân (Pronouns)",
        "Subject (I/they) | Object (me/them) | Poss. Adj (my/their) + N | Reflexive (themselves)",
        "Xác định đúng dạng đại từ theo vị trí ngữ pháp — dạng câu ăn điểm đều đặn mỗi đề TOEIC.",
        ["Tính từ sở hữu (its, their, our) luôn bắt buộc có danh từ đứng sau.", "Đại từ phản thân (himself, themselves) dùng khi chủ ngữ và tân ngữ trùng nhau hoặc đi với 'by oneself'."],
        ["their + N", "theirs", "its vs it's", "by oneself"],
        "Nhầm 'its' (của nó) với 'it's' (= it is), hoặc dùng đại từ sở hữu 'theirs' trước danh từ.",
        [
            ("The company announced that its new branch will open in Da Nang.", "Công ty thông báo chi nhánh mới của mình sẽ mở tại Đà Nẵng."),
            ("The director himself inspected every warehouse shipment.", "Chính giám đốc đã kiểm tra từng lô hàng trong kho."),
        ],
        "Please bring _____ employee badge when entering the secure lab.",
        ["you", "your", "yours", "yourself"], 1,
        "Trước cụm danh từ 'employee badge' cần tính từ sở hữu 'your'."
    ),
    _topic(
        "A1", 112, "Đại từ, Tính từ & Trạng từ", "word_form", "ADJ.position",
        "Vị trí cơ bản của Tính từ & Trạng từ",
        "Adj + Noun | Be + Adj | Verb + Adv | Adv + Adj",
        "Nhận biết nhanh vị trí đứng của tính từ (bổ nghĩa danh từ) và trạng từ (bổ nghĩa động từ/tính từ).",
        ["Tính từ đứng trước danh từ (a reliable partner) hoặc sau động từ to be.", "Trạng từ thường kết thúc bằng -ly và bổ nghĩa cho động từ thường (work efficiently)."],
        ["Adj + N", "V + Adv", "-ly", "very + Adj"],
        "Đặt tính từ bổ nghĩa cho động từ thường (sai: He spoke clear → đúng: He spoke clearly).",
        [
            ("Our technicians solved the network issue quickly.", "Các kỹ thuật viên của chúng tôi đã xử lý sự cố mạng rất nhanh chóng."),
            ("This is a convenient location for international visitors.", "Đây là một địa điểm thuận tiện cho khách quốc tế."),
        ],
        "The receptionist greeted every visitor _____ at the front desk.",
        ["polite", "politely", "politeness", "politer"], 1,
        "Cần trạng từ bổ nghĩa cho động từ 'greeted' → chọn 'politely'."
    ),
    _topic(
        "A1", 113, "Đại từ, Tính từ & Trạng từ", "word_form", "INTF.freq_adv",
        "Trạng từ tần suất (always / usually / often / rarely / never)",
        "S + be + Adv(tần suất) | S + Adv(tần suất) + V(thường)",
        "Đặt đúng vị trí trạng từ tần suất khi mô tả quy trình làm việc và lịch kiểm tra.",
        ["Đứng SAU động từ to be (She is always punctual).", "Đứng TRƯỚC động từ thường và giữa trợ động từ với động từ chính (We usually review reports on Friday)."],
        ["always", "usually", "often", "sometimes", "rarely", "never"],
        "Đặt trạng từ tần suất sau động từ thường (sai: We check always → đúng: We always check).",
        [
            ("The quality team always checks shipments before dispatch.", "Nhóm chất lượng luôn kiểm tra lô hàng trước khi xuất kho."),
            ("Direct flights to Osaka are rarely delayed in spring.", "Các chuyến bay thẳng đến Osaka hiếm khi bị trễ vào mùa xuân."),
        ],
        "Our regional office _____ hosts client briefings on Tuesday mornings.",
        ["usually", "usual", "unusual", "use"], 0,
        "Trước động từ thường 'hosts' cần trạng từ tần suất 'usually'."
    ),
    _topic(
        "A1", 114, "Giới từ & Cấu trúc câu cơ bản", "preposition", "PREP.in_on_at",
        "Giới từ chỉ thời gian & nơi chốn (in / on / at)",
        "at (giờ/điểm cụ thể) | on (ngày/thứ/tầng) | in (tháng/năm/không gian kín)",
        "Dùng chuẩn bộ 3 giới từ cốt lõi in, on, at cho lịch họp, ngày tháng và địa chỉ văn phòng.",
        ["'at' + giờ (at 9:00 AM), địa điểm cụ thể (at the entrance).", "'on' + thứ/ngày cụ thể (on May 15, on Friday morning), tầng lầu (on the 4th floor).", "'in' + tháng/quý/năm (in Q2, in 2026), thành phố/quốc gia."],
        ["at 9 AM", "on Monday", "on the 4th floor", "in October"],
        "Dùng 'in' trước ngày có kèm tháng (đúng: on June 10, on Monday morning).",
        [
            ("The quarterly audit begins on April 12 at 9:00 AM.", "Đợt kiểm toán quý bắt đầu vào ngày 12 tháng 4 lúc 9:00 sáng."),
            ("Conference Room B is located on the fourth floor.", "Phòng họp B nằm ở tầng bốn."),
        ],
        "The annual shareholders' meeting will take place _____ Friday morning.",
        ["in", "at", "on", "to"], 2,
        "Trước thứ trong tuần (kể cả có kèm morning/afternoon) luôn dùng giới từ 'on'."
    ),
    _topic(
        "A1", 115, "Giới từ & Cấu trúc câu cơ bản", "pronoun", "INT.wh_questions",
        "Câu hỏi Wh- & Câu hỏi Yes/No (Nền tảng TOEIC Part 2)",
        "Wh-word + Aux (do/does/did/is/will) + S + V?",
        "Nhận diện từ để hỏi (Who/When/Where/Why/How long/How much) để bắt đúng trọng tâm câu hỏi Part 2.",
        ["Who → tên người/chức danh; Where → địa điểm; When → thời gian; How long → khoảng thời gian.", "Đảo trợ động từ lên trước chủ ngữ trong câu hỏi trực tiếp."],
        ["Who", "Where", "When", "How long", "How often", "Which"],
        "Nhầm giữa 'How long' (bao lâu - khoảng thời gian) và 'How often' (bao lâu một lần - tần suất).",
        [
            ("Where will the product orientation workshop be held?", "Hội thảo định hướng sản phẩm sẽ được tổ chức ở đâu?"),
            ("How long does it take to process a refund request?", "Mất bao lâu để xử lý một yêu cầu hoàn tiền?"),
        ],
        "_____ is responsible for approving the travel expenses?",
        ["Who", "Where", "When", "Why"], 0,
        "Hỏi người chịu trách nhiệm ('is responsible for') → dùng 'Who'."
    ),
    _topic(
        "A1", 116, "Giới từ & Cấu trúc câu cơ bản", "conjunction", "CONJ.basic_coord",
        "Câu mệnh lệnh & Liên từ cơ bản (and / but / or / so / because)",
        "(Please) + V0 ... | Clause 1 + and/but/or/so/because + Clause 2",
        "Hiểu câu hướng dẫn/thông báo (mệnh lệnh thức) và cách nối 2 ý cơ bản trong email.",
        ["Câu mệnh lệnh bắt đầu bằng V0 (Please attach, Do not leave) — rất nhiều trong bảng thông báo TOEIC.", "'and' (bổ sung), 'but' (tương phản), 'or' (lựa chọn), 'so' (kết quả), 'because' (nguyên nhân)."],
        ["Please + V0", "and", "but", "or", "so", "because"],
        "Dùng cả 'Because' và 'so' trong cùng một câu (sai: Because it rained, so we stayed).",
        [
            ("Please turn off all monitors before leaving the office.", "Vui lòng tắt tất cả màn hình trước khi rời văn phòng."),
            ("The printer ran out of ink, so I emailed the IT desk.", "Máy in hết mực nên tôi đã gửi email cho bộ phận IT."),
        ],
        "Please _____ the attached itinerary and let me know if any changes are needed.",
        ["review", "reviews", "reviewing", "reviewed"], 0,
        "Câu mệnh lệnh lịch sự sau 'Please' luôn bắt đầu bằng động từ nguyên mẫu 'review'."
    ),

    # =========================================================================
    # CEFR A2 — 16 CHUYÊN ĐỀ (5 nhóm chủ điểm)
    # =========================================================================
    _topic(
        "A2", 101, "Các thì nâng cấp", "verb_tense", "TA.pres_perf",
        "Thì Quá khứ đơn vs Hiện tại hoàn thành trong báo cáo",
        "Past Simple: S + V2/ed | Present Perfect: S + have/has + V3/ed",
        "Phân biệt hành động đã chấm dứt hoàn toàn với hành động kéo dài hoặc còn ảnh hưởng đến hiện tại.",
        ["Quá khứ đơn đi với mốc thời gian đã đóng (yesterday, last year, in 2022, ago).", "Hiện tại hoàn thành đi với since, for, already, yet, recently, over the past 5 years."],
        ["since", "for", "recently", "so far", "over the past"],
        "Dùng Hiện tại hoàn thành với mốc quá khứ cụ thể như 'last quarter' hay 'yesterday'.",
        [
            ("Sales rose by 12% last quarter.", "Doanh số đã tăng 12% vào quý trước."),
            ("Our company has expanded into four new markets since 2023.", "Công ty chúng tôi đã mở rộng sang bốn thị trường mới kể từ năm 2023."),
        ],
        "Ms. Linh _____ as the regional sales manager since 2022.",
        ["worked", "works", "has worked", "is working"], 2,
        "Có 'since 2022' chỉ quá trình từ quá khứ đến hiện tại → dùng Hiện tại hoàn thành 'has worked'."
    ),
    _topic(
        "A2", 102, "Các thì nâng cấp", "verb_tense", "TA.past_prog",
        "Thì Quá khứ tiếp diễn (Past Continuous) & Mệnh đề While / When",
        "S + was/were + V-ing | While + Past Cont., Past Simple",
        "Diễn tả hành động đang xảy ra trong quá khứ thì có một sự việc khác xen vào.",
        ["Hành động nền đang diễn ra dùng 'was/were + V-ing'; sự việc cắt ngang dùng Quá khứ đơn.", "Hai hành động xảy ra song song trong quá khứ đều dùng Quá khứ tiếp diễn."],
        ["while", "when", "at 3 PM yesterday", "as"],
        "Dùng Quá khứ đơn cho cả 2 vế khi cần nhấn mạnh 1 hành động đang dang dở lúc sự cố xảy ra.",
        [
            ("The team was presenting the budget when the projector shut off.", "Nhóm đang trình bày ngân sách thì máy chiếu bị tắt."),
            ("While the engineers were testing the server, power went out.", "Trong lúc các kỹ sư đang kiểm thử máy chủ thì mất điện."),
        ],
        "The accountant _____ the invoices when the client called.",
        ["reviews", "was reviewing", "has reviewed", "will review"], 1,
        "Hành động đang diễn ra thì 'the client called' xen vào → dùng Quá khứ tiếp diễn 'was reviewing'."
    ),
    _topic(
        "A2", 103, "Các thì nâng cấp", "gerund_infinitive", "VP.used_to",
        "Phân biệt Used to V0 vs Be / Get used to V-ing",
        "S + used to + V0 (đã từng) | S + be/get used to + N/V-ing (quen với)",
        "Phân biệt thói quen cũ trong quá khứ (used to V0) với trạng thái đã quen việc ở hiện tại (be used to V-ing).",
        ["'used to + V0': từng làm trong quá khứ nhưng nay không còn làm nữa.", "'be/get used to + V-ing/N': đã quen hoặc đang dần thích nghi với quy trình mới."],
        ["used to + V0", "be used to + V-ing", "get used to + V-ing"],
        "Nhầm chia V0 sau 'be used to' (sai: is used to work → đúng: is used to working).",
        [
            ("Our branch used to process all orders manually on paper.", "Chi nhánh chúng tôi trước đây từng xử lý mọi đơn hàng thủ công trên giấy."),
            ("New hires quickly get used to using the cloud CRM platform.", "Nhân viên mới nhanh chóng quen với việc sử dụng nền tảng CRM đám mây."),
        ],
        "The support team is now used to _____ international inquiries overnight.",
        ["handle", "handling", "handled", "handles"], 1,
        "Cấu trúc 'be used to + V-ing' (quen với việc gì) → chọn 'handling'."
    ),
    _topic(
        "A2", 104, "So sánh & Mức độ", "comparison", "ADJ.comp_super",
        "So sánh hơn & So sánh nhất (Comparatives & Superlatives)",
        "adj-er / more + adj + than | the + adj-est / the most + adj",
        "So sánh hiệu suất, chi phí, tốc độ sản phẩm — cực kỳ phổ biến trong TOEIC Part 5 và Part 7.",
        ["Tính từ/trạng từ ngắn thêm -er/-est; tính từ dài dùng more/most.", "Nhấn mạnh mức độ so sánh hơn bằng 'much / far / even / significantly' (không dùng 'very')."],
        ["than", "the most", "much more", "significantly", "of all"],
        "Dùng 'more' kèm đuôi '-er' (sai: more faster) hoặc dùng 'very' trước so sánh hơn.",
        [
            ("The new printer is significantly faster than the previous model.", "Máy in mới nhanh hơn đáng kể so với mẫu trước đó."),
            ("This is the most cost-effective shipping route available.", "Đây là tuyến vận chuyển tiết kiệm chi phí nhất hiện có."),
        ],
        "The revised software runs _____ efficiently than the older version.",
        ["most", "more", "very", "too"], 1,
        "Có 'than' và trạng từ dài 'efficiently' → dùng so sánh hơn 'more'."
    ),
    _topic(
        "A2", 105, "So sánh & Mức độ", "comparison", "ADJ.as_as",
        "So sánh bằng & Bội số (as...as / the same as / twice as...as)",
        "as + Adj/Adv(nguyên mẫu) + as | twice/half + as + Adj + as",
        "So sánh sự tương đương hoặc tỷ lệ gấp đôi/một nửa trong báo cáo số liệu kinh doanh.",
        ["Giữa 'as ... as' luôn là tính từ/trạng từ nguyên mẫu (không chia so sánh hơn).", "So sánh gấp lần: 'twice as fast as', 'three times as large as'."],
        ["as ... as", "not as ... as", "the same ... as", "twice as ... as"],
        "Đặt dạng so sánh hơn vào giữa 'as ... as' (sai: as faster as → đúng: as fast as).",
        [
            ("Our new battery lasts twice as long as the standard unit.", "Pin mới của chúng tôi có thời lượng gấp đôi loại tiêu chuẩn."),
            ("Please deliver the revised draft as soon as possible.", "Vui lòng gửi bản thảo đã chỉnh sửa sớm nhất có thể."),
        ],
        "The compact scanner is just as _____ as the desktop model.",
        ["reliable", "more reliable", "most reliable", "reliably"], 0,
        "Sau 'is' và giữa cặp 'as ... as' cần tính từ nguyên mẫu 'reliable'."
    ),
    _topic(
        "A2", 106, "So sánh & Mức độ", "comparison", "INTF.too_enough",
        "Cấu trúc Too ... to & Enough ... to",
        "too + Adj/Adv + (for O) + to V | Adj/Adv + enough + to V | enough + N + to V",
        "Diễn tả mức độ quá mức (không thể làm gì) hoặc vừa đủ điều kiện thực hiện.",
        ["'enough' đứng SAU tính từ/trạng từ (large enough) nhưng đứng TRƯỚC danh từ (enough space).", "'too + Adj + to V' mang nghĩa phủ định (quá ... đến nỗi không thể)."],
        ["too ... to", "Adj + enough", "enough + N", "enough to V"],
        "Đặt 'enough' trước tính từ (sai: enough strong → đúng: strong enough).",
        [
            ("The conference hall is large enough to seat 300 delegates.", "Hội trường đủ rộng để chứa 300 đại biểu."),
            ("The prototype was too expensive to manufacture at scale.", "Nguyên mẫu quá đắt để sản xuất hàng loạt."),
        ],
        "Do we have _____ copies of the agenda for all attendees?",
        ["enough", "too", "very", "much"], 0,
        "Đứng trước danh từ số nhiều 'copies' chỉ sự đủ dùng → chọn 'enough'."
    ),
    _topic(
        "A2", 107, "Từ loại & Cấu trúc động từ TOEIC", "word_form", "WF.noun_verb_adj_adv",
        "Từ loại TOEIC (Word Families): Danh – Động – Tính – Trạng",
        "Det + Adv + Adj + Noun | Verb + Adv | Prep + Noun/V-ing",
        "Dạng câu hỏi chiếm tỷ trọng cao nhất trong TOEIC Part 5 (~25–30% đề thi thật).",
        ["Sau mạo từ (a/an/the), sở hữu (our/their) hoặc giới từ cần Danh từ (hoặc cụm Adv + Adj + N).", "Nhận diện hậu tố nhanh: -tion/-ment/-ity (Danh), -ive/-al/-able/-ous (Tính), -ly (Trạng), -ize/-ate (Động)."],
        ["-tion / -ment", "-ive / -able", "-ly", "-ize / -ate"],
        "Chọn tính từ thay vì trạng từ khi từ đó đứng trước một tính từ khác (đúng: highly competitive).",
        [
            ("The team delivered an impressively detailed proposal.", "Nhóm đã trình bày một bản đề xuất chi tiết đầy ấn tượng."),
            ("Regular maintenance ensures the reliability of all machines.", "Bảo trì định kỳ đảm bảo độ tin cậy của toàn bộ máy móc."),
        ],
        "Please review the lease agreement _____ before signing the final copy.",
        ["care", "careful", "carefully", "carefulness"], 2,
        "Bổ nghĩa cho động từ 'review' cần trạng từ 'carefully'."
    ),
    _topic(
        "A2", 108, "Từ loại & Cấu trúc động từ TOEIC", "gerund_infinitive", "VG.gerund_inf",
        "Danh động từ (V-ing) vs Động từ nguyên mẫu (To-V)",
        "consider/avoid/recommend/finish + V-ing | decide/plan/expect/agree + to-V",
        "Nhớ nhóm động từ kinh điển trong TOEIC đi kèm V-ing và nhóm đi kèm To-V.",
        ["Sau mọi giới từ (by, for, without, prior to, look forward to) luôn dùng V-ing.", "Nhóm mục đích/kế hoạch (plan, decide, fail, offer, manage, promise) đi với to-V."],
        ["consider + V-ing", "look forward to + V-ing", "decide + to V", "in order to + V"],
        "Chia V0 sau 'look forward to' hoặc 'be committed to' (vì 'to' ở đây là giới từ → phải dùng V-ing).",
        [
            ("We are considering relocating our regional distribution hub.", "Chúng tôi đang cân nhắc di dời trung tâm phân phối khu vực."),
            ("The board agreed to approve the additional marketing budget.", "Hội đồng quản trị đã đồng ý phê duyệt ngân sách tiếp thị bổ sung."),
        ],
        "We look forward to _____ with your engineering team next month.",
        ["collaborate", "collaborating", "collaborated", "collaboration"], 1,
        "Cụm 'look forward to' kết thúc bằng giới từ 'to' → theo sau bởi V-ing 'collaborating'."
    ),
    _topic(
        "A2", 109, "Từ loại & Cấu trúc động từ TOEIC", "vocabulary", "VP.phrasal_verbs",
        "Cụm động từ công sở thông dụng (Office Phrasal Verbs)",
        "Verb + Particle (call off / carry out / fill out / put off / turn down)",
        "Nắm chắc nhóm cụm động từ xuất hiện dày đặc trong email và hội thoại TOEIC.",
        ["call off (= cancel), put off (= postpone), carry out (= conduct), turn down (= reject).", "fill out/in (điền đơn), hand in (nộp), look into (điều tra/xem xét), set up (thiết lập)."],
        ["carry out", "call off", "put off", "fill out", "look into"],
        "Dịch nghĩa từng từ rời thay vì nghĩa thành ngữ của cả cụm động từ.",
        [
            ("The committee decided to put off the merger vote until Friday.", "Ủy ban quyết định hoãn cuộc bỏ phiếu sáp nhập đến thứ Sáu."),
            ("Our analysts will look into the sudden drop in web traffic.", "Các chuyên viên phân tích sẽ xem xét sự sụt giảm đột ngột lưu lượng web."),
        ],
        "Due to severe weather, the outdoor exhibition had to be _____.",
        ["called off", "filled out", "carried on", "turned up"], 0,
        "'call off' mang nghĩa hủy bỏ (cancel) — phù hợp với ngữ cảnh thời tiết xấu."
    ),
    _topic(
        "A2", 110, "Từ loại & Cấu trúc động từ TOEIC", "word_form", "VP.linking_verbs",
        "Động từ nối (Linking Verbs: remain / seem / become / appear + Adj)",
        "S + remain / become / seem / appear / stay / look + Adjective",
        "Bẫy Part 5 cực hay: sau nhóm động từ nối phải dùng TÍNH TỪ chứ không dùng trạng từ (-ly).",
        ["remain competitive, become profitable, seem reasonable, stay focused.", "Phân biệt 'look + Adj' (trông có vẻ) với 'look at + N + Adv' (nhìn chăm chú)."],
        ["remain + Adj", "become + Adj", "seem + Adj", "stay + Adj"],
        "Thấy động từ là tự động chọn trạng từ -ly (sai: remain competitively → đúng: remain competitive).",
        [
            ("Despite higher shipping rates, our retail prices remain competitive.", "Mặc dù cước vận chuyển tăng, giá bán lẻ của chúng tôi vẫn giữ mức cạnh tranh."),
            ("The revised timeline seems realistic for the entire engineering group.", "Tiến độ điều chỉnh có vẻ thực tế đối với toàn bộ nhóm kỹ sư."),
        ],
        "Thanks to automation, the assembly line has become far more _____.",
        ["product", "produce", "productive", "productively"], 2,
        "Sau động từ nối 'become' cần tính từ 'productive'."
    ),
    _topic(
        "A2", 111, "Hòa hợp & Liên từ", "verb_tense", "VP.sv_agreement",
        "Sự hòa hợp giữa Chủ ngữ và Động từ (Subject-Verb Agreement)",
        "N1 + prep + N2 → V chia theo N1 | Each/Every + N → V(số ít)",
        "Xác định đúng danh từ chủ ngữ chính khi câu có cụm giới từ hoặc mệnh đề chen giữa.",
        ["Bỏ qua cụm giới từ (of..., in..., along with...) để tìm chủ ngữ thật.", "'The number of + N(số nhiều)' chia số ít, nhưng 'A number of + N(số nhiều)' chia số nhiều."],
        ["each of", "every", "the number of", "a number of", "along with"],
        "Chia động từ theo danh từ đứng sát ngay trước động từ thay vì chủ ngữ chính.",
        [
            ("The list of approved vendors is updated every Friday.", "Danh sách các nhà cung cấp được duyệt được cập nhật mỗi thứ Sáu."),
            ("The number of online orders has doubled this quarter.", "Số lượng đơn hàng trực tuyến đã tăng gấp đôi trong quý này."),
        ],
        "Each of the conference rooms _____ equipped with a smart projector.",
        ["are", "is", "were", "have"], 1,
        "Chủ ngữ 'Each of + N(số nhiều)' luôn chia động từ số ít → 'is'."
    ),
    _topic(
        "A2", 112, "Hòa hợp & Liên từ", "conjunction", "CONJ.correlative",
        "Liên từ đẳng lập & Tương quan (Correlative Conjunctions)",
        "both A and B | either A or B | neither A nor B | not only A but also B",
        "Kết nối cặp thành phần song song trong câu hợp đồng, chính sách và thông báo.",
        ["Hai vế A và B phải cùng từ loại/cấu trúc (song song).", "Với either...or / neither...nor / not only...but also, động từ chia theo chủ ngữ gần nhất (B)."],
        ["both...and", "either...or", "neither...nor", "not only...but also"],
        "Ghép sai cặp như 'either...and', 'neither...or', hoặc 'both...as well as'.",
        [
            ("The package includes both free installation and a two-year warranty.", "Gói dịch vụ bao gồm cả lắp đặt miễn phí và bảo hành hai năm."),
            ("Neither the manager nor the assistants were informed of the delay.", "Cả quản lý lẫn các trợ lý đều không được thông báo về sự chậm trễ."),
        ],
        "Customers may pay _____ by credit card or via bank transfer.",
        ["both", "either", "neither", "not only"], 1,
        "Có 'or' phía sau → đi đúng cặp tương quan 'either ... or'."
    ),
    _topic(
        "A2", 113, "Hòa hợp & Liên từ", "preposition", "PREP.time_deadline",
        "Giới từ chỉ thời hạn & phương tiện (by / until / during / for / within)",
        "by (chậm nhất là) vs until (kéo dài đến) | during + N vs for + khoảng thời gian",
        "Phân biệt cực chuẩn các cặp giới từ thời gian rất hay hỏi trong email hạn chót TOEIC.",
        ["'by Friday': hạn chót hoàn thành (1 hành động); 'until Friday': trạng thái kéo dài liên tục.", "'during + danh từ sự kiện' (during the meeting); 'for + số lượng thời gian' (for two hours)."],
        ["by vs until", "during vs for", "within", "via / through"],
        "Dùng 'until' cho hạn chót nộp bài (sai: submit until Friday → đúng: submit by Friday).",
        [
            ("Please submit your expense report by 5:00 PM on Thursday.", "Vui lòng nộp báo cáo chi phí chậm nhất trước 5:00 chiều thứ Năm."),
            ("The downtown showroom will remain open until 9:00 PM.", "Phòng trưng bày trung tâm sẽ mở cửa liên tục đến 9:00 tối."),
        ],
        "All travel reimbursement claims must be submitted _____ ten business days.",
        ["until", "during", "within", "between"], 2,
        "Chỉ khoảng giới hạn tối đa 'trong vòng 10 ngày làm việc' → dùng 'within'."
    ),
    _topic(
        "A2", 114, "Mở đầu Câu phức & Bị động", "passive_voice", "PASS.basic",
        "Câu bị động cơ bản (Hiện tại đơn & Quá khứ đơn)",
        "S + am/is/are/was/were + V3/ed (+ by Agent)",
        "Diễn tả quy trình sản xuất, thông báo dịch vụ và sự kiện đã thực hiện ở thể bị động.",
        ["Dấu hiệu nhanh: chủ ngữ là vật và sau chỗ trống là giới từ/trạng từ (không có tân ngữ trực tiếp).", "Quá khứ bị động: was/were + V3/ed (was founded in 2010)."],
        ["is/are + V3", "was/were + V3", "by", "be located in"],
        "Thiếu trợ động từ 'be' hoặc quên chuyển động từ về cột 3 (V3/ed).",
        [
            ("All outgoing packages are scanned at the central depot.", "Mọi kiện hàng xuất đi đều được quét mã tại kho trung tâm."),
            ("The downtown headquarters was renovated last summer.", "Trụ sở trung tâm đã được cải tạo vào mùa hè năm ngoái."),
        ],
        "The quarterly newsletter _____ to all subscribers every March.",
        ["sends", "is sent", "sending", "sent"], 1,
        "Chủ ngữ 'newsletter' (vật) + tần suất 'every March' → bị động Hiện tại đơn 'is sent'."
    ),
    _topic(
        "A2", 115, "Mở đầu Câu phức & Bị động", "conditionals", "COND.type0_1",
        "Câu điều kiện loại 0 & loại 1 (Real Conditionals)",
        "Type 0: If + Present, Present | Type 1: If + Present, will/can/should + V0",
        "Diễn tả quy tắc mặc định (loại 0) và điều kiện thương mại/khuyến mãi có thể xảy ra (loại 1).",
        ["Loại 0: quy trình tự động, hướng dẫn sử dụng (If the light blinks, reset the device).", "Loại 1: chính sách giảm giá, điều kiện giao hàng (If you order 50 units, we will offer 10% off)."],
        ["if", "will + V0", "can + V0", "please + V0"],
        "Dùng 'will' ngay bên trong mệnh đề If (sai: If the package will arrive → đúng: arrives).",
        [
            ("If the shipment arrives before noon, we will dispatch it today.", "Nếu lô hàng đến trước trưa, chúng tôi sẽ gửi đi ngay hôm nay."),
            ("If you experience login issues, please contact the help desk.", "Nếu bạn gặp sự cố đăng nhập, vui lòng liên hệ bộ phận hỗ trợ."),
        ],
        "If the supplier _____ the discount, we will place a bulk order.",
        ["confirm", "confirms", "will confirm", "confirmed"], 1,
        "Điều kiện loại 1: mệnh đề If chia Hiện tại đơn theo chủ ngữ số ít 'supplier' → 'confirms'."
    ),
    _topic(
        "A2", 116, "Mở đầu Câu phức & Bị động", "relative_clause", "RC.who_which_that",
        "Mệnh đề quan hệ cơ bản (who / which / that)",
        "N(người) + who/that | N(vật) + which/that",
        "Nối câu bổ nghĩa cho người hoặc sản phẩm/dịch vụ trong mô tả công việc và quảng cáo.",
        ["'who' thay cho danh từ chỉ người; 'which' thay cho danh từ chỉ vật.", "'that' có thể thay cho cả who và which trong mệnh đề quan hệ xác định (không có dấu phẩy)."],
        ["who", "which", "that"],
        "Dùng 'which' để thay thế cho danh từ chỉ người (như employee, customer, candidate).",
        [
            ("The engineer who designed this sensor won an innovation award.", "Kỹ sư người đã thiết kế cảm biến này đã giành giải thưởng sáng tạo."),
            ("We purchased software which automates monthly tax filings.", "Chúng tôi đã mua phần mềm giúp tự động hóa việc khai thuế hằng tháng."),
        ],
        "Applicants _____ have three years of accounting experience are preferred.",
        ["which", "who", "what", "where"], 1,
        "Thay thế cho danh từ chỉ người 'Applicants' làm chủ ngữ → chọn 'who'."
    ),

    # =========================================================================
    # CEFR B1 — 16 CHUYÊN ĐỀ (5 nhóm chủ điểm)
    # =========================================================================
    _topic(
        "B1", 101, "Bị động & Truyền khiến", "passive_voice", "PASS.advanced",
        "Câu bị động nâng cao (Modal / Hoàn thành / Tiếp diễn)",
        "Modal + be + V3 | have/has been + V3 | is/are being + V3",
        "Dùng trong thông báo nội bộ, tiến độ xây dựng và văn bản hành chính chuẩn TOEIC.",
        ["Modal bị động: must/should/will + be + V3 (All receipts must be attached).", "Hiện tại hoàn thành bị động: has/have been + V3; Tiếp diễn bị động: is/are being + V3."],
        ["will be + V3", "has been + V3", "is being + V3", "must be + V3"],
        "Quên 'be' hoặc 'been' trong cụm bị động (sai: will distributed / has approved).",
        [
            ("All defective units will be replaced free of charge.", "Mọi sản phẩm lỗi sẽ được thay thế miễn phí."),
            ("The lobby is currently being repainted for the opening ceremony.", "Sảnh chính hiện đang được sơn lại cho lễ khai trương."),
        ],
        "The updated employee handbook _____ to all staff tomorrow.",
        ["will distribute", "will be distributed", "distributes", "is distributing"], 1,
        "Chủ ngữ 'handbook' (vật) + không có tân ngữ sau chỗ trống → bị động 'will be distributed'."
    ),
    _topic(
        "B1", 102, "Bị động & Truyền khiến", "passive_voice", "VP.causative",
        "Câu truyền khiến (Causative: have/get sth done & make/let)",
        "have/get + vật + V3/ed | have + người + V0 | get + người + to-V | make/let + O + V0",
        "Diễn tả việc thuê dịch vụ sửa chữa/in ấn hoặc yêu cầu nhân viên thực hiện công việc.",
        ["Chủ động với người: have sb do sth, get sb to do sth, make/let sb do sth.", "Bị động với vật: have/get sth done (We had the brochures printed yesterday)."],
        ["have sth done", "get sth done", "make sb V0", "get sb to V"],
        "Dùng V0 hoặc V-ing sau 'have/get + vật' (sai: have the car repair → đúng: repaired).",
        [
            ("We need to have the conference room audio system checked.", "Chúng ta cần cho kiểm tra hệ thống âm thanh phòng họp."),
            ("The manager had the intern organize the archival files.", "Quản lý đã nhờ thực tập sinh sắp xếp hồ sơ lưu trữ."),
        ],
        "The marketing department will have 5,000 catalogs _____ by Monday.",
        ["print", "printing", "printed", "to print"], 2,
        "Cấu trúc truyền khiến bị động 'have + vật (5,000 catalogs) + V3/ed' → chọn 'printed'."
    ),
    _topic(
        "B1", 103, "Bị động & Truyền khiến", "passive_voice", "PASS.intransitive_trap",
        "Phân biệt Chủ động vs Bị động & Bẫy Nội động từ",
        "Nội động từ (happen, occur, arrive, consist, rise) → KHÔNG chia bị động",
        "Tránh bẫy kinh điển ở Part 5: một số động từ không bao giờ có dạng bị động.",
        ["Kiểm tra xem sau chỗ trống có tân ngữ trực tiếp không để phân biệt chủ động/bị động.", "Các nội động từ tuyệt đối không dùng bị động: happen, occur, arrive, emerge, disappear, consist of."],
        ["occur", "happen", "arrive", "consist of", "take place"],
        "Chia bị động cho 'occur' hoặc 'arrive' (sai: was occurred / was arrived).",
        [
            ("A brief network outage occurred during the overnight upgrade.", "Một sự cố mất mạng ngắn đã xảy ra trong quá trình nâng cấp ban đêm."),
            ("The committee consists of six senior directors from Asia.", "Ủy ban bao gồm sáu giám đốc cấp cao từ châu Á."),
        ],
        "An unexpected delay _____ at the customs checkpoint yesterday morning.",
        ["was occurred", "occurred", "is occurring", "has been occurred"], 1,
        "'occur' là nội động từ nên không bao giờ chia bị động → dùng Quá khứ đơn chủ động 'occurred'."
    ),
    _topic(
        "B1", 104, "Điều kiện & Giả ước", "conditionals", "COND.type2_3",
        "Câu điều kiện loại 2 & loại 3 (Unreal Conditionals)",
        "Type 2: If + V2/were, would/could + V0 | Type 3: If + had V3, would have V3",
        "Diễn tả giả định trái thực tế hiện tại (loại 2) và tình huống tiếc nuối trong quá khứ (loại 3).",
        ["Loại 2: dùng 'were' cho mọi ngôi trong văn phong trang trọng (If I were the director).", "Loại 3: nhấn mạnh kết quả đã khác nếu quá khứ làm khác (had checked → would have noticed)."],
        ["would + V0", "were", "had + V3", "would have + V3"],
        "Dùng 'would' ở cả hai vế của câu điều kiện (sai: If we would have...).",
        [
            ("If we had more engineers, we would finish the release earlier.", "Nếu có thêm kỹ sư, chúng tôi sẽ hoàn thành bản phát hành sớm hơn."),
            ("If the team had reviewed the invoice, they would have caught the error.", "Nếu nhóm đã rà soát hóa đơn, họ đã phát hiện ra lỗi rồi."),
        ],
        "If the client _____ the proposal earlier, we would have started production.",
        ["approves", "approved", "had approved", "would approve"], 2,
        "Mệnh đề chính dùng 'would have started' (loại 3) → mệnh đề If dùng Quá khứ hoàn thành 'had approved'."
    ),
    _topic(
        "B1", 105, "Điều kiện & Giả ước", "conjunction", "COND.variants",
        "Biến thể điều kiện (Unless / Provided that / As long as / In case)",
        "Unless (= If...not) | Provided (that) / As long as (miễn là) | In case (phòng khi)",
        "Mở rộng vốn liên từ điều kiện trang trọng trong hợp đồng và điều khoản dịch vụ TOEIC.",
        ["'Unless' mang nghĩa phủ định (= if not) nên mệnh đề sau nó chia khẳng định.", "'In case + S + V' (phòng khi) khác 'In case of + N' (trong trường hợp có)."],
        ["unless", "provided that", "as long as", "in case", "in case of"],
        "Dùng phủ định kép sau 'Unless' (sai: Unless you don't pay → đúng: Unless you pay).",
        [
            ("Unless you submit the claim by Friday, it will not be processed.", "Trừ khi bạn nộp yêu cầu trước thứ Sáu, hồ sơ sẽ không được xử lý."),
            ("We will waive the delivery fee provided that the order exceeds $500.", "Chúng tôi sẽ miễn phí giao hàng với điều kiện đơn vượt 500 đô."),
        ],
        "Employees may work remotely _____ they attend the Monday morning stand-up.",
        ["unless", "as long as", "despite", "due to"], 1,
        "Mang nghĩa 'miễn là / với điều kiện là' trước mệnh đề → chọn 'as long as'."
    ),
    _topic(
        "B1", 106, "Điều kiện & Giả ước", "subjunctive", "SUBJ.wish",
        "Câu ước Wish / If only",
        "Wish + Past Simple (hiện tại) | Wish + Past Perfect (quá khứ) | Wish + would V0 (tương lai)",
        "Lùi một thì sau 'wish / if only' để diễn tả mong muốn trái với thực tại hoặc quá khứ.",
        ["Ước trái hiện tại: I wish we had a larger warehouse.", "Ước tiếc nuối quá khứ: She wishes she had attended the summit."],
        ["wish + V2/were", "wish + had V3", "if only"],
        "Không lùi thì sau 'wish' (sai: I wish I have more time → đúng: had).",
        [
            ("We wish the new accounting software were easier to configure.", "Chúng tôi ước phần mềm kế toán mới dễ cấu hình hơn."),
            ("He wished he had backed up the presentation before the crash.", "Anh ấy ước mình đã sao lưu bài thuyết trình trước khi máy sập."),
        ],
        "The project lead wishes the team _____ more time for final testing.",
        ["has", "had", "will have", "having"], 1,
        "Ước trái với thực tế hiện tại → lùi về Quá khứ đơn 'had'."
    ),
    _topic(
        "B1", 107, "Mệnh đề quan hệ & Phân từ", "relative_clause", "RC.whose_where_nondef",
        "Mệnh đề quan hệ đầy đủ (whose / whom / where / giới từ + which)",
        "N + whose + N | N(nơi) + where + S + V | N, which/who ... (không dùng that)",
        "Xử lý chuẩn xác mọi biến thể mệnh đề quan hệ trong câu dài TOEIC Part 5–7.",
        ["'whose + N' diễn tả sở hữu cho cả người lẫn vật (a consultant whose experience...).", "Không bao giờ dùng 'that' sau dấu phẩy hoặc ngay sau giới từ (in which, for whom)."],
        ["whose + N", "in which", "where + S + V", ", which"],
        "Dùng 'that' sau dấu phẩy hoặc nhầm 'which' với 'where' (where cần mệnh đề đủ S-V-O).",
        [
            ("The candidate whose portfolio impressed the panel was hired immediately.", "Ứng viên có hồ sơ năng lực gây ấn tượng với hội đồng đã được tuyển ngay."),
            ("The summit, which was originally set for May, has been postponed.", "Hội nghị thượng đỉnh, vốn dự kiến vào tháng 5, đã bị hoãn."),
        ],
        "We are seeking a consultant _____ background covers international tax law.",
        ["who", "whom", "whose", "which"], 2,
        "Trước danh từ 'background' chỉ sở hữu của consultant → dùng 'whose'."
    ),
    _topic(
        "B1", 108, "Mệnh đề quan hệ & Phân từ", "word_form", "ADJ.participles",
        "Tính từ phân từ: V-ing vs V-ed (Participle Adjectives)",
        "V-ing (bản chất / chủ động) | V-ed (cảm xúc / bị động)",
        "Phân biệt các cặp tính từ phân từ xuất hiện liên tục trong email TOEIC (attached, enclosed, satisfied, demanding).",
        ["V-ing mô tả tính chất sự vật (an encouraging forecast, a challenging project).", "V-ed mô tả cảm xúc con người hoặc trạng thái bị tác động (satisfied clients, enclosed documents)."],
        ["attached", "enclosed", "revised", "satisfied", "encouraging"],
        "Nhầm 'attaching file' (sai) với 'attached file' (tệp được đính kèm - đúng).",
        [
            ("Please find the revised contract attached to this email.", "Vui lòng xem hợp đồng đã chỉnh sửa được đính kèm trong email này."),
            ("The quarterly results were very encouraging for investors.", "Kết quả quý rất đáng khích lệ đối với các nhà đầu tư."),
        ],
        "All _____ passengers should proceed immediately to Gate 14.",
        ["delay", "delaying", "delayed", "delays"], 2,
        "Hành khách bị trễ chuyến (nghĩa bị động) → chọn quá khứ phân từ 'delayed'."
    ),
    _topic(
        "B1", 109, "Mệnh đề quan hệ & Phân từ", "conjunction", "CONJ.parallelism",
        "Cấu trúc song song (Parallelism)",
        "A, B, and C phải CÙNG dạng từ loại (N/N/N, V-ing/V-ing/V-ing, to-V/to-V)",
        "Đảm bảo tính đối xứng ngữ pháp khi liệt kê nhiệm vụ, tính năng hoặc tiêu chí trong câu dài.",
        ["Kiểm tra các mục nối bằng 'and / or / but / as well as / than'.", "Dấu hiệu rất rõ trong mô tả công việc (responsible for planning, budgeting, and reporting)."],
        ["A, B, and C", "not only...but also", "as well as", "rather than"],
        "Lẫn lộn dạng từ trong chuỗi liệt kê (sai: planning, to budget, and reporting).",
        [
            ("The new app is designed to be fast, intuitive, and secure.", "Ứng dụng mới được thiết kế để nhanh, trực quan và bảo mật."),
            ("Her role involves recruiting staff, managing schedules, and auditing costs.", "Vai trò của cô ấy gồm tuyển dụng, quản lý lịch và kiểm toán chi phí."),
        ],
        "Our logistics software tracks shipments, calculates tariffs, and _____ invoices.",
        ["generate", "generating", "generates", "generation"], 2,
        "Song song với hai động từ chia số ít 'tracks' và 'calculates' → chọn 'generates'."
    ),
    _topic(
        "B1", 110, "Liên từ vs Giới từ bẫy TOEIC", "conjunction", "CONJ.concession",
        "Nhượng bộ: Although / Even though vs Despite / In spite of",
        "Although / Even though / Though + S + V | Despite / In spite of + Noun / V-ing",
        "Cặp bẫy kinh điển nhất TOEIC: phân biệt Liên từ (đi với mệnh đề) và Giới từ (đi với cụm danh từ).",
        ["Nhìn ngay phía sau chỗ trống: có Động từ chia thì → chọn Liên từ (Although); chỉ có Cụm danh từ/V-ing → chọn Giới từ (Despite).", "Không bao giờ viết 'Despite of' (sai) — chỉ có 'Despite' hoặc 'In spite of'."],
        ["although", "even though", "despite", "in spite of"],
        "Dùng 'Despite' trước một mệnh đề đầy đủ S+V, hoặc thêm thừa 'of' sau 'Despite'.",
        [
            ("Despite the heavy rain, the outdoor trade fair drew 2,000 visitors.", "Mặc dù mưa lớn, hội chợ ngoài trời vẫn thu hút 2.000 khách."),
            ("Although raw material costs rose, retail prices remained steady.", "Mặc dù chi phí nguyên liệu tăng, giá bán lẻ vẫn ổn định."),
        ],
        "_____ the tight deadline, the design team delivered all mockups on time.",
        ["Although", "Despite", "Even though", "Because"], 1,
        "Phía sau là cụm danh từ 'the tight deadline' (không có động từ chia thì) → dùng giới từ 'Despite'."
    ),
    _topic(
        "B1", 111, "Liên từ vs Giới từ bẫy TOEIC", "conjunction", "CONJ.cause",
        "Nguyên nhân: Because / Since / As vs Because of / Due to / Owing to",
        "Because / Since / As / Now that + S + V | Because of / Due to / Owing to + Noun",
        "Phân biệt nhóm liên từ và giới từ chỉ nguyên nhân trong thông báo hoãn/thay đổi lịch.",
        ["'Since' và 'As' đứng đầu câu thường mang nghĩa 'Bởi vì' (tương đương Because).", "'Due to', 'Owing to', 'Thanks to', 'Because of' luôn đi với cụm danh từ."],
        ["because", "since", "now that", "due to", "owing to", "because of"],
        "Dùng 'Because' trước cụm danh từ không có động từ (sai: because the storm → đúng: due to the storm).",
        [
            ("The flight was postponed due to severe weather conditions.", "Chuyến bay bị hoãn do điều kiện thời tiết khắc nghiệt."),
            ("Since the keynote speaker arrived early, we started the session ahead of time.", "Vì diễn giả chính đến sớm, chúng tôi đã bắt đầu phiên họp trước giờ."),
        ],
        "The plant temporarily halted production _____ a shortage of semiconductors.",
        ["because", "since", "owing to", "although"], 2,
        "Theo sau là cụm danh từ 'a shortage of semiconductors' → dùng cụm giới từ 'owing to'."
    ),
    _topic(
        "B1", 112, "Liên từ vs Giới từ bẫy TOEIC", "conjunction", "CONJ.purpose_result",
        "Mục đích & Kết quả (so that / in order to / so...that / such...that)",
        "in order to / so as to + V0 | so that + S + V | so + Adj/Adv + that | such + (a/an) Adj + N + that",
        "Diễn tả mục đích hành động và kết quả mức độ trong báo cáo và hướng dẫn kỹ thuật.",
        ["'in order to + V0' (để làm gì) vs 'so that + S + can/will + V0'.", "'so + tính từ + that' vs 'such + cụm danh từ + that'."],
        ["in order to", "so that", "so ... that", "such ... that"],
        "Nhầm 'so' với 'such' khi phía sau có danh từ (đúng: such a high demand that).",
        [
            ("We upgraded the servers in order to handle peak holiday traffic.", "Chúng tôi nâng cấp máy chủ nhằm xử lý lưu lượng cao điểm ngày lễ."),
            ("The workshop received such positive feedback that we added a second session.", "Hội thảo nhận được phản hồi tích cực đến mức chúng tôi mở thêm buổi thứ hai."),
        ],
        "Please arrive fifteen minutes early _____ we can verify all security passes.",
        ["in order to", "so that", "because of", "due to"], 1,
        "Phía sau là một mệnh đề đầy đủ 'we can verify...' chỉ mục đích → dùng 'so that'."
    ),
    _topic(
        "B1", 113, "Liên từ vs Giới từ bẫy TOEIC", "preposition", "PREP.business_phrases",
        "Cụm giới từ công sở TOEIC (in accordance with / prior to / in charge of)",
        "prior to + N/V-ing | in accordance with + N | regardless of + N | in charge of + N",
        "Làm chủ bộ cụm giới từ trang trọng xuất hiện dày đặc ở Part 5–7.",
        ["prior to (= before), in accordance with (= following), regardless of (= without considering).", "in charge of (phụ trách), on behalf of (thay mặt cho), in addition to (ngoài ra)."],
        ["prior to", "in accordance with", "regardless of", "on behalf of", "in charge of"],
        "Dùng V0 sau 'prior to' hoặc 'in addition to' (sai: prior to depart → đúng: prior to departing/departure).",
        [
            ("All financial disclosures are prepared in accordance with local regulations.", "Mọi công bố tài chính đều được lập tuân theo quy định địa phương."),
            ("Passengers must check in at least two hours prior to departure.", "Hành khách phải làm thủ tục ít nhất hai giờ trước khi khởi hành."),
        ],
        "_____ the board of directors, I would like to thank everyone for a record year.",
        ["In charge of", "On behalf of", "Prior to", "Regardless of"], 1,
        "'On behalf of' mang nghĩa 'Thay mặt cho' — chuẩn văn phong diễn văn/thông báo."
    ),
    _topic(
        "B1", 114, "Thì hoàn thành & Tường thuật", "verb_tense", "TA.past_future_perf",
        "Thì Quá khứ hoàn thành & Tương lai hoàn thành",
        "Past Perfect: S + had + V3 (before + Past) | Future Perfect: S + will have + V3 (by + Future)",
        "Xác định chuẩn trình tự 2 mốc thời gian trong quá khứ hoặc cột mốc hoàn tất trong tương lai.",
        ["Quá khứ hoàn thành: hành động xảy ra TRƯỚC một hành động quá khứ khác ('by the time + Past').", "Tương lai hoàn thành: hoàn tất TRƯỚC một mốc tương lai ('by next Friday', 'by the end of Q4')."],
        ["by the time", "prior to", "by next year", "by the end of"],
        "Dùng Hiện tại hoàn thành khi có mốc tương lai 'by next month' (phải dùng 'will have + V3').",
        [
            ("By the time the auditor arrived, the team had compiled all ledgers.", "Vào lúc kiểm toán viên đến, nhóm đã tổng hợp xong toàn bộ sổ cái."),
            ("By December, we will have trained 500 regional technicians.", "Tính đến tháng 12, chúng tôi sẽ đã đào tạo xong 500 kỹ thuật viên khu vực."),
        ],
        "By the end of this year, the factory _____ over one million units.",
        ["produces", "produced", "will have produced", "has produced"], 2,
        "Có mốc hoàn tất trong tương lai 'By the end of this year' → dùng Tương lai hoàn thành 'will have produced'."
    ),
    _topic(
        "B1", 115, "Thì hoàn thành & Tường thuật", "verb_tense", "TA.future_prog_sched",
        "Tương lai tiếp diễn & Kế hoạch dự kiến (be scheduled to / be expected to)",
        "S + will be + V-ing | S + be scheduled / expected / set + to V0",
        "Diễn tả hành động đang diễn ra tại thời điểm tương lai hoặc lịch trình chính thức trong thông cáo.",
        ["'will be + V-ing' dùng với giờ cụ thể trong tương lai (At 10 AM tomorrow, we will be touring the plant).", "'be scheduled to / be expected to / be due to + V0' là cụm cực phổ biến trong thông cáo báo chí TOEIC."],
        ["at 10 AM tomorrow", "be scheduled to", "be expected to", "be due to"],
        "Dùng V-ing sau 'be scheduled to' (đúng: is scheduled to open).",
        [
            ("At this time next week, our executives will be attending the Tokyo expo.", "Vào giờ này tuần tới, ban lãnh đạo sẽ đang dự triển lãm ở Tokyo."),
            ("The new logistics center is scheduled to open in early September.", "Trung tâm hậu cần mới dự kiến khai trương vào đầu tháng 9."),
        ],
        "The software update is scheduled _____ automatically at midnight.",
        ["install", "to install", "installing", "installed"], 1,
        "Cấu trúc 'be scheduled to + V0' → chọn 'to install'."
    ),
    _topic(
        "B1", 116, "Thì hoàn thành & Tường thuật", "pronoun", "VP.reported_indef",
        "Câu tường thuật & Đại từ bất định (anyone / whoever / neither of)",
        "said/told/announced that + S + V(lùi thì) | anyone/everyone/nobody + V(số ít)",
        "Tường thuật lại thông báo họp và chia đúng động từ với các đại từ bất định.",
        ["Sau động từ tường thuật quá khứ (announced, confirmed, stated), lùi thì trong mệnh đề that.", "Mọi đại từ bất định (-one, -body, -thing) và 'neither of / either of' đều chia động từ số ít trong văn phong chuẩn."],
        ["announced that", "everyone", "anyone", "neither of", "nothing"],
        "Chia động từ số nhiều cho 'everyone' hoặc 'anyone' (sai: Everyone are → đúng: Everyone is).",
        [
            ("The spokesperson confirmed that the branch would relocate in June.", "Người phát ngôn xác nhận chi nhánh sẽ chuyển địa điểm vào tháng 6."),
            ("Anyone interested in the mentorship program is encouraged to apply.", "Bất kỳ ai quan tâm đến chương trình cố vấn đều được khuyến khích đăng ký."),
        ],
        "Everyone on the project committee _____ invited to the milestone dinner.",
        ["are", "is", "were", "have been"], 1,
        "Đại từ bất định 'Everyone' luôn đi với động từ số ít → chọn 'is'."
    ),

    # =========================================================================
    # CEFR B2 — 16 CHUYÊN ĐỀ (5 nhóm chủ điểm)
    # =========================================================================
    _topic(
        "B2", 101, "Đảo ngữ nâng cao", "inversion", "COND.inversion",
        "Đảo ngữ Câu điều kiện (Should / Were / Had)",
        "Should + S + V0 | Were + S + (to V) | Had + S + V3/ed",
        "Bỏ 'If' và đảo trợ động từ lên đầu câu — cấu trúc trang trọng chuẩn TOEIC 800+.",
        ["Loại 1: Should you need assistance, please contact us.", "Loại 2: Were we to expand today, costs would rise. Loại 3: Had they ordered earlier, stock would have arrived."],
        ["Should you...", "Were we to...", "Had the team..."],
        "Giữ lại 'If' cùng lúc với đảo ngữ (sai: If should you need → đúng: Should you need).",
        [
            ("Should you require further assistance, please dial extension 204.", "Nếu quý khách cần hỗ trợ thêm, vui lòng bấm số máy lẻ 204."),
            ("Had the shipment left on schedule, it would have cleared customs yesterday.", "Giá như lô hàng rời cảng đúng lịch, nó đã thông quan hôm qua rồi."),
        ],
        "_____ you wish to cancel your subscription, please notify us 14 days in advance.",
        ["Should", "Had", "Were", "Unless"], 0,
        "Sau chủ ngữ là động từ nguyên mẫu 'wish' (đảo ngữ điều kiện loại 1) → dùng 'Should'."
    ),
    _topic(
        "B2", 102, "Đảo ngữ nâng cao", "inversion", "INV.negative_adv",
        "Đảo ngữ với Trạng từ phủ định (Not only / Rarely / Seldom / Under no circumstances)",
        "Negative Adv + Auxiliary (do/did/have/should) + S + V",
        "Nhấn mạnh ý trong thông cáo báo chí, diễn văn lãnh đạo và chính sách bảo mật cấp B2.",
        ["Not only did the campaign boost sales, but it also cut costs.", "Rarely / Seldom / Never / Little / Under no circumstances + Trợ động từ + S + V."],
        ["Not only", "Rarely", "Seldom", "Never", "Under no circumstances"],
        "Quên đảo trợ động từ lên trước chủ ngữ sau 'Not only' hoặc 'Rarely'.",
        [
            ("Not only did the campaign exceed its target, but it also won an award.", "Chiến dịch không chỉ vượt mục tiêu mà còn giành giải thưởng."),
            ("Under no circumstances should confidential client data be shared externally.", "Trong mọi trường hợp tuyệt đối không được chia sẻ dữ liệu khách hàng mật ra ngoài."),
        ],
        "Rarely _____ such strong demand for eco-friendly packaging.",
        ["we have seen", "have we seen", "we saw", "did we saw"], 1,
        "Trạng từ phủ định 'Rarely' đứng đầu câu → đảo trợ động từ 'have' lên trước 'we'."
    ),
    _topic(
        "B2", 103, "Đảo ngữ nâng cao", "inversion", "INV.only_so_that",
        "Đảo ngữ với Only after / Only when / So ... that",
        "Only after/when/by + cụm/mệnh đề + Aux + S + V | So + Adj + be + S + that...",
        "Nhấn mạnh điều kiện tiên quyết hoặc mức độ ấn tượng trong báo cáo phân tích cấp cao.",
        ["Với 'Only after/when + mệnh đề phụ', việc đảo ngữ diễn ra ở MỆNH ĐỀ CHÍNH phía sau.", "So successful was the launch that inventory sold out in 48 hours."],
        ["Only after", "Only when", "Only by", "So + Adj + be + S"],
        "Đảo ngữ nhầm ngay trong mệnh đề phụ sau 'Only when' thay vì đảo ở mệnh đề chính.",
        [
            ("Only after the audit finished did the board release the dividend.", "Chỉ sau khi kiểm toán xong, hội đồng quản trị mới công bố cổ tức."),
            ("Only by reducing waste can the factory meet its carbon targets.", "Chỉ bằng cách giảm rác thải, nhà máy mới đạt mục tiêu carbon."),
        ],
        "Only after reviewing the final blueprints _____ to approve the budget.",
        ["the committee agreed", "did the committee agree", "agreed the committee", "was the committee agree"], 1,
        "Đứng đầu là 'Only after...' → đảo trợ động từ quá khứ 'did' ở mệnh đề chính: 'did the committee agree'."
    ),
    _topic(
        "B2", 104, "Giả định & Điều kiện nâng cao", "subjunctive", "SUBJ.mandative",
        "Thức giả định (Subjunctive Mood) trong đề xuất & quy định",
        "recommend / suggest / insist / require / essential + that + S + (should) + V0",
        "Động từ sau 'that' luôn giữ nguyên mẫu không chia (kể cả ngôi thứ 3 số ít hay bị động 'be + V3').",
        ["Động từ: recommend, suggest, insist, demand, request, propose, stipulate.", "Tính từ: essential, imperative, mandatory, vital, crucial + that + S + V0."],
        ["recommend that", "essential that", "insist that", "be + V3"],
        "Chia '-s' hoặc 'is/was' sau 'that' trong câu giả định (đúng: requested that the clause be revised).",
        [
            ("The safety committee recommended that every lab technician wear goggles.", "Ủy ban an toàn khuyến nghị mọi kỹ thuật viên phòng thí nghiệm đeo kính bảo hộ."),
            ("It is imperative that the final report be submitted before 5:00 PM.", "Điều bắt buộc là báo cáo cuối cùng phải được nộp trước 5 giờ chiều."),
        ],
        "The legal department requested that the clause _____ revised immediately.",
        ["is", "was", "be", "being"], 2,
        "Thức giả định bị động 'requested that + S + be + V3' → chọn 'be'."
    ),
    _topic(
        "B2", 105, "Giả định & Điều kiện nâng cao", "conditionals", "COND.mixed",
        "Câu điều kiện hỗn hợp (Mixed Conditionals)",
        "If + Past Perfect (quá khứ), S + would + V0 + now/today (hiện tại)",
        "Kết nối nguyên nhân trong quá khứ (loại 3) với hệ quả còn tồn tại ở hiện tại (loại 2).",
        ["Nhận diện cực dễ nhờ trạng từ chỉ hiện tại (now, today, still) ở mệnh đề chính.", "Hoặc ngược lại: bản chất hiện tại (loại 2) ảnh hưởng đến sự việc quá khứ (loại 3)."],
        ["If + had V3, ... would V0 now", "today", "still"],
        "Thấy 'had + V3' là tự động chọn 'would have + V3' mà bỏ qua từ 'now' ở cuối câu.",
        [
            ("If we had invested in cloud storage earlier, our operating costs would be lower now.", "Giá như chúng ta đầu tư lưu trữ đám mây sớm hơn, chi phí hiện tại đã thấp hơn rồi."),
            ("Had she accepted the regional post, she would be leading the Hanoi office today.", "Giá như cô ấy nhận vị trí khu vực, hôm nay cô ấy đã đang dẫn dắt văn phòng Hà Nội."),
        ],
        "If the firm had upgraded its machinery last year, output _____ much higher today.",
        ["will be", "would be", "would have been", "is"], 1,
        "Giả định quá khứ (had upgraded) + kết quả hiện tại ('today') → điều kiện hỗn hợp 'would be'."
    ),
    _topic(
        "B2", 106, "Giả định & Điều kiện nâng cao", "subjunctive", "SUBJ.would_rather_time",
        "Cấu trúc Would rather & It is (high) time",
        "would rather + S + V2/ed (hiện tại) | It is high time + S + V2/ed",
        "Diễn tả mong muốn người khác làm gì hoặc lời nhắc đã đến lúc cần hành động ngay.",
        ["'would rather + V0' (chính mình làm) vs 'would rather + S + V2/ed' (muốn người khác làm).", "'It is (high/about) time + S + V2/ed' luôn chia động từ lùi về quá khứ đơn."],
        ["would rather + S + V2", "It is high time", "It is about time"],
        "Dùng hiện tại đơn sau 'It is high time + S' (sai: It is high time we review → đúng: reviewed).",
        [
            ("The client would rather we sent the revised quote before noon.", "Khách hàng muốn chúng tôi gửi báo giá sửa đổi trước trưa hơn."),
            ("It is high time the company modernized its legacy billing platform.", "Đã đến lúc công ty cần hiện đại hóa nền tảng thanh toán cũ kỹ rồi."),
        ],
        "It is high time our logistics team _____ a backup carrier for peak season.",
        ["select", "selects", "selected", "will select"], 2,
        "Cấu trúc 'It is high time + S + V2/ed' → chọn 'selected'."
    ),
    _topic(
        "B2", 107, "Rút gọn & Phân từ", "relative_clause", "RC.reduced",
        "Rút gọn Mệnh đề quan hệ (V-ing / V3 / to-V)",
        "Chủ động: V-ing | Bị động: V3/ed | Sau the first/last/only/so sánh nhất: to-V",
        "Rút gọn câu dài trong hợp đồng và báo cáo tài chính để đọc nhanh Part 5–7.",
        ["The staff (who are) working overtime → working overtime.", "Orders (which are) placed before 3 PM → placed before 3 PM."],
        ["V-ing (chủ động)", "V3/ed (bị động)", "the first to V"],
        "Dùng V-ing thay vì V3/ed cho danh từ chịu tác động bị động (sai: expenses incurring → đúng: incurred).",
        [
            ("Applications received after June 30 will not be considered.", "Các hồ sơ nhận được sau ngày 30 tháng 6 sẽ không được xem xét."),
            ("Ms. Sato was the first director to propose the green supply chain.", "Bà Sato là giám đốc đầu tiên đề xuất chuỗi cung ứng xanh."),
        ],
        "Any travel expenses _____ during the conference will be reimbursed.",
        ["incur", "incurring", "incurred", "incurs"], 2,
        "Rút gọn mệnh đề quan hệ bị động 'which are incurred' → chọn 'incurred'."
    ),
    _topic(
        "B2", 108, "Rút gọn & Phân từ", "clauses", "CL.participle_having",
        "Mệnh đề phân từ hoàn thành (Having + V3 / Being + V3)",
        "Having + V3, S + V (chủ động xảy ra trước) | Having been + V3 / V3, S + V (bị động)",
        "Gộp 2 mệnh đề cùng chủ ngữ để văn phong báo cáo mạch lạc, chuyên nghiệp.",
        ["'Having + V3' nhấn mạnh hành động ở vế đầu đã hoàn tất TRƯỚC hành động ở mệnh đề chính.", "Chủ ngữ ở mệnh đề chính BẮT BUỘC phải là chủ thể thực hiện phân từ đứng đầu câu."],
        ["Having + V3", "Having been + V3", "Built in...", "Facing..."],
        "Lỗi phân từ lơ lửng (dangling participle) khi 2 vế không cùng chủ ngữ.",
        [
            ("Having secured Series B funding, the startup opened two new offices.", "Sau khi huy động xong vòng Series B, công ty khởi nghiệp đã mở thêm hai văn phòng."),
            ("Founded in 1998, the firm now serves clients across thirty countries.", "Được thành lập năm 1998, công ty nay phục vụ khách hàng tại ba mươi quốc gia."),
        ],
        "_____ the market survey, the directors approved the new product line.",
        ["Having reviewed", "Reviewed", "Reviewing of", "To review"], 0,
        "Chủ ngữ 'the directors' chủ động xem xét khảo sát trước khi phê duyệt → 'Having reviewed'."
    ),
    _topic(
        "B2", 109, "Rút gọn & Phân từ", "passive_voice", "PASS.impersonal",
        "Bị động khách quan (It is reported that / S is believed to V)",
        "It is said/reported/expected that + S + V | S + be believed/expected + to V / to have V3",
        "Trích dẫn dự báo thị trường, báo cáo tài chính và nhận định chuyên gia theo văn phong báo chí.",
        ["Dạng 1: It is estimated that sales will climb 15%.", "Dạng 2: Sales are expected to climb 15% (hoặc 'to have climbed' nếu việc đã xảy ra)."],
        ["It is reported that", "is expected to", "is believed to have V3"],
        "Dùng 'to V0' khi sự việc được cho là đã xảy ra trong quá khứ (phải dùng 'to have + V3').",
        [
            ("The new tariff policy is expected to boost domestic manufacturing.", "Chính sách thuế quan mới được kỳ vọng sẽ thúc đẩy sản xuất trong nước."),
            ("The founder is believed to have drafted the original patent in 2005.", "Nhà sáng lập được cho là đã thảo bằng sáng chế gốc vào năm 2005."),
        ],
        "Regional demand for solar panels is projected _____ by 20 percent next year.",
        ["grow", "to grow", "growing", "grown"], 1,
        "Cấu trúc bị động khách quan 'be projected to + V0' → chọn 'to grow'."
    ),
    _topic(
        "B2", 110, "Mệnh đề danh ngữ & Liên kết văn bản", "clauses", "CL.noun_clauses",
        "Mệnh đề danh ngữ (that / whether / what / whoever)",
        "Whether + S + V + (or not) | What + V (cái mà) | Whoever + V (bất kỳ ai)",
        "Phân biệt cực chuẩn 'what' (thiếu S/O), 'that' (mệnh đề đủ) và 'whether' (liệu có... hay không).",
        ["Dùng 'whether' (không dùng 'if') khi đứng đầu câu làm chủ ngữ, sau giới từ, hoặc trước 'to-V / or not'.", "'whoever' đóng vai trò chủ ngữ của mệnh đề sau; 'whomever' đóng vai trò tân ngữ."],
        ["whether ... or not", "whether to V", "what matters", "whoever"],
        "Dùng 'that' khi phía sau thiếu tân ngữ (sai: I heard that he said → đúng: what he said).",
        [
            ("Whether the merger proceeds depends on regulatory approval.", "Liệu thương vụ sáp nhập có tiếp tục hay không phụ thuộc vào cơ quan quản lý."),
            ("Please forward the invoice to whoever handles vendor payments.", "Vui lòng chuyển hóa đơn cho bất kỳ ai phụ trách thanh toán nhà cung cấp."),
        ],
        "The committee has not yet decided _____ to renew the lease for five years.",
        ["that", "what", "whether", "which"], 2,
        "Trước 'to-V' diễn tả sự phân vân lựa chọn → bắt buộc dùng 'whether'."
    ),
    _topic(
        "B2", 111, "Mệnh đề danh ngữ & Liên kết văn bản", "conjunction", "CONJ.adv_connectors",
        "Trạng từ liên kết (However / Therefore / Nevertheless / Consequently / Moreover)",
        "Clause 1; however, Clause 2. | Clause 1. Therefore, Clause 2.",
        "Phân biệt trạng từ liên kết (đi với dấu chấm/chấm phẩy) với liên từ nối 2 mệnh đề.",
        ["Tương phản: however, nevertheless, nonetheless, conversely.", "Hệ quả: therefore, consequently, accordingly, thus. Bổ sung: moreover, furthermore."],
        ["; however,", "; therefore,", "; nevertheless,", "; consequently,"],
        "Nhầm dùng 'although' hoặc 'despite' vào vị trí giữa dấu chấm phẩy và dấu phẩy (; _____,).",
        [
            ("Raw material costs rose sharply; nevertheless, retail prices remained unchanged.", "Chi phí nguyên liệu tăng mạnh; tuy nhiên, giá bán lẻ vẫn giữ nguyên."),
            ("Demand surged in Q3. Consequently, we expanded night-shift production.", "Nhu cầu tăng vọt trong quý 3. Do đó, chúng tôi mở rộng sản xuất ca đêm."),
        ],
        "The prototype passed all stress tests; _____, mass production will begin in July.",
        ["although", "therefore", "despite", "unless"], 1,
        "Nằm giữa dấu chấm phẩy và dấu phẩy chỉ hệ quả → dùng trạng từ liên kết 'therefore'."
    ),
    _topic(
        "B2", 112, "Mệnh đề danh ngữ & Liên kết văn bản", "conjunction", "CONJ.formal_connectors",
        "Liên từ & Giới từ trang trọng (Whereas / Albeit / Notwithstanding / Given)",
        "Whereas + S + V (trong khi đó) | Albeit + Adj/Adv | Notwithstanding / Given + N",
        "Đọc hiểu và giải quyết chính xác các câu nối ý nâng cao trong hợp đồng và TOEIC Part 6–7.",
        ["'Whereas' dùng để đối chiếu trực tiếp hai số liệu/nhóm khác nhau.", "'Given + N' (= xét đến việc); 'Notwithstanding + N' (= bất chấp, tương đương Despite)."],
        ["whereas", "albeit", "notwithstanding", "given that", "inasmuch as"],
        "Nhầm 'whereas' (tương phản) với 'whereby' (nhờ đó mà / theo phương thức đó).",
        [
            ("Online sales grew by 18%, whereas in-store revenue dipped slightly.", "Doanh số trực tuyến tăng 18%, trong khi doanh thu tại cửa hàng giảm nhẹ."),
            ("Given the tight budget, the engineering division achieved remarkable results.", "Xét đến ngân sách eo hẹp, bộ phận kỹ thuật đã đạt kết quả đáng nể."),
        ],
        "_____ the current supply constraints, our factory met every quarterly target.",
        ["Whereas", "Notwithstanding", "Although", "Moreover"], 1,
        "Trước cụm danh từ 'the current supply constraints' mang nghĩa nhượng bộ → dùng 'Notwithstanding'."
    ),
    _topic(
        "B2", 113, "Mệnh đề danh ngữ & Liên kết văn bản", "pronoun", "PP.substitution_part6",
        "Đại từ thay thế & Mạch văn TOEIC Part 6 (those / one / the former / the latter)",
        "that of (thay N số ít) | those of (thay N số nhiều) | those who (những người mà)",
        "Tránh lặp danh từ trong câu so sánh học thuật và nối mạch đoạn văn TOEIC Part 6.",
        ["So sánh 2 đối tượng: 'The revenue of Branch A exceeded that of Branch B' (that = revenue).", "'those who + V(số nhiều)' chỉ nhóm người (Those who register early receive a discount)."],
        ["that of", "those of", "those who", "the former / the latter"],
        "Quên dùng 'that of / those of' khi so sánh 2 thuộc tính (sai: Sales of 2025 beat 2024).",
        [
            ("The warranty terms of the Pro line are longer than those of the basic series.", "Điều khoản bảo hành của dòng Pro dài hơn so với dòng cơ bản."),
            ("Those who register before May 1 will receive a complimentary pass.", "Những ai đăng ký trước ngày 1 tháng 5 sẽ nhận được vé miễn phí."),
        ],
        "This quarter's export figures surpassed _____ of the same period last year.",
        ["that", "those", "them", "they"], 1,
        "Thay thế cho danh từ số nhiều 'export figures' trong cấu trúc so sánh → chọn 'those'."
    ),
    _topic(
        "B2", 114, "Nhấn mạnh, Khuyết thiếu hoàn thành & Học thuật", "verb_tense", "MD.perfect_modals",
        "Động từ khuyết thiếu hoàn thành (must have / should have / might have + V3)",
        "must have V3 (chắc hẳn đã) | should have V3 (lẽ ra nên) | might/could have V3 (có lẽ đã)",
        "Suy đoán nguyên nhân sự cố quá khứ hoặc đánh giá điều đáng lẽ phải làm trong báo cáo hậu kiểm.",
        ["'must have + V3': suy luận logic chắc chắn cao về quá khứ.", "'should have + V3': phê bình/tiếc nuối việc lẽ ra nên làm nhưng đã không làm."],
        ["must have + V3", "should have + V3", "might have + V3", "could not have + V3"],
        "Dùng 'must not have V3' thay vì 'can't have V3' cho suy luận phủ định chắc chắn.",
        [
            ("The courier must have delivered the parcel to the wrong loading bay.", "Chắc hẳn nhân viên giao hàng đã giao kiện đến nhầm kho nhận hàng."),
            ("We should have tested the payment gateway before launching the sale.", "Lẽ ra chúng ta nên kiểm thử cổng thanh toán trước khi mở đợt khuyến mãi."),
        ],
        "The shipment is still missing; the label _____ been damaged in transit.",
        ["must", "might have", "should", "has to"], 1,
        "Suy đoán khả năng đã xảy ra trong quá khứ trước 'been damaged' → chọn 'might have'."
    ),
    _topic(
        "B2", 115, "Nhấn mạnh, Khuyết thiếu hoàn thành & Học thuật", "clauses", "CL.cleft_sentences",
        "Câu chẻ nhấn mạnh (Cleft Sentences: It is ... that / What ... is)",
        "It is/was + [Thành phần nhấn mạnh] + that/who + ... | What + S + V + is ...",
        "Nhấn mạnh đúng tác nhân, thời điểm hoặc yếu tố cốt lõi trong lập luận kinh doanh.",
        ["It was the new pricing model that attracted enterprise clients.", "What distinguishes our platform is its zero-downtime architecture."],
        ["It is ... that", "It was ... who", "What + S + V + is"],
        "Dùng 'which' thay vì 'that' trong câu chẻ (chuẩn nhất luôn dùng 'that', hoặc 'who' cho người).",
        [
            ("It was the regional director who initiated the sustainability audit.", "Chính giám đốc khu vực là người đã khởi xướng đợt kiểm toán bền vững."),
            ("What customers value most is rapid after-sales technical support.", "Điều khách hàng đánh giá cao nhất là hỗ trợ kỹ thuật sau bán hàng nhanh chóng."),
        ],
        "It was the sudden rise in fuel prices _____ forced airlines to revise fares.",
        ["what", "that", "whom", "where"], 1,
        "Cấu trúc câu chẻ nhấn mạnh 'It was + N + that + V' → chọn 'that'."
    ),
    _topic(
        "B2", 116, "Nhấn mạnh, Khuyết thiếu hoàn thành & Học thuật", "vocabulary", "CL.ellipsis_collocations",
        "Tỉnh lược (Ellipsis) & Collocations kinh doanh TOEIC 800+",
        "When / While / Once / If + V-ing / V3 / Adj | Collocations: reach a consensus, incur costs",
        "Nhận diện cấu trúc rút gọn chủ ngữ sau liên từ thời gian/điều kiện và cụm từ cố định điểm cao.",
        ["Tỉnh lược chủ ngữ + be sau liên từ: 'Once approved, the policy takes effect immediately' (= Once it is approved).", "Collocations TOEIC: reach an agreement, draw a conclusion, meet a deadline, incur expenses, comply with regulations."],
        ["Once + V3", "If necessary", "When + V-ing", "comply with", "meet a deadline"],
        "Dịch từng từ theo tiếng Việt (sai: do a decision → đúng: make a decision; keep a deadline → meet a deadline).",
        [
            ("Once approved by legal counsel, the partnership agreement will be signed.", "Một khi được bộ phận pháp chế phê duyệt, thỏa thuận đối tác sẽ được ký."),
            ("All contractors must comply with the updated workplace safety standards.", "Tất cả nhà thầu phải tuân thủ các tiêu chuẩn an toàn lao động cập nhật."),
        ],
        "Once _____ by the quality inspector, the batch is cleared for export.",
        ["certify", "certifying", "certified", "certification"], 2,
        "Tỉnh lược bị động 'Once (it is) certified' → chọn quá khứ phân từ 'certified'."
    ),
]
