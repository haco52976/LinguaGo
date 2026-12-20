"""
LinguaGo Data Pipeline — Step 2: ETL TOEIC & CEFR A1-B2 Datasets -> PostgreSQL SQL Seeds
Generates:
  - database/seeds/001_seed_core_linguago.sql
  - database/seeds/002_seed_toeic.sql
  - database/seeds/seed_report.json
"""
import csv
import json
import re
import sqlite3
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATASETS = ROOT / "datasets"
SEEDS = ROOT / "seeds"


def sql_str(val) -> str:
    if val is None:
        return "NULL"
    s = str(val).replace("'", "''").replace("\x00", "").strip()
    return f"'{s}'"


def clean_text(s: str, max_len: int) -> str:
    if not s:
        return ""
    s = re.sub(r"\s+", " ", str(s)).strip()
    return s[:max_len]


def extract_ipa(raw: str) -> str:
    if not raw:
        return ""
    m = re.search(r"/[^/]+/", raw)
    return m.group(0)[:120] if m else ""


def load_cefr_map():
    cefr_map = {}
    # 1. CEFR-J (A1-B2)
    cefrj_path = DATASETS / "cefrj_vocab.csv"
    if cefrj_path.exists():
        with open(cefrj_path, encoding="utf-8-sig") as f:
            for row in csv.DictReader(f):
                w = (row.get("headword") or "").strip().lower()
                lv = (row.get("CEFR") or "").strip().upper()
                if w and lv in ("A1", "A2", "B1", "B2") and w not in cefr_map:
                    cefr_map[w] = lv

    # 2. Oxford CEFR JSON (MIT)
    ox_path = DATASETS / "oxford_cefr_vi.json"
    if ox_path.exists():
        items = json.loads(ox_path.read_text(encoding="utf-8"))
        for it in items:
            w = (it.get("word") or "").strip().lower()
            lv = (it.get("level") or "").strip().upper()
            if w and lv in ("A1", "A2", "B1", "B2") and w not in cefr_map:
                cefr_map[w] = lv
    return cefr_map


def load_en_vi_dict():
    """Load word -> {ipa, meaning, example} from skypediacode SQLite (CC BY-SA 4.0)."""
    db_path = DATASETS / "dictionary_en_vi.db"
    if not db_path.exists():
        return {}
    conn = sqlite3.connect(db_path)
    cur = conn.cursor()

    # Load US/UK IPA
    ipa_map = {}
    for word_id, ipa, region in cur.execute(
        "SELECT word_id, ipa, region FROM pronunciations WHERE ipa IS NOT NULL AND ipa != ''"
    ):
        if word_id not in ipa_map or region == "US":
            ipa_map[word_id] = ipa

    # Load primary Vietnamese definition + English example
    dict_map = {}
    query = """
        SELECT w.id, LOWER(w.word), d.definition, wd.example
        FROM words w
        JOIN word_definitions wd ON wd.word_id = w.id
        JOIN definitions d ON d.id = wd.definition_id
        WHERE w.lang_code = 'en' AND d.definition_lang = 'vi'
          AND d.definition IS NOT NULL AND d.definition != ''
    """
    for wid, word, defn, ex in cur.execute(query):
        if word not in dict_map:
            dict_map[word] = {
                "ipa": ipa_map.get(wid, ""),
                "meaning": clean_text(defn, 240),
                "example": clean_text(ex or "", 400),
            }
        elif not dict_map[word]["example"] and ex:
            dict_map[word]["example"] = clean_text(ex, 400)

    conn.close()
    return dict_map


def build_core_seed():
    sql = """-- ============================================================================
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
"""
    (SEEDS / "001_seed_core_linguago.sql").write_text(sql, encoding="utf-8")


