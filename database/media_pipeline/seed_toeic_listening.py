"""
Seed 12 curated TOEIC Listening Part 1-4 Lessons (CEFR A1-B2) into PostgreSQL.

- Inserts into public.BAI_HOC (LoaiKyNang = 'Nghe', TrangThai = 'DaXuatBan')
  with structured JSON in NoiDung, speaker-tagged dialogue in LoiThoai,
  and pre-assigned AudioURL (/media/listening/{slug}.mp3).
- Inserts matching multiple-choice questions into public.CAU_HOI & public.PHUONG_AN
  with AudioURL pointing to the same listening track.
- 100% Idempotent: safe to re-run without creating duplicate rows.
"""

from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Any, Dict, List

import psycopg2
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parents[2]
load_dotenv(ROOT_DIR / ".env")

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://linguago:linguago123@127.0.0.1:5433/linguago",
)

COURSE_BY_LEVEL = {"A1": 1, "A2": 2, "B1": 3, "B2": 4}

TOEIC_LISTENING_UNITS: List[Dict[str, Any]] = [
    # ==================== CEFR A1 (3 Units: Part 1, Part 2, Part 3) ====================
    {
        "slug": "toeic-p1-a1-office-desk",
        "part": "Part 1",
        "level": "A1",
        "title": "TOEIC Part 1 · Mô tả văn phòng & Bàn làm việc (A1)",
        "topic": "Văn phòng cơ bản",
        "instruction": "Nghe 4 câu mô tả bức ảnh bàn làm việc và chọn đáp án khớp nhất.",
        "segments": [
            {"speaker": "Narrator", "voice": "en-US-AriaNeural", "en": "Look at the picture of the office desk. Statement A: A woman is typing on a laptop.", "vi": "Nhìn bức ảnh bàn làm việc. Câu A: Một người phụ nữ đang gõ trên laptop."},
            {"speaker": "Narrator", "voice": "en-US-AriaNeural", "en": "Statement B: Several notebooks are stacked next to a coffee mug.", "vi": "Câu B: Một vài cuốn sổ đang xếp cạnh cốc cà phê."},
            {"speaker": "Narrator", "voice": "en-US-AriaNeural", "en": "Statement C: The office chairs are being carried outside.", "vi": "Câu C: Những chiếc ghế văn phòng đang được mang ra ngoài."},
            {"speaker": "Narrator", "voice": "en-US-AriaNeural", "en": "Statement D: A printer is being repaired on the floor.", "vi": "Câu D: Một chiếc máy in đang được sửa trên sàn."},
        ],
        "questions": [
            {
                "q": "[Part 1 · A1] Which statement best describes the items neatly placed on the desk?",
                "opts": [
                    "A woman is typing on a laptop.",
                    "Several notebooks are stacked next to a coffee mug.",
                    "The office chairs are being carried outside.",
                    "A printer is being repaired on the floor.",
                ],
                "ans": 1,
                "exp": "Câu B mô tả đúng trạng thái tĩnh: các cuốn sổ được xếp chồng cạnh cốc cà phê.",
            },
            {
                "q": "[Part 1 · A1] What object is mentioned next to the notebooks?",
                "opts": ["A desk lamp", "A coffee mug", "A telephone", "A calendar"],
                "ans": 1,
                "exp": "Người đọc nêu rõ 'stacked next to a coffee mug'.",
            },
        ],
    },
    {
        "slug": "toeic-p2-a1-reception-qa",
        "part": "Part 2",
        "level": "A1",
        "title": "TOEIC Part 2 · Hỏi đáp quầy lễ tân & Giờ làm việc (A1)",
        "topic": "Hỏi đáp ngắn",
        "instruction": "Nghe câu hỏi ngắn và 3 phương án trả lời, chọn phản hồi tự nhiên nhất.",
        "segments": [
            {"speaker": "Woman", "voice": "en-US-AriaNeural", "en": "Question 1: Where is the main reception desk?", "vi": "Câu hỏi 1: Quầy lễ tân chính ở đâu?"},
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "A: On the first floor near the glass entrance. B: At nine thirty tomorrow. C: Yes, she works at the desk.", "vi": "A: Ở tầng một gần cửa kính. B: Lúc 9h30 ngày mai. C: Vâng, cô ấy làm ở bàn."},
            {"speaker": "Woman", "voice": "en-US-AriaNeural", "en": "Question 2: When does the cafeteria open for lunch?", "vi": "Câu hỏi 2: Căng-tin mở cửa bữa trưa lúc mấy giờ?"},
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "A: Right across from the elevator. B: Starting at eleven thirty. C: I ordered a chicken sandwich.", "vi": "A: Ngay đối diện thang máy. B: Bắt đầu lúc 11h30. C: Tôi đã gọi bánh mì gà."},
        ],
        "questions": [
            {
                "q": "[Part 2 · A1] Where is the main reception desk?",
                "opts": [
                    "On the first floor near the glass entrance.",
                    "At nine thirty tomorrow.",
                    "Yes, she works at the desk.",
                    "It costs twenty dollars.",
                ],
                "ans": 0,
                "exp": "Câu hỏi 'Where' cần câu trả lời chỉ địa điểm: 'On the first floor near the glass entrance'.",
            },
            {
                "q": "[Part 2 · A1] When does the cafeteria open for lunch?",
                "opts": [
                    "Right across from the elevator.",
                    "Starting at eleven thirty.",
                    "I ordered a chicken sandwich.",
                    "Because it is raining.",
                ],
                "ans": 1,
                "exp": "Câu hỏi 'When' yêu cầu mốc thời gian: 'Starting at eleven thirty'.",
            },
        ],
    },
    {
        "slug": "toeic-p3-a1-badge-pickup",
        "part": "Part 3",
        "level": "A1",
        "title": "TOEIC Part 3 · Nhận thẻ nhân viên mới (A1)",
        "topic": "Ngày đầu đi làm",
        "instruction": "Nghe hội thoại giữa nhân viên mới và lễ tân, trả lời 3 câu hỏi.",
        "segments": [
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "Good morning. Today is my first day in the Design Department. I am here to pick up my staff badge.", "vi": "Chào buổi sáng. Hôm nay là ngày đầu tôi làm ở phòng Thiết kế. Tôi đến nhận thẻ nhân viên."},
            {"speaker": "Woman", "voice": "en-US-AriaNeural", "en": "Welcome to the company! May I see your photo ID and your welcome email?", "vi": "Chào mừng bạn đến công ty! Cho tôi xem giấy tờ có ảnh và email chào mừng nhé?"},
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "Sure, here is my passport. Let me open the email on my phone.", "vi": "Vâng, đây là hộ chiếu của tôi. Để tôi mở email trên điện thoại."},
            {"speaker": "Woman", "voice": "en-US-AriaNeural", "en": "Thank you. Your badge is ready. Please take the elevator to the fourth floor and ask for Ms. Lin.", "vi": "Cảm ơn bạn. Thẻ của bạn đã sẵn sàng. Hãy đi thang máy lên tầng 4 và hỏi gặp chị Lin nhé."},
        ],
        "questions": [
            {
                "q": "[Part 3 · A1] Why is the man visiting the front desk?",
                "opts": [
                    "To deliver a package",
                    "To pick up his staff badge",
                    "To schedule a job interview",
                    "To fix his phone",
                ],
                "ans": 1,
                "exp": "Người đàn ông nói rõ: 'I am here to pick up my staff badge.'",
            },
            {
                "q": "[Part 3 · A1] Which department is the man joining?",
                "opts": ["Finance", "Sales", "Design", "Security"],
                "ans": 2,
                "exp": "Anh ấy giới thiệu: 'Today is my first day in the Design Department.'",
            },
            {
                "q": "[Part 3 · A1] Where should the man go next?",
                "opts": [
                    "To the cafeteria",
                    "To the fourth floor",
                    "To the parking garage",
                    "To the main entrance",
                ],
                "ans": 1,
                "exp": "Lễ tân hướng dẫn: 'Please take the elevator to the fourth floor and ask for Ms. Lin.'",
            },
        ],
    },
    # ==================== CEFR A2 (3 Units: Part 2, Part 3, Part 4) ====================
    {
        "slug": "toeic-p2-a2-shipment-status",
        "part": "Part 2",
        "level": "A2",
        "title": "TOEIC Part 2 · Theo dõi đơn hàng & Lịch giao nhận (A2)",
        "topic": "Logistics & Kho vận",
        "instruction": "Nghe các câu hỏi công việc về vận chuyển và chọn hồi đáp phù hợp nhất.",
        "segments": [
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "Question 1: Has the printer paper shipment arrived yet?", "vi": "Câu 1: Lô giấy in đã giao tới chưa?"},
            {"speaker": "Woman", "voice": "en-GB-SoniaNeural", "en": "A: Yes, it was delivered to the loading dock ten minutes ago. B: I printed twenty copies. C: Next to the conference room.", "vi": "A: Rồi, hàng được giao ở bến bốc dỡ 10 phút trước. B: Tôi đã in 20 bản. C: Cạnh phòng họp."},
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "Question 2: Who should I contact about a damaged box?", "vi": "Câu 2: Tôi nên liên hệ ai về thùng hàng bị hỏng?"},
            {"speaker": "Woman", "voice": "en-GB-SoniaNeural", "en": "A: By Friday afternoon. B: David in the warehouse handles all claims. C: The box is very heavy.", "vi": "A: Trước chiều thứ Sáu. B: David ở kho phụ trách mọi khiếu nại. C: Cái thùng rất nặng."},
        ],
        "questions": [
            {
                "q": "[Part 2 · A2] Has the printer paper shipment arrived yet?",
                "opts": [
                    "Yes, it was delivered to the loading dock ten minutes ago.",
                    "I printed twenty copies.",
                    "Next to the conference room.",
                    "We need to buy a new printer.",
                ],
                "ans": 0,
                "exp": "Câu hỏi Yes/No thì Hiện tại hoàn thành được trả lời trực tiếp bằng 'Yes, it was delivered...'",
            },
            {
                "q": "[Part 2 · A2] Who should I contact about a damaged box?",
                "opts": [
                    "By Friday afternoon.",
                    "David in the warehouse handles all claims.",
                    "The box is very heavy.",
                    "At the central post office.",
                ],
                "ans": 1,
                "exp": "Câu hỏi 'Who' cần tên người phụ trách: 'David in the warehouse'.",
            },
        ],
    },
    {
        "slug": "toeic-p3-a2-travel-booking",
        "part": "Part 3",
        "level": "A2",
        "title": "TOEIC Part 3 · Đặt vé máy bay & Khách sạn công tác (A2)",
        "topic": "Công tác & Di chuyển",
        "instruction": "Nghe cuộc trao đổi giữa hai đồng nghiệp về chuyến công tác Singapore.",
        "segments": [
            {"speaker": "Woman", "voice": "en-US-AriaNeural", "en": "Hi Kevin, did you book our flights to Singapore for the trade show next Wednesday?", "vi": "Chào Kevin, anh đã đặt vé bay đi Singapore cho hội chợ thứ Tư tới chưa?"},
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "I reserved the morning flight at 8:15 AM, so we will arrive before lunch. However, the hotel near the convention center is fully booked.", "vi": "Tôi đặt chuyến sáng 8h15 để kịp đến trước trưa. Tuy nhiên khách sạn gần trung tâm hội nghị đã hết phòng."},
            {"speaker": "Woman", "voice": "en-US-AriaNeural", "en": "Oh no. Did you find another option nearby?", "vi": "Ồ không. Anh có tìm được lựa chọn nào khác gần đó không?"},
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "Yes, I found a business hotel two subway stops away that includes free breakfast and airport shuttle service.", "vi": "Có, tôi tìm được một khách sạn công tác cách 2 trạm tàu điện ngầm, bao gồm bữa sáng miễn phí và xe đưa đón sân bay."},
        ],
        "questions": [
            {
                "q": "[Part 3 · A2] Why are the speakers traveling to Singapore?",
                "opts": [
                    "To open a new branch",
                    "To attend a trade show",
                    "To interview new staff",
                    "To inspect a factory",
                ],
                "ans": 1,
                "exp": "Người phụ nữ hỏi về chuyến đi 'for the trade show next Wednesday'.",
            },
            {
                "q": "[Part 3 · A2] What problem does Kevin mention?",
                "opts": [
                    "The morning flight was canceled.",
                    "The preferred hotel has no rooms left.",
                    "The trade show was postponed.",
                    "His passport expired.",
                ],
                "ans": 1,
                "exp": "Kevin nói: 'the hotel near the convention center is fully booked.'",
            },
            {
                "q": "[Part 3 · A2] What is included at the alternative hotel?",
                "opts": [
                    "Free breakfast and an airport shuttle",
                    "A private meeting room",
                    "Free laundry service",
                    "Discounted subway tickets",
                ],
                "ans": 0,
                "exp": "Khách sạn thay thế 'includes free breakfast and airport shuttle service'.",
            },
        ],
    },
    {
        "slug": "toeic-p4-a2-office-announcement",
        "part": "Part 4",
        "level": "A2",
        "title": "TOEIC Part 4 · Thông báo bảo trì thang máy tòa nhà (A2)",
        "topic": "Thông báo nội bộ",
        "instruction": "Nghe thông báo ngắn từ ban quản lý tòa nhà và trả lời 3 câu hỏi.",
        "segments": [
            {"speaker": "Announcer", "voice": "en-GB-SoniaNeural", "en": "Attention all staff on floors three through eight. This is a quick reminder from Building Management.", "vi": "Xin chú ý toàn thể nhân viên từ tầng 3 đến tầng 8. Đây là lời nhắc nhanh từ Ban quản lý tòa nhà."},
            {"speaker": "Announcer", "voice": "en-GB-SoniaNeural", "en": "Tomorrow morning, from nine to eleven, technicians will perform routine maintenance on the east elevators.", "vi": "Sáng mai, từ 9h đến 11h, kỹ thuật viên sẽ bảo trì định kỳ các thang máy phía đông."},
            {"speaker": "Announcer", "voice": "en-GB-SoniaNeural", "en": "During those two hours, please use the west elevators near the parking entrance or the central staircase.", "vi": "Trong 2 giờ đó, vui lòng sử dụng thang máy phía tây gần lối vào bãi đỗ xe hoặc cầu thang bộ trung tâm."},
            {"speaker": "Announcer", "voice": "en-GB-SoniaNeural", "en": "All elevators will resume normal service by eleven thirty. Thank you for your cooperation.", "vi": "Mọi thang máy sẽ hoạt động lại bình thường trước 11h30. Cảm ơn sự hợp tác của các bạn."},
        ],
        "questions": [
            {
                "q": "[Part 4 · A2] What is the main purpose of the announcement?",
                "opts": [
                    "To introduce a new security badge",
                    "To inform staff about elevator maintenance",
                    "To announce a fire drill",
                    "To close the parking garage",
                ],
                "ans": 1,
                "exp": "Thông báo nhắc nhở nhân viên về việc bảo trì định kỳ thang máy phía đông.",
            },
            {
                "q": "[Part 4 · A2] How long will the maintenance work last?",
                "opts": ["One hour", "Two hours", "Four hours", "All day"],
                "ans": 1,
                "exp": "Bảo trì diễn ra từ 9h đến 11h ('During those two hours').",
            },
            {
                "q": "[Part 4 · A2] What are employees advised to use instead?",
                "opts": [
                    "The cargo lift",
                    "The west elevators or central staircase",
                    "The rooftop exit",
                    "The main reception entrance",
                ],
                "ans": 1,
                "exp": "Ban quản lý khuyên dùng 'the west elevators ... or the central staircase'.",
            },
        ],
    },
    # ==================== CEFR B1 (3 Units: Part 3 x2, Part 4) ====================
    {
        "slug": "toeic-p3-b1-product-launch-delay",
        "part": "Part 3",
        "level": "B1",
        "title": "TOEIC Part 3 · Điều chỉnh lịch ra mắt sản phẩm mới (B1)",
        "topic": "Quản trị dự án",
        "instruction": "Nghe cuộc họp nhanh giữa trưởng nhóm sản phẩm và bộ phận tiếp thị.",
        "segments": [
            {"speaker": "Woman", "voice": "en-US-AriaNeural", "en": "Marcus, our QA engineers just found a battery drain issue in the new smart watch firmware.", "vi": "Marcus, kỹ sư QA vừa phát hiện lỗi hao pin trong firmware của đồng hồ thông minh mới."},
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "How serious is it? Our marketing campaign is scheduled to launch on October tenth.", "vi": "Mức độ nghiêm trọng ra sao? Chiến dịch marketing dự kiến khởi chạy ngày 10 tháng 10."},
            {"speaker": "Woman", "voice": "en-US-AriaNeural", "en": "Engineering needs five extra days to patch and retest it. If we ship now, customer returns will spike.", "vi": "Đội kỹ thuật cần thêm 5 ngày để vá và kiểm thử lại. Nếu xuất xưởng bây giờ, tỷ lệ trả hàng sẽ tăng vọt."},
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "Agreed. Let's push the release to October seventeenth and notify our retail partners this afternoon so they can update their displays.", "vi": "Đồng ý. Hãy dời ngày phát hành sang 17/10 và thông báo cho các đối tác bán lẻ chiều nay để họ cập nhật quầy trưng bày."},
        ],
        "questions": [
            {
                "q": "[Part 3 · B1] What problem was discovered by the QA engineers?",
                "opts": [
                    "A cracked display screen",
                    "A battery drain issue in the firmware",
                    "A shortage of packaging boxes",
                    "A pricing mistake on the website",
                ],
                "ans": 1,
                "exp": "Người phụ nữ báo cáo: 'our QA engineers just found a battery drain issue in the new smart watch firmware.'",
            },
            {
                "q": "[Part 3 · B1] Why does the woman recommend delaying the shipment?",
                "opts": [
                    "To wait for a holiday sale",
                    "To prevent a spike in customer returns",
                    "To hire more sales representatives",
                    "To redesign the watch strap",
                ],
                "ans": 1,
                "exp": "Cô ấy cảnh báo: 'If we ship now, customer returns will spike.'",
            },
            {
                "q": "[Part 3 · B1] What will the speakers do this afternoon?",
                "opts": [
                    "Cancel the marketing campaign",
                    "Inform retail partners about the new launch date",
                    "Order new batteries from another supplier",
                    "Hold a press conference",
                ],
                "ans": 1,
                "exp": "Marcus chốt: 'notify our retail partners this afternoon so they can update their displays.'",
            },
        ],
    },
    {
        "slug": "toeic-p3-b1-vendor-contract",
        "part": "Part 3",
        "level": "B1",
        "title": "TOEIC Part 3 · Đàm phán chiết khấu nhà cung cấp (B1)",
        "topic": "Mua sắm & Hợp đồng",
        "instruction": "Nghe cuộc đàm phán giữa phòng thu mua và đại diện nhà cung cấp.",
        "segments": [
            {"speaker": "Man", "voice": "en-GB-RyanNeural", "en": "Thanks for sending the annual quotation, Elena. We are happy with your paper quality, but the unit price is eight percent above our budget.", "vi": "Cảm ơn Elena đã gửi báo giá năm. Chúng tôi hài lòng với chất lượng giấy nhưng đơn giá cao hơn ngân sách 8%."},
            {"speaker": "Woman", "voice": "en-US-AriaNeural", "en": "I understand. Raw pulp prices rose this quarter, though I can offer a six percent volume discount if you commit to quarterly orders of five hundred cartons.", "vi": "Tôi hiểu. Giá bột giấy quý này tăng, tuy nhiên tôi có thể giảm 6% theo sản lượng nếu bên anh cam kết đặt 500 thùng mỗi quý."},
            {"speaker": "Man", "voice": "en-GB-RyanNeural", "en": "Five hundred cartons per quarter works for our three regional warehouses. Could you also waive the express delivery fee?", "vi": "500 thùng mỗi quý phù hợp với 3 kho khu vực của chúng tôi. Chị có thể miễn thêm phí giao nhanh không?"},
            {"speaker": "Woman", "voice": "en-US-AriaNeural", "en": "For a twelve-month contract, yes—standard and express shipping will both be complimentary. I will email the revised agreement by five o'clock.", "vi": "Với hợp đồng 12 tháng thì được—cả giao chuẩn và giao nhanh đều miễn phí. Tôi sẽ gửi hợp đồng sửa đổi qua email trước 5 giờ."},
        ],
        "questions": [
            {
                "q": "[Part 3 · B1] What concern does the man raise about the quotation?",
                "opts": [
                    "The paper quality is inconsistent.",
                    "The unit price exceeds their budget.",
                    "Delivery times are too slow.",
                    "The contract duration is too short.",
                ],
                "ans": 1,
                "exp": "Người đàn ông nói: 'the unit price is eight percent above our budget.'",
            },
            {
                "q": "[Part 3 · B1] What condition is required for the six percent discount?",
                "opts": [
                    "Paying the entire year in cash",
                    "Ordering 500 cartons every quarter",
                    "Picking up goods directly at the factory",
                    "Switching to recycled paper",
                ],
                "ans": 1,
                "exp": "Elena đề xuất giảm 6% nếu cam kết 'quarterly orders of five hundred cartons'.",
            },
            {
                "q": "[Part 3 · B1] What extra benefit does Elena agree to provide?",
                "opts": [
                    "Free storage racks",
                    "Complimentary standard and express shipping",
                    "A 30-day free trial",
                    "Extra warehouse staff",
                ],
                "ans": 1,
                "exp": "Với hợp đồng 12 tháng, 'standard and express shipping will both be complimentary'.",
            },
        ],
    },
    {
        "slug": "toeic-p4-b1-workshop-welcome",
        "part": "Part 4",
        "level": "B1",
        "title": "TOEIC Part 4 · Khai mạc hội thảo Kỹ năng Thuyết trình (B1)",
        "topic": "Đào tạo & Hội thảo",
        "instruction": "Nghe bài phát biểu mở đầu hội thảo và chọn đáp án đúng cho 3 câu hỏi.",
        "segments": [
            {"speaker": "Speaker", "voice": "en-US-GuyNeural", "en": "Good morning everyone, and welcome to the Annual Business Communication Workshop hosted at Harbor Center.", "vi": "Chào buổi sáng mọi người, chào mừng đến với Hội thảo Giao tiếp Kinh doanh Thường niên tại Harbor Center."},
            {"speaker": "Speaker", "voice": "en-US-GuyNeural", "en": "Before our keynote speaker Dr. Hannah Cho begins, please note one schedule change: the Data Storytelling session originally in Room B has moved to the Grand Hall due to high registration.", "vi": "Trước khi diễn giả chính TS. Hannah Cho bắt đầu, xin lưu ý một thay đổi lịch: phiên Kể chuyện bằng Dữ liệu vốn ở phòng B đã chuyển sang Hội trường Lớn do lượng đăng ký cao."},
            {"speaker": "Speaker", "voice": "en-US-GuyNeural", "en": "Printed workbooks are inside your welcome folders, and downloadable slides will be posted on our portal right after lunch.", "vi": "Sổ bài tập in sẵn nằm trong tập hồ sơ chào mừng, còn slide tải về sẽ được đăng trên cổng thông tin ngay sau bữa trưa."},
            {"speaker": "Speaker", "voice": "en-US-GuyNeural", "en": "Please switch your phones to silent mode, and enjoy today's sessions.", "vi": "Xin hãy chuyển điện thoại sang chế độ im lặng và tận hưởng các phiên hội thảo hôm nay."},
        ],
        "questions": [
            {
                "q": "[Part 4 · B1] Why was the Data Storytelling session moved to the Grand Hall?",
                "opts": [
                    "Room B had an audio failure.",
                    "More people registered than expected.",
                    "Dr. Hannah Cho requested a larger stage.",
                    "The catering team needed Room B.",
                ],
                "ans": 1,
                "exp": "Diễn giả giải thích: 'moved to the Grand Hall due to high registration.'",
            },
            {
                "q": "[Part 4 · B1] Where can participants find the printed workbooks?",
                "opts": [
                    "At the registration desk",
                    "Inside their welcome folders",
                    "On the online portal",
                    "In the cafeteria",
                ],
                "ans": 1,
                "exp": "Bài nói nêu: 'Printed workbooks are inside your welcome folders.'",
            },
            {
                "q": "[Part 4 · B1] When will the downloadable slides become available?",
                "opts": [
                    "Before the keynote",
                    "Right after lunch",
                    "Next Monday morning",
                    "At the end of the week",
                ],
                "ans": 1,
                "exp": "Slide sẽ được đăng 'right after lunch'.",
            },
        ],
    },
    # ==================== CEFR B2 (3 Units: Part 3, Part 4 x2) ====================
    {
        "slug": "toeic-p3-b2-cloud-migration-audit",
        "part": "Part 3",
        "level": "B2",
        "title": "TOEIC Part 3 · Đánh giá rủi ro chuyển đổi hạ tầng Cloud (B2)",
        "topic": "Công nghệ & Bảo mật",
        "instruction": "Nghe cuộc thảo luận chuyên sâu giữa CTO và chuyên gia kiểm toán bảo mật.",
        "segments": [
            {"speaker": "Woman", "voice": "en-GB-SoniaNeural", "en": "Daniel, we completed the penetration test on the new cloud cluster. Overall encryption meets ISO standards, but latency on the Asia-Pacific replica spiked during peak load.", "vi": "Daniel, chúng tôi đã hoàn tất kiểm thử xâm nhập trên cụm cloud mới. Mã hóa tổng thể đạt chuẩn ISO, nhưng độ trễ ở bản sao châu Á - Thái Bình Dương tăng vọt lúc cao điểm."},
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "That explains the timeout warnings from our Tokyo clients. Did your team isolate whether it's a database indexing bottleneck or bandwidth throttling?", "vi": "Điều đó giải thích các cảnh báo timeout từ khách hàng Tokyo. Đội chị đã khoanh vùng được là do nút cổ chai index cơ sở dữ liệu hay bóp băng thông chưa?"},
            {"speaker": "Woman", "voice": "en-GB-SoniaNeural", "en": "It is primarily unindexed audit queries competing with live read traffic. Splitting analytics onto a dedicated read-only replica should cut response times by sixty percent.", "vi": "Chủ yếu do các truy vấn audit chưa đánh index tranh chấp với lưu lượng đọc thực tế. Tách phân tích sang một read-replica riêng sẽ giảm 60% thời gian phản hồi."},
            {"speaker": "Man", "voice": "en-US-GuyNeural", "en": "Let's provision that replica tonight and rerun the load benchmark before we sign off on Friday's production cutover.", "vi": "Hãy khởi tạo replica đó tối nay và chạy lại bài kiểm tra tải trước khi phê duyệt chuyển đổi production vào thứ Sáu."},
        ],
        "questions": [
            {
                "q": "[Part 3 · B2] What issue was uncovered during the cloud cluster evaluation?",
                "opts": [
                    "Encryption failed ISO compliance.",
                    "Latency spiked on the Asia-Pacific replica under peak load.",
                    "Tokyo clients lost their backup data.",
                    "Cloud hosting costs doubled unexpectedly.",
                ],
                "ans": 1,
                "exp": "Chuyên gia báo cáo: 'latency on the Asia-Pacific replica spiked during peak load.'",
            },
            {
                "q": "[Part 3 · B2] What is identified as the primary root cause?",
                "opts": [
                    "Insufficient fiber bandwidth",
                    "Unindexed audit queries competing with live reads",
                    "Outdated firewall firmware",
                    "Missing user authentication tokens",
                ],
                "ans": 1,
                "exp": "Nguyên nhân gốc: 'unindexed audit queries competing with live read traffic.'",
            },
            {
                "q": "[Part 3 · B2] What will happen before Friday's production cutover?",
                "opts": [
                    "A dedicated read-only replica will be provisioned and load-tested.",
                    "All Tokyo clients will be moved to European servers.",
                    "The migration will be canceled for one quarter.",
                    "Audit logging will be permanently disabled.",
                ],
                "ans": 0,
                "exp": "Daniel quyết định: 'provision that replica tonight and rerun the load benchmark before we sign off on Friday's production cutover.'",
            },
        ],
    },
    {
        "slug": "toeic-p4-b2-quarterly-earnings",
        "part": "Part 4",
        "level": "B2",
        "title": "TOEIC Part 4 · Báo cáo tài chính Quý 3 cho cổ đông (B2)",
        "topic": "Tài chính & Quản trị",
        "instruction": "Nghe trích đoạn báo cáo tài chính Quý 3 của Giám đốc Tài chính và trả lời 3 câu hỏi.",
        "segments": [
            {"speaker": "CFO", "voice": "en-US-AriaNeural", "en": "Thank you for joining Meridian Logistics' third-quarter earnings briefing. Consolidated revenue climbed fourteen percent year over year to eighty-two million dollars.", "vi": "Cảm ơn quý vị đã tham dự buổi công bố kết quả quý 3 của Meridian Logistics. Doanh thu hợp nhất tăng 14% so với cùng kỳ lên 82 triệu USD."},
            {"speaker": "CFO", "voice": "en-US-AriaNeural", "en": "Growth was driven primarily by our cold-chain pharmaceutical segment, which offset softer margins in standard parcel freight caused by higher aviation fuel surcharges.", "vi": "Tăng trưởng chủ yếu đến từ mảng chuỗi lạnh dược phẩm, giúp bù đắp biên lợi nhuận thấp hơn ở mảng bưu kiện tiêu chuẩn do phụ phí nhiên liệu hàng không tăng."},
            {"speaker": "CFO", "voice": "en-US-AriaNeural", "en": "Operating cash flow remained robust, enabling us to reduce long-term debt by nine million dollars while funding automated sorting hubs in Osaka and Rotterdam.", "vi": "Dòng tiền hoạt động duy trì mạnh mẽ, cho phép chúng tôi giảm 9 triệu USD nợ dài hạn đồng thời đầu tư trung tâm phân loại tự động tại Osaka và Rotterdam."},
            {"speaker": "CFO", "voice": "en-US-AriaNeural", "en": "Looking ahead to Q4, we are raising our full-year operating margin guidance to eleven point five percent.", "vi": "Hướng tới quý 4, chúng tôi nâng dự báo biên lợi nhuận hoạt động cả năm lên 11,5%."},
        ],
        "questions": [
            {
                "q": "[Part 4 · B2] What was the primary driver of Meridian Logistics' Q3 revenue growth?",
                "opts": [
                    "Standard parcel freight",
                    "Cold-chain pharmaceutical logistics",
                    "Lower aviation fuel prices",
                    "Selling warehouse real estate",
                ],
                "ans": 1,
                "exp": "CFO khẳng định: 'Growth was driven primarily by our cold-chain pharmaceutical segment.'",
            },
            {
                "q": "[Part 4 · B2] Why were margins softer in standard parcel freight?",
                "opts": [
                    "Labor strikes in Rotterdam",
                    "Higher aviation fuel surcharges",
                    "Customs clearance delays",
                    "Currency exchange fluctuations",
                ],
                "ans": 1,
                "exp": "Biên lợi nhuận giảm do 'higher aviation fuel surcharges'.",
            },
            {
                "q": "[Part 4 · B2] How did the company use its strong operating cash flow?",
                "opts": [
                    "To pay down debt and invest in automated sorting hubs",
                    "To acquire a rival airline",
                    "To repurchase company shares",
                    "To expand retail storefronts",
                ],
                "ans": 0,
                "exp": "Công ty dùng dòng tiền để 'reduce long-term debt by nine million dollars while funding automated sorting hubs'.",
            },
        ],
    },
    {
        "slug": "toeic-p4-b2-sustainability-briefing",
        "part": "Part 4",
        "level": "B2",
        "title": "TOEIC Part 4 · Chiến lược Chuỗi cung ứng Xanh 2027 (B2)",
        "topic": "ESG & Phát triển bền vững",
        "instruction": "Nghe bài thuyết trình chiến lược ESG và trả lời 3 câu hỏi phân tích.",
        "segments": [
            {"speaker": "Director", "voice": "en-GB-RyanNeural", "en": "Good afternoon, partners. Today I want to outline our 2027 Green Supply Chain roadmap, which targets a forty percent reduction in Scope 3 packaging emissions.", "vi": "Chào buổi chiều các đối tác. Hôm nay tôi muốn trình bày lộ trình Chuỗi cung ứng Xanh 2027, hướng tới giảm 40% phát thải bao bì Phạm vi 3."},
            {"speaker": "Director", "voice": "en-GB-RyanNeural", "en": "Starting in January, every tier-one manufacturer will transition to FSC-certified corrugated cartons and soy-based inks, eliminating single-use foam inserts.", "vi": "Từ tháng Một, mọi nhà sản xuất cấp 1 sẽ chuyển sang thùng carton đạt chuẩn FSC và mực gốc đậu nành, loại bỏ xốp chèn dùng một lần."},
            {"speaker": "Director", "voice": "en-GB-RyanNeural", "en": "To ease the upfront retooling expense, our company has established a two-million-dollar green transition fund offering zero-interest financing to qualifying suppliers.", "vi": "Để giảm bớt chi phí đổi mới thiết bị ban đầu, công ty đã lập quỹ chuyển đổi xanh 2 triệu USD cung cấp tài trợ lãi suất 0% cho nhà cung cấp đủ điều kiện."},
            {"speaker": "Director", "voice": "en-GB-RyanNeural", "en": "Applications open next Monday, and our procurement advisors will host one-on-one clinics throughout the month.", "vi": "Hồ sơ mở đăng ký thứ Hai tới, và cố vấn thu mua sẽ tổ chức tư vấn 1-1 suốt tháng."},
        ],
        "questions": [
            {
                "q": "[Part 4 · B2] What is the main goal of the 2027 Green Supply Chain roadmap?",
                "opts": [
                    "To cut packaging emissions by 40 percent",
                    "To relocate factories closer to ports",
                    "To replace all delivery trucks with drones",
                    "To reduce supplier headcount by half",
                ],
                "ans": 0,
                "exp": "Lộ trình đặt mục tiêu 'a forty percent reduction in Scope 3 packaging emissions'.",
            },
            {
                "q": "[Part 4 · B2] Which material will be eliminated starting in January?",
                "opts": [
                    "Corrugated cardboard",
                    "Soy-based ink",
                    "Single-use foam inserts",
                    "Reusable plastic pallets",
                ],
                "ans": 2,
                "exp": "Nhà sản xuất sẽ chuyển đổi và 'eliminating single-use foam inserts'.",
            },
            {
                "q": "[Part 4 · B2] How is the company supporting suppliers with upfront costs?",
                "opts": [
                    "By raising retail prices by 10 percent",
                    "By offering zero-interest financing from a transition fund",
                    "By waiving quality inspections for two years",
                    "By supplying free raw steel",
                ],
                "ans": 1,
                "exp": "Công ty lập quỹ 2 triệu USD 'offering zero-interest financing to qualifying suppliers'.",
            },
        ],
    },
]