def build_toeic_vocab_and_questions():
    cefr_map = load_cefr_map()
    dict_map = load_en_vi_dict()
    print(f"Loaded CEFR map: {len(cefr_map)} words | EN-VI SQLite dict: {len(dict_map)} words")

    # Map 50 TOEIC-600 subtopics into clean thematic domains (Vietnamese title, ChuDe category)
    THEME_RULES = [
        (["contract", "market", "warrant", "plan", "conferen", "product", "promot", "sales", "advertis"], "Kinh doanh & Tiếp thị", "Kinh doanh"),
        (["computer", "office", "electron", "correspond", "job", "apply", "interview", "hir", "train", "salar", "board", "department", "property"], "Văn phòng & Nhân sự", "Văn phòng"),
        (["account", "bank", "invest", "tax", "financ", "invoice", "inventor", "order", "ship", "supply"], "Tài chính & Vận hành", "Tài chính"),
        (["travel", "airline", "train", "hotel", "car", "rent", "din", "eat", "lunch", "cook"], "Du lịch & Ẩm thực", "Du lịch"),
        (["shop", "event", "movie", "theater", "music", "museum", "media", "health", "doctor", "dentist", "pharmac", "hospital"], "Đời sống & Dịch vụ", "Đời sống"),
    ]

    def map_600_theme(raw_topic: str):
        low = (raw_topic or "").lower()
        for keys, title_vi, cat in THEME_RULES:
            if any(k in low for k in keys):
                return title_vi, cat
        return "Giao tiếp Công sở TOEIC", "Văn phòng"

    # Bucketed by level -> ordered list of (group_title, category, words_list)
    grouped = {lv: defaultdict(list) for lv in ("A1", "A2", "B1", "B2")}
    seen_global = set()

    def add_word(level, group_title, category, word, ipa, meaning, example):
        w = clean_text(word, 115)
        if not w or not re.match(r"^[A-Za-z][A-Za-z\s\-']{1,60}$", w):
            return
        w_key = w.lower()
        if w_key in seen_global:
            return
        d_info = dict_map.get(w_key, {})
        final_ipa = clean_text(ipa or d_info.get("ipa", ""), 115)
        final_meaning = clean_text(meaning or d_info.get("meaning", ""), 245)
        final_ex = clean_text(example or d_info.get("example", ""), 480)
        if not final_meaning:
            return
        seen_global.add(w_key)
        grouped[level][(group_title, category)].append(
            {
                "word": w,
                "ipa": final_ipa or None,
                "meaning": final_meaning,
                "example": final_ex or None,
            }
        )

    # SOURCE 1: 600 Essential TOEIC Words -> grouped into clean business themes
    t600_path = DATASETS / "toeic_600_words.csv"
    if t600_path.exists():
        with open(t600_path, encoding="utf-8-sig") as f:
            for row in csv.DictReader(f):
                w = (row.get("english") or "").strip()
                raw_topic = clean_text(row.get("topic") or "TOEIC Core", 75)
                title_vi, cat = map_600_theme(raw_topic)
                lv = cefr_map.get(w.lower(), "B1")
                ex_en = (row.get("example") or "").strip()
                ex_vi = (row.get("example_vietnamese") or "").strip()
                ex = f"{ex_en} — {ex_vi}" if ex_en and ex_vi else ex_en
                add_word(lv, title_vi, cat, w, row.get("pronounce") or "", row.get("vietnamese") or "", ex)

    # SOURCE 2: 1,500 TOEIC Words by Part 1-7
    part_groups = {
        1: ("Luyện nghe Part 1 · Mô tả tranh", "Nghe Part 1-2"),
        2: ("Luyện nghe Part 2 · Hỏi & Đáp", "Nghe Part 1-2"),
        3: ("Hội thoại & Bài nói (Part 3–4)", "Nghe Part 3-4"),
        4: ("Hội thoại & Bài nói (Part 3–4)", "Nghe Part 3-4"),
        5: ("Ngữ pháp & Hoàn thành câu (Part 5–6)", "Đọc Part 5-6"),
        6: ("Ngữ pháp & Hoàn thành câu (Part 5–6)", "Đọc Part 5-6"),
        7: ("Đọc hiểu Email & Thông báo (Part 7)", "Đọc Part 7"),
    }
    t1500_path = DATASETS / "toeic_1500_raw.json"
    if t1500_path.exists():
        items = json.loads(t1500_path.read_text(encoding="utf-8"))
        for it in items:
            w = (it.get("word") or "").strip()
            part = int(it.get("part") or 5)
            title_vi, cat = part_groups.get(part, ("Từ vựng Luyện thi TOEIC", "TOEIC"))
            lv = cefr_map.get(w.lower(), "A2" if part <= 2 else ("B1" if part <= 5 else "B2"))
            ipa = extract_ipa(it.get("pos") or "")
            ex = (it.get("ex") or "").replace("\n", " — ")
            add_word(lv, title_vi, cat, w, ipa, it.get("vi") or "", ex)

    # SOURCE 3: Oxford CEFR A1-B2 Core Words
    ox_path = DATASETS / "oxford_cefr_vi.json"
    if ox_path.exists():
        items = json.loads(ox_path.read_text(encoding="utf-8"))
        for it in items:
            lv = (it.get("level") or "").strip().upper()
            if lv not in ("A1", "A2", "B1", "B2"):
                continue
            w = (it.get("word") or "").strip()
            vi_trans = ""
            for tr in it.get("translations") or []:
                if tr.get("language") == "vi":
                    vi_trans = tr.get("translation") or ""
                    break
            d_info = dict_map.get(w.lower(), {})
            meaning = d_info.get("meaning") or vi_trans
            if not meaning:
                continue
            add_word(lv, "Từ vựng Cốt lõi CEFR", "Từ vựng Cốt lõi", w, d_info.get("ipa", ""), meaning, d_info.get("example", ""))

    # =========================================================================
    # AUTO-BALANCE PASS: Guarantee EVERY deck has ~32-55 words (never 3-5 words!)
    # =========================================================================
    TARGET_SIZE = 45
    MIN_SIZE = 30
    MAX_SIZE = 55

    def split_balanced(title: str, cat: str, words_list: list):
        n = len(words_list)
        if n <= MAX_SIZE:
            return [(title, cat, words_list)]
        num_parts = max(2, round(n / TARGET_SIZE))
        while (n / num_parts) > MAX_SIZE:
            num_parts += 1
        while num_parts > 1 and (n / num_parts) < MIN_SIZE:
            num_parts -= 1
        base, rem = divmod(n, num_parts)
        chunks = []
        pos = 0
        for i in range(num_parts):
            sz = base + (1 if i < rem else 0)
            chunks.append((f"{title} · Bài {i + 1:02d}", cat, words_list[pos : pos + sz]))
            pos += sz
        return chunks

    final_decks = []  # list of (lv, title, topic_cat, words)
    for lv in ("A1", "A2", "B1", "B2"):
        # Separate small buckets (< MIN_SIZE) to merge into a cohesive Business/General deck
        regular = []
        small_pool = []
        for (title, cat), wlist in grouped[lv].items():
            if len(wlist) < MIN_SIZE:
                small_pool.extend(wlist)
            else:
                regular.append((title, cat, wlist))

        if small_pool:
            if len(small_pool) < MIN_SIZE and regular:
                # Attach small remainder evenly to the first core bucket so NO tiny deck exists
                regular[0] = (regular[0][0], regular[0][1], regular[0][2] + small_pool)
            else:
                regular.insert(0, ("Từ vựng Công sở & Giao tiếp", "Công sở", small_pool))

        # Split any large bucket > MAX_SIZE into balanced ~40-50 word lessons
        # Keep thematic TOEIC decks first, then Core CEFR decks
        regular.sort(key=lambda x: (1 if "Cốt lõi" in x[0] else 0, x[0]))
        for title, cat, wlist in regular:
            for sub_title, sub_cat, sub_words in split_balanced(title, cat, wlist):
                final_decks.append((lv, sub_title, sub_cat, sub_words))

    # Build SQL (idempotent reset of BO_TU_VUNG/TU_VUNG? Keep safe: we'll provide a clean reload)
    lines = [
        "-- ============================================================================",
        "-- LinguaGo Seed 002: Bộ Từ vựng TOEIC & CEFR A1-B2 cân đối (30-55 từ/chủ đề)",
        "-- Sinh tự động bởi database/scripts/build_toeic_seed.py",
        "-- ============================================================================",
        "BEGIN;",
        "",
    ]

    stats_by_level = defaultdict(lambda: {"decks": 0, "words": 0, "min_deck": 9999, "max_deck": 0, "with_ipa": 0, "with_example": 0})
    total_words = 0

    for lv, title, topic, words in final_decks:
        stats_by_level[lv]["decks"] += 1
        stats_by_level[lv]["min_deck"] = min(stats_by_level[lv]["min_deck"], len(words))
        stats_by_level[lv]["max_deck"] = max(stats_by_level[lv]["max_deck"], len(words))
        lines.append(
            f"INSERT INTO BO_TU_VUNG (MaNN, MaQTV, TenBo, CapDo, ChuDe, TrangThai)\n"
            f"SELECT 'en', q.MaND, {sql_str(title)}, {sql_str(lv)}, {sql_str(topic)}, 'DaXuatBan'\n"
            f"FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn'\n"
            f"ON CONFLICT (MaNN, CapDo, TenBo) DO NOTHING;"
        )
        vals = []
        seen_in_deck = set()
        for w in words:
            wk = w["word"].lower()
            if wk in seen_in_deck:
                continue
            seen_in_deck.add(wk)
            total_words += 1
            stats_by_level[lv]["words"] += 1
            if w["ipa"]:
                stats_by_level[lv]["with_ipa"] += 1
            if w["example"]:
                stats_by_level[lv]["with_example"] += 1
            vals.append(
                f"({sql_str(w['word'])}, {sql_str(w['ipa'])}, {sql_str(w['meaning'])}, {sql_str(w['example'])})"
            )
        if vals:
            lines.append(
                f"WITH bo AS (SELECT MaBo FROM BO_TU_VUNG WHERE MaNN = 'en' AND CapDo = {sql_str(lv)} AND TenBo = {sql_str(title)} LIMIT 1)\n"
                f"INSERT INTO TU_VUNG (MaBo, TuGoc, PhienAmIPA, Nghia, ViDu)\n"
                f"SELECT bo.MaBo, v.TuGoc, v.PhienAmIPA, v.Nghia, v.ViDu\n"
                f"FROM bo CROSS JOIN (VALUES\n  " + ",\n  ".join(vals) + "\n) AS v(TuGoc, PhienAmIPA, Nghia, ViDu)\n"
                f"ON CONFLICT (MaBo, TuGoc) DO NOTHING;"
            )
        lines.append("")

    # Curated TOEIC Part 5 Questions (A1-B2) with Vietnamese explanations
    toeic_questions = [
        ("A1", "Ms. Tanaka _____ to the main office every Monday morning.", ["go", "goes", "going", "gone"], 1, "Chủ ngữ ngôi thứ 3 số ít (Ms. Tanaka) + 'every Monday' dùng thì Hiện tại đơn -> goes."),
        ("A1", "Please submit your travel receipt _____ Friday afternoon.", ["by", "at", "on", "of"], 0, "Giới từ 'by + mốc thời gian' mang nghĩa 'trước hoặc chậm nhất vào lúc'."),
        ("A2", "The marketing team _____ the new product brochure since last week.", ["prepares", "prepared", "has prepared", "preparing"], 2, "Có dấu hiệu 'since last week' nên dùng thì Hiện tại hoàn thành (has prepared)."),
        ("A2", "All employees must wear their identification badges _____ entering the building.", ["while", "during", "between", "despite"], 0, "Sau 'while' có thể rút gọn chủ ngữ bằng V-ing (while entering)."),
        ("A2", "Our customer service representative responded _____ to the client's inquiry.", ["prompt", "promptly", "promptness", "prompted"], 1, "Cần trạng từ (promptly) để bổ nghĩa cho động từ 'responded'."),
        ("B1", "If the shipment _____ before noon, we can inspect the goods today.", ["arrives", "arrived", "will arrive", "arriving"], 0, "Câu điều kiện loại 1: mệnh đề If chia Hiện tại đơn (arrives)."),
        ("B1", "The quarterly financial report _____ by the senior auditor yesterday.", ["reviews", "reviewed", "was reviewed", "has reviewed"], 2, "Câu bị động quá khứ đơn (có 'by the senior auditor' và 'yesterday') -> was reviewed."),
        ("B1", "Mr. Park requested an _____ of the contract deadline due to supply delays.", ["extend", "extended", "extensive", "extension"], 3, "Sau mạo từ 'an' cần một danh từ -> extension (sự gia hạn)."),
        ("B2", "_____ the tight budget, the engineering division delivered the upgrade on schedule.", ["Although", "Despite", "However", "Unless"], 1, "Trước cụm danh từ ('the tight budget') dùng giới từ 'Despite'."),
        ("B2", "The board recommended that every regional branch _____ its quarterly audit procedures.", ["revises", "revised", "revise", "revising"], 2, "Cấu trúc giả định 'recommend that + S + V(nguyên mẫu không to)' -> revise."),
    ]

    lines.append("-- Ngân hàng câu hỏi TOEIC Part 5 (BR-02: đúng 1 đáp án đúng/câu)")
    for idx, (lv, q_text, opts, ans_idx, exp) in enumerate(toeic_questions, start=1):
        lines.append(f"""DO $$
DECLARE
  v_qtv INTEGER;
  v_ch  INTEGER;
  v_bkt INTEGER;
BEGIN
  SELECT q.MaND INTO v_qtv FROM QUAN_TRI_NOI_DUNG q JOIN NGUOI_DUNG u ON u.MaND = q.MaND WHERE u.Email = 'admin@linguago.vn' LIMIT 1;
  SELECT MaCH INTO v_ch FROM CAU_HOI WHERE NoiDungCH = {sql_str(q_text)} LIMIT 1;
  IF v_ch IS NULL THEN
    INSERT INTO CAU_HOI (MaNN, MaQTV, CapDo, NoiDungCH, GiaiThich)
    VALUES ('en', v_qtv, {sql_str(lv)}, {sql_str(q_text)}, {sql_str(exp)})
    RETURNING MaCH INTO v_ch;
    INSERT INTO PHUONG_AN (MaCH, NoiDungPA, LaDapAnDung, ThuTu) VALUES
      (v_ch, {sql_str(opts[0])}, {'TRUE' if ans_idx == 0 else 'FALSE'}, 1),
      (v_ch, {sql_str(opts[1])}, {'TRUE' if ans_idx == 1 else 'FALSE'}, 2),
      (v_ch, {sql_str(opts[2])}, {'TRUE' if ans_idx == 2 else 'FALSE'}, 3),
      (v_ch, {sql_str(opts[3])}, {'TRUE' if ans_idx == 3 else 'FALSE'}, 4);
  END IF;
  SELECT MaBKT INTO v_bkt FROM BAI_KIEM_TRA WHERE LoaiKiemTra = 'DayDu' ORDER BY MaBKT LIMIT 1;
  IF v_bkt IS NOT NULL THEN
    INSERT INTO BAI_KIEM_TRA_CAU_HOI (MaBKT, MaCH, ThuTu) VALUES (v_bkt, v_ch, {idx}) ON CONFLICT DO NOTHING;
  END IF;
END $$;""")

    lines.append("\nCOMMIT;\n")
    SEEDS.mkdir(parents=True, exist_ok=True)
    (SEEDS / "002_seed_toeic.sql").write_text("\n".join(lines), encoding="utf-8")

    report = {
        "total_decks": sum(v["decks"] for v in stats_by_level.values()),
        "total_words": total_words,
        "toeic_questions": len(toeic_questions),
        "by_level": dict(stats_by_level),
    }
    (SEEDS / "seed_report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print("ETL Complete:", json.dumps(report, indent=2, ensure_ascii=False))


def main():
    SEEDS.mkdir(parents=True, exist_ok=True)
    build_core_seed()
    build_toeic_vocab_and_questions()


if __name__ == "__main__":
    main()