def seed_listening_units() -> Dict[str, int]:
    conn = psycopg2.connect(DATABASE_URL)
    conn.autocommit = False
    inserted_lessons = 0
    updated_lessons = 0
    inserted_questions = 0

    try:
        with conn.cursor() as cur:
            cur.execute("SELECT MaND FROM QUAN_TRI_NOI_DUNG ORDER BY MaND LIMIT 1")
            row = cur.fetchone()
            ma_qtv = row[0] if row else 1

            for unit in TOEIC_LISTENING_UNITS:
                ma_kh = COURSE_BY_LEVEL[unit["level"]]
                audio_url = f"/media/listening/{unit['slug']}.mp3"
                dialogue_text = "\n".join(
                    f"{seg['speaker']}: {seg['en']}" for seg in unit["segments"]
                )
                content_json = json.dumps(
                    {
                        "slug": unit["slug"],
                        "part": unit["part"],
                        "level": unit["level"],
                        "topic": unit["topic"],
                        "instruction": unit["instruction"],
                        "segments": unit["segments"],
                        "questions": unit["questions"],
                    },
                    ensure_ascii=False,
                )

                cur.execute(
                    "SELECT MaBH FROM BAI_HOC WHERE TieuDe = %s AND LoaiKyNang = 'Nghe' LIMIT 1",
                    (unit["title"],),
                )
                existing = cur.fetchone()
                if existing:
                    cur.execute(
                        """
                        UPDATE BAI_HOC
                        SET NoiDung = %s, AudioURL = %s, LoiThoai = %s, TrangThai = 'DaXuatBan'
                        WHERE MaBH = %s
                        """,
                        (content_json, audio_url, dialogue_text, existing[0]),
                    )
                    updated_lessons += 1
                else:
                    cur.execute(
                        "SELECT COALESCE(MAX(ThuTu), 0) + 1 FROM BAI_HOC WHERE MaKH = %s",
                        (ma_kh,),
                    )
                    next_order = cur.fetchone()[0]
                    cur.execute(
                        """
                        INSERT INTO BAI_HOC (MaKH, TieuDe, LoaiKyNang, NoiDung, AudioURL, LoiThoai, ThuTu, TrangThai)
                        VALUES (%s, %s, 'Nghe', %s, %s, %s, %s, 'DaXuatBan')
                        """,
                        (ma_kh, unit["title"], content_json, audio_url, dialogue_text, next_order),
                    )
                    inserted_lessons += 1

                # Seed questions into CAU_HOI + PHUONG_AN idempotently
                for q in unit["questions"]:
                    cur.execute(
                        "SELECT MaCH FROM CAU_HOI WHERE NoiDungCH = %s LIMIT 1",
                        (q["q"],),
                    )
                    existing_q = cur.fetchone()
                    if existing_q:
                        cur.execute(
                            "UPDATE CAU_HOI SET AudioURL = %s, GiaiThich = %s WHERE MaCH = %s",
                            (audio_url, q["exp"], existing_q[0]),
                        )
                    else:
                        cur.execute(
                            """
                            INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich, AudioURL)
                            VALUES ('en', %s, %s, %s, %s, %s)
                            RETURNING MaCH
                            """,
                            (ma_qtv, unit["level"], q["q"], q["exp"], audio_url),
                        )
                        ma_ch = cur.fetchone()[0]
                        for idx, opt_text in enumerate(q["opts"], start=1):
                            cur.execute(
                                """
                                INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu)
                                VALUES (%s, %s, %s, %s)
                                """,
                                (ma_ch, opt_text, (idx - 1) == q["ans"], idx),
                            )
                        inserted_questions += 1

        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()

    return {
        "total_units": len(TOEIC_LISTENING_UNITS),
        "inserted_lessons": inserted_lessons,
        "updated_lessons": updated_lessons,
        "inserted_questions": inserted_questions,
    }


if __name__ == "__main__":
    summary = seed_listening_units()
    print("TOEIC Listening Part 1-4 Seed Summary:", json.dumps(summary, ensure_ascii=False))
