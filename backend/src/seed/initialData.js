// LinguaGo v6 — Schema v3 (Curated A1–B2 Expansion, 8 Listening Units, 8 Grammar Lessons, 8 Vocab SVG Decks, 8 Readings, Zero Hardcoded Skill Scores)

export const SCHEMA_VERSION = 3;

export const AVATARS = [
  { id: 'av1', name: 'Minh Anh', bg: '#E8F2FF', fg: '#1D7AFC', emoji: '🧑‍🎓' },
  { id: 'av2', name: 'Cú Học Thuật', bg: '#E6F7F8', fg: '#0E9AA7', emoji: '🦉' },
  { id: 'av3', name: 'Mèo Phản Xạ', bg: '#FEF3C7', fg: '#D97706', emoji: '🐱' },
  { id: 'av4', name: 'Cáo Ngôn Ngữ', bg: '#FEE2E2', fg: '#DC2626', emoji: '🦊' },
  { id: 'av5', name: 'Phi Hành Gia', bg: '#F3E8FF', fg: '#7C3AED', emoji: '👩‍🚀' },
  { id: 'av6', name: 'Gấu Trúc A2', bg: '#DCFCE7', fg: '#059669', emoji: '🐼' },
];

export const INTEREST_TOPICS = ['Công việc văn phòng', 'Công nghệ & IT', 'Du lịch', 'Phỏng vấn nghề nghiệp', 'Đời sống hằng ngày', 'Thuyết trình'];

export const LANGUAGE_SPACES = [
  { code: 'en', flag: '🇬🇧', name: 'Tiếng Anh (English)', levels: 'CEFR A1 – B2', active: true, desc: 'Đầy đủ 4 kỹ năng, Flashcard 3D SM-2, Sổ tay Ngữ pháp 4 ô Bento & Mindmap, Đọc hiểu Read-Along, Bài nghe theo Unit và Trung tâm Kiểm tra.' },
  { code: 'ja', flag: '🇯🇵', name: 'Tiếng Nhật (Japanese)', levels: 'JLPT N5 – N2', active: false, desc: 'Không gian học tách biệt hoàn toàn lộ trình, từ vựng và tiến độ (Sắp ra mắt).' },
  { code: 'ko', flag: '🇰🇷', name: 'Tiếng Hàn (Korean)', levels: 'TOPIK I – II', active: false, desc: 'Không gian học tách biệt hoàn toàn lộ trình, từ vựng và tiến độ (Sắp ra mắt).' },
  { code: 'zh', flag: '🇨🇳', name: 'Tiếng Trung (Chinese)', levels: 'HSK 1 – 4', active: false, desc: 'Không gian học tách biệt hoàn toàn lộ trình, từ vựng và tiến độ (Sắp ra mắt).' },
];

export const INITIAL_SPACES = {
  en: {
    courses: [
      { id: 'c-a1', name: 'A1 · Khởi đầu nền tảng', level: 'A1', topic: 'Đời sống', hours: 10, desc: 'Từ vựng đời sống cơ bản, câu đơn, động từ to be và thì hiện tại đơn cho người mới bắt đầu.', status: 'Đã xuất bản' },
      { id: 'c-a2', name: 'A2 · Giao tiếp công việc', level: 'A2', topic: 'Công việc', hours: 14, desc: 'Giao tiếp quen thuộc nơi công sở, viết email, báo cáo tiến độ và thì hiện tại hoàn thành.', status: 'Đã xuất bản' },
      { id: 'c-b1', name: 'B1 · Thảo luận & Trình bày', level: 'B1', topic: 'Nghề nghiệp', hours: 18, desc: 'Trình bày đề xuất dự án, đàm phán lịch trình, câu điều kiện và mệnh đề quan hệ.', status: 'Đã xuất bản' },
      { id: 'c-b2', name: 'B2 · Phản biện & Chuyên ngành', level: 'B2', topic: 'Chuyên sâu', hours: 22, desc: 'Đọc báo cáo kỹ thuật, câu bị động trang trọng, câu giả định và viết tài liệu phân tích.', status: 'Đã xuất bản' },
    ],

    units: [
      {
        id: 'u1', courseId: 'c-a1', code: 'Unit 1', level: 'A1', order: 1,
        title: 'Chào hỏi & Giới thiệu bản thân',
        objective: 'Giới thiệu tên, vai trò, nghề nghiệp và thói quen hằng ngày một cách tự nhiên.',
        status: 'Đã xuất bản',
        checkpoint: { id: 'cp-u1', title: 'Kiểm tra tổng hợp Unit 1 (A1)', questionIds: ['q-a1-1', 'q-a1-2', 'q-a1-3', 'q-a1-4'], passScore: 6.5 },
        lessons: [
          {
            id: 'l-1-1', order: 1, title: 'Bài 1.1 · Chào hỏi & Tự giới thiệu', shortTitle: 'Chào hỏi',
            objective: 'Nắm từ vựng chào hỏi lịch sự và mẫu câu Hiện tại đơn giới thiệu bản thân.',
            primarySkill: 'vocab', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-a1-1', grammarLessonId: 'gl-a1-1', grammarIds: ['g5', 'g8'], readingId: 'rd-a1', writingPromptId: 'wr-a1', listeningUnitId: 'lu-a1-1', dictationIds: ['d-a1-1'], speakingIds: ['sp-a1-1'], roleplayId: 'rp2', quizIds: ['q-a1-1', 'q-a1-2'] }
          },
          {
            id: 'l-1-2', order: 2, title: 'Bài 1.2 · Gọi món tại quán cà phê', shortTitle: 'Quán cà phê',
            objective: 'Nghe hiểu và đóng vai gọi đồ uống, hỏi giá bằng mẫu câu lịch sự.',
            primarySkill: 'listen-speak', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-a1-2', grammarLessonId: 'gl-a1-2', grammarIds: ['g9'], readingId: 'rd-a1-2', writingPromptId: 'wr-a1', listeningUnitId: 'lu-a1-2', dictationIds: ['d-a1-1', 'd-a1-2'], speakingIds: ['sp-a1-1'], roleplayId: 'rp2', quizIds: ['q-a1-2', 'q-a1-3'] }
          }
        ]
      },
      {
        id: 'u2', courseId: 'c-a1', code: 'Unit 2', level: 'A1', order: 2,
        title: 'Lịch sinh hoạt & Mua sắm cơ bản',
        objective: 'Hỏi giờ, nói lịch trình trong ngày và giao tiếp mua sắm thông dụng.',
        status: 'Đã xuất bản',
        checkpoint: { id: 'cp-u2', title: 'Kiểm tra tổng hợp Unit 2 (A1)', questionIds: ['q-a1-1', 'q-a1-2', 'q-a1-3', 'q-a1-4'], passScore: 6.5 },
        lessons: [
          {
            id: 'l-2-1', order: 1, title: 'Bài 2.1 · Thời gian & Thói quen mỗi ngày', shortTitle: 'Thói quen',
            objective: 'Mô tả lịch sinh hoạt và thời gian biểu bằng Hiện tại đơn.',
            primarySkill: 'grammar', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-a1-2', grammarLessonId: 'gl-a1-1', grammarIds: ['g5'], readingId: 'rd-a1', writingPromptId: 'wr-a1', listeningUnitId: 'lu-a1-1', dictationIds: ['d-a1-2'], speakingIds: ['sp-a1-1'], roleplayId: 'rp2', quizIds: ['q-a1-1', 'q-a1-3'] }
          },
          {
            id: 'l-2-2', order: 2, title: 'Bài 2.2 · Đọc thông báo & Hỏi giá', shortTitle: 'Đọc thông báo',
            objective: 'Đọc hiểu đoạn thông báo ngắn và luyện tra từ trực tiếp.',
            primarySkill: 'reading', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-a1-2', grammarLessonId: 'gl-a1-2', grammarIds: ['g9'], readingId: 'rd-a1-2', writingPromptId: 'wr-a1', listeningUnitId: 'lu-a1-2', dictationIds: ['d-a1-1', 'd-a1-2'], speakingIds: ['sp-a1-1'], roleplayId: 'rp2', quizIds: ['q-a1-2', 'q-a1-4'] }
          }
        ]
      },
      {
        id: 'u3', courseId: 'c-a2', code: 'Unit 3', level: 'A2', order: 3,
        title: 'Lịch trình & Phối hợp đồng nghiệp',
        objective: 'Sắp xếp cuộc họp, trao đổi lịch làm việc và báo cáo đầu giờ.',
        status: 'Đã xuất bản',
        checkpoint: { id: 'cp-u3', title: 'Kiểm tra tổng hợp Unit 3 (A2)', questionIds: ['q1', 'q3', 'q5', 'q-rd-1'], passScore: 6.5 },
        lessons: [
          {
            id: 'l-3-1', order: 1, title: 'Bài 3.1 · Từ vựng lịch trình & đồng nghiệp', shortTitle: 'Lịch trình',
            objective: 'Nắm vững từ vựng họp nhóm và sắp xếp thời gian tại văn phòng.',
            primarySkill: 'vocab', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-a2-4', grammarLessonId: 'gl-a2-3', grammarIds: ['g10'], readingId: 'rd-2', writingPromptId: 'wr-1', listeningUnitId: 'lu-a2-1', dictationIds: ['d2', 'd3'], speakingIds: ['sp2'], roleplayId: 'rp1', quizIds: ['q1', 'q3'] }
          },
          {
            id: 'l-3-2', order: 2, title: 'Bài 3.2 · Email cảm ơn đồng nghiệp', shortTitle: 'Email cảm ơn',
            objective: 'Đọc hiểu email công sở và phản hồi lịch sự với đồng nghiệp.',
            primarySkill: 'reading', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-a2-4', grammarLessonId: 'gl-a2-3', grammarIds: ['g10'], readingId: 'rd-2', writingPromptId: 'wr-1', listeningUnitId: 'lu-a2-1', dictationIds: ['d2', 'd3'], speakingIds: ['sp2'], roleplayId: 'rp1', quizIds: ['q3', 'q5'] }
          }
        ]
      },
      {
        id: 'u4', courseId: 'c-a2', code: 'Unit 4', level: 'A2', order: 4,
        title: 'Giao tiếp tại nơi làm việc',
        objective: 'Dùng Hiện tại hoàn thành để báo cáo tiến độ, viết email và họp nhóm.',
        status: 'Đã xuất bản',
        checkpoint: { id: 'cp-u4', title: 'Kiểm tra tổng hợp Unit 4 (A2)', questionIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'], passScore: 6.5 },
        lessons: [
          {
            id: 'l-4-1', order: 1, title: 'Bài 4.1 · Từ vựng công sở cốt lõi', shortTitle: 'Từ công sở',
            objective: 'Ghi nhớ sâu 6 từ vựng báo cáo và giao tiếp khách hàng bằng SM-2.',
            primarySkill: 'vocab', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-a2-5', grammarLessonId: 'gl-a2-4', grammarIds: ['g1', 'g2'], readingId: 'rd-1', writingPromptId: 'wr-1', listeningUnitId: 'lu-a2-2', dictationIds: ['d1', 'd2', 'd3'], speakingIds: ['sp1', 'sp2'], roleplayId: 'rp1', quizIds: ['q3', 'q5'] }
          },
          {
            id: 'l-4-2', order: 2, title: 'Bài 4.2 · Thì hiện tại hoàn thành trong công việc', shortTitle: 'Hiện tại HT',
            objective: 'Vận dụng have/has + V3/ed xuyên suốt Đọc, Nghe theo Unit và Nói.',
            primarySkill: 'grammar', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-a2-5', grammarLessonId: 'gl-a2-4', grammarIds: ['g1', 'g2', 'g3', 'g4'], readingId: 'rd-1', writingPromptId: 'wr-1', listeningUnitId: 'lu-a2-2', dictationIds: ['d1', 'd2', 'd3', 'd4', 'd5'], speakingIds: ['sp1', 'sp2', 'sp3'], roleplayId: 'rp1', quizIds: ['q1', 'q2', 'q4', 'q6'] }
          },
          {
            id: 'l-4-3', order: 3, title: 'Bài 4.3 · Viết email xin nghỉ phép & bàn giao', shortTitle: 'Viết Email',
            objective: 'Viết email công việc tối thiểu 50 từ, tự rà lỗi ngữ pháp và chính tả.',
            primarySkill: 'writing', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-a2-5', grammarLessonId: 'gl-a2-4', grammarIds: ['g1', 'g2'], readingId: 'rd-1', writingPromptId: 'wr-1', listeningUnitId: 'lu-a2-2', dictationIds: ['d1', 'd4'], speakingIds: ['sp1', 'sp3'], roleplayId: 'rp1', quizIds: ['q1', 'q4'] }
          }
        ]
      },
      {
        id: 'u5', courseId: 'c-b1', code: 'Unit 5', level: 'B1', order: 5,
        title: 'Trình bày đề xuất & Đàm phán',
        objective: 'Nêu giả định điều kiện loại 1, bảo vệ giải pháp và thương lượng lịch trình.',
        status: 'Đã xuất bản',
        checkpoint: { id: 'cp-u5', title: 'Kiểm tra tổng hợp Unit 5 (B1)', questionIds: ['q-b1-1', 'q-b1-2', 'q-b1-3', 'q2'], passScore: 6.5 },
        lessons: [
          {
            id: 'l-5-1', order: 1, title: 'Bài 5.1 · Từ vựng đề xuất & Câu điều kiện loại 1', shortTitle: 'Đề xuất B1',
            objective: 'Sử dụng từ vựng đàm phán và mệnh đề If để cam kết tiến độ.',
            primarySkill: 'grammar', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-b1-1', grammarLessonId: 'gl-b1-5', grammarIds: ['g6'], readingId: 'rd-b1', writingPromptId: 'wr-2', listeningUnitId: 'lu-b1-1', dictationIds: ['d-b1-1'], speakingIds: ['sp-b1-1'], roleplayId: 'rp1', quizIds: ['q-b1-1', 'q-b1-2'] }
          },
          {
            id: 'l-5-2', order: 2, title: 'Bài 5.2 · Báo cáo tiến độ & Mệnh đề quan hệ', shortTitle: 'Báo cáo tuần',
            objective: 'Đọc kế hoạch phát hành sản phẩm và mở rộng câu bằng who/which/that.',
            primarySkill: 'writing', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-b1-2', grammarLessonId: 'gl-b1-6', grammarIds: ['g11'], readingId: 'rd-b1-2', writingPromptId: 'wr-2', listeningUnitId: 'lu-b1-2', dictationIds: ['d-b1-1'], speakingIds: ['sp-b1-1'], roleplayId: 'rp1', quizIds: ['q-b1-1', 'q-b1-3'] }
          }
        ]
      },
      {
        id: 'u6', courseId: 'c-b2', code: 'Unit 6', level: 'B2', order: 6,
        title: 'Phản biện & Tài liệu chuyên ngành',
        objective: 'Đọc báo cáo phân tích, sử dụng câu bị động trang trọng và lập luận chặt chẽ.',
        status: 'Đã xuất bản',
        checkpoint: { id: 'cp-u6', title: 'Kiểm tra tổng hợp Unit 6 (B2)', questionIds: ['q-b2-1', 'q-b2-2', 'q-b2-3', 'q-b1-1'], passScore: 6.5 },
        lessons: [
          {
            id: 'l-6-1', order: 1, title: 'Bài 6.1 · Từ vựng phân tích & Bị động trang trọng', shortTitle: 'Bị động B2',
            objective: 'Đọc hiểu báo cáo kỹ thuật và trình bày kết luận khách quan.',
            primarySkill: 'reading', status: 'Đã xuất bản',
            refs: { vocabDeckId: 'deck-b2-1', grammarLessonId: 'gl-b2-6', grammarIds: ['g7'], readingId: 'rd-b2', writingPromptId: 'wr-b2', listeningUnitId: 'lu-b2-1', dictationIds: ['d-b2-1'], speakingIds: ['sp-b2-1'], roleplayId: 'rp1', quizIds: ['q-b2-1', 'q-b2-2'] }
          },
          {
            id: 'l-6-2', order: 2, title: 'Bài 6.2 · Viết báo cáo đề xuất nâng cấp (Nháp)', shortTitle: 'Báo cáo B2',
            objective: 'Đang biên tập cho kỳ học tới.',
            primarySkill: 'writing', status: 'Bản nháp',
            refs: { vocabDeckId: 'deck-b2-2', grammarLessonId: 'gl-b2-7', grammarIds: ['g12'], readingId: 'rd-b2-2', writingPromptId: 'wr-b2', listeningUnitId: 'lu-b2-2', dictationIds: ['d-b2-1'], speakingIds: ['sp-b2-1'], roleplayId: 'rp1', quizIds: ['q-b2-1'] }
          }
        ]
      }
    ],

    // 8 Curated Topic Decks (2 per CEFR level) + dedicated deck-saved
    vocabDecks: [
      { id: 'deck-a1-1', level: 'A1', lessonNo: 1, art: 'greeting', unitCode: 'Unit 1', title: 'Chào hỏi & Giới thiệu', topic: 'Giao tiếp cơ bản' },
      { id: 'deck-a1-2', level: 'A1', lessonNo: 2, art: 'cafe', unitCode: 'Unit 2', title: 'Quán cà phê & Thói quen', topic: 'Đời sống hằng ngày' },
      { id: 'deck-a2-4', level: 'A2', lessonNo: 3, art: 'schedule', unitCode: 'Unit 3', title: 'Lịch trình & Cuộc họp', topic: 'Công việc' },
      { id: 'deck-a2-5', level: 'A2', lessonNo: 4, art: 'office', unitCode: 'Unit 4', title: 'Giao tiếp công việc & Báo cáo', topic: 'Công việc' },
      { id: 'deck-b1-1', level: 'B1', lessonNo: 5, art: 'negotiate', unitCode: 'Unit 5', title: 'Đề xuất & Đàm phán', topic: 'Nghề nghiệp' },
      { id: 'deck-b1-2', level: 'B1', lessonNo: 6, art: 'travel', unitCode: 'Unit 5', title: 'Công tác & Dự án quốc tế', topic: 'Kinh doanh' },
      { id: 'deck-b2-1', level: 'B2', lessonNo: 7, art: 'analytics', unitCode: 'Unit 6', title: 'Phân tích & Báo cáo chuyên sâu', topic: 'Chuyên ngành' },
      { id: 'deck-b2-2', level: 'B2', lessonNo: 8, art: 'tech', unitCode: 'Unit 6', title: 'Kiến trúc & Hiệu năng hệ thống', topic: 'Công nghệ' },
      { id: 'deck-saved', level: 'ALL', lessonNo: 0, art: 'saved', unitCode: 'Cá nhân', title: 'Sổ tay từ lưu từ Đọc hiểu', topic: 'Cá nhân' },
    ],

    vocab: [
      { id: 'v1', deckId: 'deck-a2-5', level: 'A2', word: 'confident', ipa: '/ˈkɒnfɪdənt/', pos: 'adjective', meaning: 'tự tin', collocation: 'feel confident, confident about', exampleEn: 'A: Are you ready for the pitch? B: Yes, I feel confident.', exampleVi: 'A: Bạn sẵn sàng cho buổi thuyết trình chưa? B: Rồi, mình thấy rất tự tin.', ef: 2.5, n: 2, iv: 3, nextReviewAt: null, due: true, mastered: false, saved: true, status: 'Đã xuất bản' },
      { id: 'v2', deckId: 'deck-a2-5', level: 'A2', word: 'deadline', ipa: '/ˈdedlaɪn/', pos: 'noun', meaning: 'hạn chót', collocation: 'meet the deadline, tight deadline', exampleEn: 'We must meet the deadline before Friday afternoon.', exampleVi: 'Chúng ta phải kịp hạn chót trước chiều thứ Sáu.', ef: 2.5, n: 1, iv: 1, nextReviewAt: null, due: true, mastered: false, saved: true, status: 'Đã xuất bản' },
      { id: 'v3', deckId: 'deck-a2-5', level: 'A2', word: 'proposal', ipa: '/prəˈpəʊzl/', pos: 'noun', meaning: 'bản đề xuất', collocation: 'submit a proposal, project proposal', exampleEn: 'Minh has already submitted the project proposal.', exampleVi: 'Minh đã nộp bản đề xuất dự án rồi.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v4', deckId: 'deck-a2-5', level: 'A2', word: 'feedback', ipa: '/ˈfiːdbæk/', pos: 'noun', meaning: 'phản hồi, góp ý', collocation: 'final feedback, give feedback', exampleEn: 'They have not received the final feedback yet.', exampleVi: 'Họ vẫn chưa nhận được phản hồi cuối cùng.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: true, status: 'Đã xuất bản' },
      { id: 'v5', deckId: 'deck-a2-5', level: 'A2', word: 'achievement', ipa: '/əˈtʃiːvmənt/', pos: 'noun', meaning: 'thành tựu, kết quả', collocation: 'great achievement', exampleEn: 'Finishing the release on time is a great achievement.', exampleVi: 'Hoàn thành bản phát hành đúng hạn là một thành tựu lớn.', ef: 2.6, n: 3, iv: 6, nextReviewAt: null, due: false, mastered: true, saved: true, status: 'Đã xuất bản' },
      { id: 'v6', deckId: 'deck-a2-5', level: 'A2', word: 'invoice', ipa: '/ˈɪnvɔɪs/', pos: 'noun', meaning: 'hóa đơn', collocation: 'send an invoice', exampleEn: 'She has sent the monthly invoice to her client.', exampleVi: 'Cô ấy đã gửi hóa đơn tháng cho khách hàng.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v7', deckId: 'deck-a2-4', level: 'A2', word: 'colleague', ipa: '/ˈkɒliːɡ/', pos: 'noun', meaning: 'đồng nghiệp', collocation: 'work with colleagues', exampleEn: 'I joined a quick meeting with my colleague at 9:30.', exampleVi: 'Tôi tham gia cuộc họp nhanh với đồng nghiệp lúc 9:30.', ef: 2.5, n: 1, iv: 1, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v8', deckId: 'deck-a2-4', level: 'A2', word: 'schedule', ipa: '/ˈʃedjuːl/', pos: 'noun', meaning: 'lịch trình, kế hoạch', collocation: 'update the schedule, on schedule', exampleEn: 'Let us update the project schedule this morning.', exampleVi: 'Hãy cập nhật lịch trình dự án sáng nay nhé.', ef: 2.6, n: 2, iv: 3, nextReviewAt: null, due: false, mastered: true, saved: false, status: 'Đã xuất bản' },
      { id: 'v9', deckId: 'deck-a1-1', level: 'A1', word: 'introduce', ipa: '/ˌɪntrəˈdjuːs/', pos: 'verb', meaning: 'giới thiệu', collocation: 'introduce myself', exampleEn: 'Let me introduce myself to the team.', exampleVi: 'Để tôi tự giới thiệu bản thân với cả nhóm.', ef: 2.6, n: 3, iv: 6, nextReviewAt: null, due: false, mastered: true, saved: false, status: 'Đã xuất bản' },
      { id: 'v10', deckId: 'deck-a1-1', level: 'A1', word: 'polite', ipa: '/pəˈlaɪt/', pos: 'adjective', meaning: 'lịch sự', collocation: 'polite request', exampleEn: 'Always write a polite email to your manager.', exampleVi: 'Luôn viết một email lịch sự gửi cho quản lý của bạn.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v11', deckId: 'deck-a1-2', level: 'A1', word: 'routine', ipa: '/ruːˈtiːn/', pos: 'noun', meaning: 'thói quen hằng ngày', collocation: 'daily routine', exampleEn: 'My morning routine starts with a cup of tea.', exampleVi: 'Thói quen buổi sáng của tôi bắt đầu bằng một tách trà.', ef: 2.5, n: 2, iv: 3, nextReviewAt: null, due: false, mastered: true, saved: false, status: 'Đã xuất bản' },
      { id: 'v16', deckId: 'deck-a1-2', level: 'A1', word: 'receipt', ipa: '/rɪˈsiːt/', pos: 'noun', meaning: 'biên lai, hóa đơn mua hàng', collocation: 'keep the receipt', exampleEn: 'Could I have the receipt for my coffee, please?', exampleVi: 'Cho tôi xin biên lai ly cà phê được không?', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v12', deckId: 'deck-b1-1', level: 'B1', word: 'negotiate', ipa: '/nɪˈɡəʊʃieɪt/', pos: 'verb', meaning: 'đàm phán, thương lượng', collocation: 'negotiate a contract', exampleEn: 'We will negotiate the new contract next week.', exampleVi: 'Chúng tôi sẽ đàm phán hợp đồng mới vào tuần tới.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v13', deckId: 'deck-b1-1', level: 'B1', word: 'milestone', ipa: '/ˈmaɪlstəʊn/', pos: 'noun', meaning: 'cột mốc quan trọng', collocation: 'reach a milestone', exampleEn: 'Our team reached a major milestone this quarter.', exampleVi: 'Nhóm chúng tôi đã đạt một cột mốc lớn trong quý này.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v17', deckId: 'deck-b1-2', level: 'B1', word: 'itinerary', ipa: '/aɪˈtɪnərəri/', pos: 'noun', meaning: 'lịch trình chuyến công tác', collocation: 'travel itinerary', exampleEn: 'Please confirm your travel itinerary before Monday.', exampleVi: 'Vui lòng xác nhận lịch trình công tác trước thứ Hai.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v18', deckId: 'deck-b1-2', level: 'B1', word: 'partnership', ipa: '/ˈpɑːtnəʃɪp/', pos: 'noun', meaning: 'quan hệ đối tác', collocation: 'extend a partnership', exampleEn: 'The client agreed to extend the partnership for two years.', exampleVi: 'Khách hàng đồng ý gia hạn hợp tác thêm hai năm.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v14', deckId: 'deck-b2-1', level: 'B2', word: 'evaluate', ipa: '/ɪˈvæljueɪt/', pos: 'verb', meaning: 'đánh giá chuyên sâu', collocation: 'evaluate performance', exampleEn: 'Analysts evaluate the system performance every month.', exampleVi: 'Chuyên viên phân tích đánh giá hiệu năng hệ thống hằng tháng.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v19', deckId: 'deck-b2-2', level: 'B2', word: 'latency', ipa: '/ˈleɪtənsi/', pos: 'noun', meaning: 'độ trễ hệ thống', collocation: 'reduce latency', exampleEn: 'Simplifying the API reduced page load latency by 40 percent.', exampleVi: 'Tinh gọn API đã giảm 40% độ trễ tải trang.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v20', deckId: 'deck-b2-2', level: 'B2', word: 'scalable', ipa: '/ˈskeɪləbl/', pos: 'adjective', meaning: 'có khả năng mở rộng', collocation: 'scalable architecture', exampleEn: 'We designed a scalable database for five hundred concurrent users.', exampleVi: 'Chúng tôi thiết kế cơ sở dữ liệu có khả năng mở rộng cho 500 người dùng đồng thời.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false, status: 'Đã xuất bản' },
      { id: 'v15', deckId: 'deck-b2-1', level: 'B2', word: 'feasibility', ipa: '/ˌfiːzəˈbɪləti/', pos: 'noun', meaning: 'tính khả thi', collocation: 'feasibility study', exampleEn: 'The board reviewed the feasibility of the expansion plan.', exampleVi: 'Ban lãnh đạo xem xét tính khả thi của kế hoạch mở rộng.', ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: false, mastered: false, saved: false, status: 'Bản nháp' },
    ],

    // 8 Curated Grammar Lessons (2 per CEFR level A1–B2)
    grammarLessons: [
      { id: 'gl-a1-1', level: 'A1', order: 1, unit: 'Unit 1 · Bài 1', category: 'Thì cơ bản & Động từ to be', title: 'Động từ to be & Thì Hiện tại đơn', summary: 'S + am/is/are + N/Adj · S + V(s/es) + O · Thói quen & Sự thật' },
      { id: 'gl-a1-2', level: 'A1', order: 2, unit: 'Unit 2 · Bài 2', category: 'Mạo từ & Lời đề nghị lịch sự', title: 'Mạo từ a/an/the & Can I have...?', summary: 'a + phụ âm · an + nguyên âm · the + danh từ xác định · Can I have + N, please?' },
      { id: 'gl-a2-3', level: 'A2', order: 1, unit: 'Unit 3 · Bài 3', category: 'Thì quá khứ & Tương lai gần', title: 'Quá khứ đơn & Kế hoạch tương lai (going to)', summary: 'S + V2/ed + mốc quá khứ · S + be going to + V · Sắp xếp lịch họp' },
      { id: 'gl-a2-4', level: 'A2', order: 2, unit: 'Unit 4 · Bài 4', category: 'Thì Hiện tại hoàn thành', title: 'Hiện tại hoàn thành trong công việc', summary: 'S + have/has + V3/ed · haven’t/hasn’t + V3 + yet · Have/Has + S + V3? · for / since' },
      { id: 'gl-b1-5', level: 'B1', order: 1, unit: 'Unit 5 · Bài 5', category: 'Câu điều kiện & Cam kết', title: 'Câu điều kiện loại 1 (Cam kết & Kế hoạch)', summary: 'If + S + V(hiện tại), S + will/can + V · Thương lượng hạn chót' },
      { id: 'gl-b1-6', level: 'B1', order: 2, unit: 'Unit 5 · Bài 6', category: 'Mệnh đề quan hệ', title: 'Mệnh đề quan hệ xác định (who / which / that)', summary: 'N(người) + who + V · N(vật) + which/that + V · Mở rộng câu chuyên nghiệp' },
      { id: 'gl-b2-6', level: 'B2', order: 1, unit: 'Unit 6 · Bài 7', category: 'Câu bị động học thuật', title: 'Câu bị động trang trọng trong báo cáo', summary: 'S + has/have been + V3/ed (+ by O) · Văn phong khách quan' },
      { id: 'gl-b2-7', level: 'B2', order: 2, unit: 'Unit 6 · Bài 8', category: 'Liên từ nhượng bộ & So sánh', title: 'Cấu trúc nhượng bộ trang trọng (Although / Despite)', summary: 'Although + S + V · Despite / In spite of + N/V-ing · Lập luận phản biện' },
    ],

    grammarPatterns: [
      {
        id: 'g5', lessonId: 'gl-a1-1', level: 'A1',
        formula: 'S + V(s/es) + O',
        chips: [['S', '#1E3A5F', '#60A5FA'], ['V (s/es)', '#064E3B', '#34D399'], ['O', '#334155', '#E2E8F0']],
        title: 'Thì Hiện tại đơn — Thói quen & Sự thật',
        meaning: ['Diễn tả thói quen lặp lại hằng ngày, lịch trình cố định hoặc sự thật hiển nhiên.', 'Thêm -s/-es vào động từ khi chủ ngữ là ngôi thứ 3 số ít (He / She / It).'],
        scope: ['Giới thiệu bản thân, mô tả lịch sinh hoạt và công việc mỗi ngày.', 'Nói về lịch mở cửa, giờ tàu chạy hoặc sự thật chung.'],
        notes: ['Lỗi hay gặp: quên thêm -s ở động từ với chủ ngữ She/He (VD: "She practice" → đúng là "She practices").', 'Câu phủ định mượn don’t/doesn’t và đưa động từ chính về nguyên mẫu.'],
        related: ['g8', 'g1'],
        examples: [
          { en: 'I practice English for 15 minutes every evening.', vi: 'Tôi luyện tiếng Anh 15 phút mỗi buổi tối.' },
          { en: 'My morning routine starts at 6:30 with a cup of tea.', vi: 'Thói quen sáng của tôi bắt đầu lúc 6:30 với một tách trà.' }
        ],
        miniQuiz: { q: 'She _____ English every morning.', opts: ['studies', 'study', 'studying', 'studied'], ans: 0, exp: 'She (số ít) + every morning → studies.' },
        mastered: true, status: 'Đã xuất bản'
      },
      {
        id: 'g8', lessonId: 'gl-a1-1', level: 'A1',
        formula: 'S + am / is / are + N / Adj',
        chips: [['S', '#1E3A5F', '#60A5FA'], ['am / is / are', '#2E1065', '#C4B5FD'], ['N / Adj', '#11373C', '#2DD4BF']],
        title: 'Động từ to be — Giới thiệu nghề nghiệp & Trạng thái',
        meaning: ['Dùng am với I; is với He/She/It/danh từ số ít; are với You/We/They/danh từ số nhiều.', 'Nối chủ ngữ với danh từ (nghề nghiệp, tên) hoặc tính từ (cảm xúc, tính chất).'],
        scope: ['Chào hỏi lần đầu, giới thiệu tên, ngành học và cảm xúc hiện tại.'],
        notes: ['Không dùng động từ thường đi kèm to be ở thì Hiện tại đơn (VD: không viết "I am study").'],
        related: ['g5', 'g9'],
        examples: [
          { en: 'I am a software engineering student in Ho Chi Minh City.', vi: 'Tôi là sinh viên ngành kỹ thuật phần mềm tại TP.HCM.' },
          { en: 'My colleagues are very friendly and helpful.', vi: 'Đồng nghiệp của tôi rất thân thiện và hay giúp đỡ.' }
        ],
        miniQuiz: { q: 'Minh and Linh _____ ready for the class.', opts: ['are', 'is', 'am', 'be'], ans: 0, exp: 'Chủ ngữ số nhiều (Minh and Linh) đi với are.' },
        mastered: true, status: 'Đã xuất bản'
      },
      {
        id: 'g9', lessonId: 'gl-a1-2', level: 'A1',
        formula: 'Can I have + a / an / the + N, please?',
        chips: [['Can I have', '#2E1065', '#C4B5FD'], ['a / an / the', '#451A03', '#FBBF24'], ['N, please?', '#11373C', '#2DD4BF']],
        title: 'Mạo từ a/an/the & Mẫu gọi món lịch sự',
        meaning: ['Dùng "an" trước âm nguyên âm (an iced latte, an hour); "a" trước âm phụ âm (a cup of tea).', 'Dùng "the" cho vật đã xác định rõ giữa người nói và người nghe (the receipt, the menu).'],
        scope: ['Gọi đồ uống tại quán cà phê, mua sắm và nhờ hỗ trợ lịch sự.'],
        notes: ['Người Việt hay bỏ quên mạo từ trước danh từ đếm được số ít (nhớ nói "a cup", không nói "cup").'],
        related: ['g8'],
        examples: [
          { en: 'Can I have an iced latte with less ice, please?', vi: 'Cho tôi một ly latte đá ít đá được không?' },
          { en: 'Could I have the receipt for my order, please?', vi: 'Cho tôi xin biên lai đơn hàng được không ạ?' }
        ],
        miniQuiz: { q: 'Can I have _____ iced latte, please?', opts: ['an', 'a', 'many', 'those'], ans: 0, exp: '"iced" bắt đầu bằng nguyên âm /aɪ/ nên dùng "an".' },
        mastered: false, status: 'Đã xuất bản'
      },
      {
        id: 'g10', lessonId: 'gl-a2-3', level: 'A2',
        formula: 'S + V2/ed + (yesterday / last week)',
        chips: [['S', '#1E3A5F', '#60A5FA'], ['V2 / V-ed', '#11373C', '#2DD4BF'], ['Mốc quá khứ', '#451A03', '#FBBF24']],
        title: 'Quá khứ đơn — Kể lại cuộc họp & sự việc đã chấm dứt',
        meaning: ['Diễn tả hành động đã xảy ra và kết thúc hẳn tại một mốc thời gian xác định trong quá khứ.', 'Động từ có quy tắc thêm -ed (joined, updated); bất quy tắc dùng cột 2 (sent, went).'],
        scope: ['Tóm tắt cuộc họp sáng nay, báo cáo sự cố hôm qua hoặc lịch sử công việc.'],
        notes: ['Khác với Hiện tại hoàn thành: Quá khứ đơn luôn đi kèm hoặc ngụ ý mốc thời gian đã chấm dứt (at 9:30, yesterday).'],
        related: ['g1'],
        examples: [
          { en: 'At 9:30, she joined a quick meeting with her colleague.', vi: 'Lúc 9:30, cô ấy tham gia một cuộc họp nhanh với đồng nghiệp.' },
          { en: 'I visited your desk earlier, but you were in a client meeting.', vi: 'Lúc nãy mình ghé bàn bạn nhưng bạn đang họp với khách hàng.' }
        ],
        miniQuiz: { q: 'Yesterday afternoon, Minh _____ the slides to our client.', opts: ['sent', 'has sent', 'sends', 'sending'], ans: 0, exp: 'Có mốc quá khứ xác định "Yesterday afternoon" → chia Quá khứ đơn (sent).' },
        mastered: false, status: 'Đã xuất bản'
      },
      {
        id: 'g1', lessonId: 'gl-a2-4', level: 'A2',
        formula: 'S + have / has + V3/ed',
        chips: [['S', '#1E3A5F', '#60A5FA'], ['have / has', '#2E1065', '#C4B5FD'], ['V3 / V-ed', '#11373C', '#2DD4BF'], ['O / bổ ngữ', '#334155', '#E2E8F0']],
        title: 'Hiện tại hoàn thành — Câu khẳng định',
        meaning: ['Diễn tả hành động đã hoàn thành tính đến thời điểm hiện tại, nhấn mạnh kết quả còn giá trị.', 'Chia "has" cho He / She / It; chia "have" cho I / You / We / They.'],
        scope: ['Báo cáo tiến độ công việc và cập nhật đầu việc với quản lý.', 'Viết email xác nhận bàn giao tài liệu hoặc kết quả.'],
        notes: ['Không dùng với mốc quá khứ đã chấm dứt (yesterday, last week → dùng Quá khứ đơn).', 'Phân biệt "have gone to" (đã đi chưa về) và "have been to" (đã từng đến và về rồi).'],
        related: ['g2', 'g3', 'g4'],
        examples: [
          { en: 'She has already finished her weekly report and sent it to the client.', vi: 'Cô ấy đã hoàn thành báo cáo tuần và gửi cho khách hàng rồi.' },
          { en: 'We have worked together on this project since 2022.', vi: 'Chúng tôi đã cùng làm việc trong dự án này từ năm 2022.' }
        ],
        miniQuiz: { q: 'She _____ her weekly report already.', opts: ['has finished', 'have finished', 'finished', 'is finishing'], ans: 0, exp: 'Chủ ngữ She (số ít) + already → dùng has + V3/ed.' },
        mastered: true, status: 'Đã xuất bản'
      },
      {
        id: 'g2', lessonId: 'gl-a2-4', level: 'A2',
        formula: "S + haven't / hasn't + V3/ed + yet",
        chips: [['S', '#1E3A5F', '#60A5FA'], ["haven't / hasn't", '#2E1065', '#C4B5FD'], ['V3 / V-ed', '#11373C', '#2DD4BF'], ['yet', '#450A0A', '#F87171']],
        title: 'Hiện tại hoàn thành — Câu phủ định',
        meaning: ['Diễn tả một việc tính đến lúc nói vẫn CHƯA hoàn thành nhưng dự kiến sẽ làm.', 'Trạng từ "yet" (vẫn chưa) luôn đặt ở cuối câu phủ định.'],
        scope: ['Thông báo đầu việc đang chờ phản hồi hoặc chưa kịp hoàn tất.', 'Giải thích lịch trình công việc trong cuộc họp nhóm.'],
        notes: ['Không dùng "already" trong câu phủ định thông thường — hãy dùng "yet".', 'Viết trang trọng trong email dùng "have not / has not".'],
        related: ['g1', 'g3'],
        examples: [
          { en: "They haven't received the final feedback yet.", vi: 'Họ vẫn chưa nhận được phản hồi cuối cùng.' },
          { en: "I haven't updated the budget sheet yet.", vi: 'Tôi vẫn chưa cập nhật bảng ngân sách.' }
        ],
        miniQuiz: { q: "They _____ the final feedback yet.", opts: ["haven't received", "didn't receive", "hasn't received", "aren't receiving"], ans: 0, exp: 'They + yet ở cuối câu → dùng haven’t + V3/ed.' },
        mastered: false, status: 'Đã xuất bản'
      },
      {
        id: 'g3', lessonId: 'gl-a2-4', level: 'A2',
        formula: 'Have / Has + S + V3/ed + yet?',
        chips: [['Have / Has', '#2E1065', '#C4B5FD'], ['S', '#1E3A5F', '#60A5FA'], ['V3 / V-ed', '#11373C', '#2DD4BF'], ['yet?', '#450A0A', '#F87171']],
        title: 'Hiện tại hoàn thành — Câu hỏi Yes/No',
        meaning: ['Đảo trợ động từ Have/Has lên đầu câu để hỏi xem một việc đã hoàn tất hay chưa.', 'Trả lời ngắn: Yes, S + have/has. / No, S + haven’t/hasn’t.'],
        scope: ['Kiểm tra tiến độ công việc với đồng nghiệp trước hạn chót.', 'Hỏi thăm trải nghiệm hoặc xác nhận tình trạng.'],
        notes: ['Động từ chính vẫn giữ dạng V3/ed sau khi đảo Have/Has lên đầu câu.'],
        related: ['g1', 'g2'],
        examples: [
          { en: 'Have you sent the invoice to the client yet?', vi: 'Bạn đã gửi hóa đơn cho khách hàng chưa?' },
          { en: 'Has Minh submitted the project proposal yet?', vi: 'Minh đã nộp bản đề xuất dự án chưa?' }
        ],
        miniQuiz: { q: '_____ Minh submitted the proposal yet?', opts: ['Has', 'Have', 'Did', 'Does'], ans: 0, exp: 'Minh là ngôi thứ 3 số ít → đảo Has lên đầu câu.' },
        mastered: false, status: 'Đã xuất bản'
      },
      {
        id: 'g4', lessonId: 'gl-a2-4', level: 'A2',
        formula: 'S + have / has + V3/ed + for / since',
        chips: [['S', '#1E3A5F', '#60A5FA'], ['have / has + V3/ed', '#11373C', '#2DD4BF'], ['for / since', '#451A03', '#FBBF24'], ['thời gian', '#334155', '#E2E8F0']],
        title: 'Khoảng thời gian (for) & Mốc thời gian (since)',
        meaning: ['for + khoảng thời gian (for 3 years, for two weeks).', 'since + mốc thời gian bắt đầu (since 2022, since Monday).'],
        scope: ['Giới thiệu kinh nghiệm làm việc, thời gian gắn bó với công ty/dự án.'],
        notes: ['Lỗi hay gặp nhất: dùng "for 2022" thay vì "since 2022".'],
        related: ['g1'],
        examples: [
          { en: 'Linh has worked at a software company since 2022.', vi: 'Linh đã làm việc tại một công ty phần mềm từ năm 2022.' },
          { en: 'We have collaborated with this partner for three years.', vi: 'Chúng tôi đã hợp tác với đối tác này được ba năm.' }
        ],
        miniQuiz: { q: 'We have worked here _____ 2022.', opts: ['since', 'for', 'at', 'from'], ans: 0, exp: '2022 là mốc thời gian cụ thể → dùng since.' },
        mastered: false, status: 'Đã xuất bản'
      },
      {
        id: 'g6', lessonId: 'gl-b1-5', level: 'B1',
        formula: 'If + S + V(present), S + will + V',
        chips: [['If + S + V', '#1E3A5F', '#60A5FA'], [',', '#334155', '#94A3B8'], ['S + will + V', '#2E1065', '#C4B5FD']],
        title: 'Câu điều kiện loại 1 (Có thật ở tương lai)',
        meaning: ['Diễn tả tình huống có thể xảy ra ở hiện tại hoặc tương lai nếu điều kiện thỏa mãn.'],
        scope: ['Lập kế hoạch, thương lượng hạn chót, cam kết công việc với khách hàng.'],
        notes: ['Lỗi hay gặp: dùng "will" trong mệnh đề If (sai: "If you will finish..." → đúng: "If you finish...").'],
        related: ['g11', 'g1'],
        examples: [
          { en: 'If we finish early, we will review the slides together.', vi: 'Nếu xong sớm, chúng ta sẽ rà lại slide cùng nhau.' },
          { en: 'If our team reaches this milestone on time, the client will extend the partnership.', vi: 'Nếu nhóm đạt cột mốc đúng hạn, khách hàng sẽ gia hạn hợp tác.' }
        ],
        miniQuiz: { q: 'If you _____ now, you will meet the deadline.', opts: ['start', 'will start', 'started', 'starting'], ans: 0, exp: 'Mệnh đề If loại 1 chia Hiện tại đơn.' },
        mastered: false, status: 'Đã xuất bản'
      },
      {
        id: 'g11', lessonId: 'gl-b1-6', level: 'B1',
        formula: 'N + who / which / that + V',
        chips: [['Danh từ', '#1E3A5F', '#60A5FA'], ['who / which / that', '#2E1065', '#C4B5FD'], ['V + O', '#11373C', '#2DD4BF']],
        title: 'Mệnh đề quan hệ xác định (who / which / that)',
        meaning: ['Dùng "who" thay cho danh từ chỉ người; "which" thay cho vật/tài liệu; "that" dùng linh hoạt cho cả hai trong mệnh đề xác định.'],
        scope: ['Gộp hai câu ngắn thành một câu mạch lạc trong báo cáo dự án và email chuyên nghiệp.'],
        notes: ['Không dùng "that" sau dấu phẩy trong mệnh đề quan hệ không xác định.'],
        related: ['g6'],
        examples: [
          { en: 'The proposal which you shared yesterday is very clear.', vi: 'Bản đề xuất mà bạn chia sẻ hôm qua rất rõ ràng.' },
          { en: 'She is the engineer who fixed the mobile layout bug.', vi: 'Cô ấy là kỹ sư đã sửa lỗi bố cục di động.' }
        ],
        miniQuiz: { q: 'The partner _____ signed the agreement will visit next week.', opts: ['who', 'which', 'where', 'what'], ans: 0, exp: '"The partner" chỉ người → dùng đại từ quan hệ who.' },
        mastered: false, status: 'Đã xuất bản'
      },
      {
        id: 'g7', lessonId: 'gl-b2-6', level: 'B2',
        formula: 'S + has / have been + V3/ed (+ by O)',
        chips: [['S (đối tượng)', '#1E3A5F', '#60A5FA'], ['has / have been', '#2E1065', '#C4B5FD'], ['V3 / V-ed', '#11373C', '#2DD4BF']],
        title: 'Bị động Hiện tại hoàn thành trong báo cáo',
        meaning: ['Nhấn mạnh kết quả đã được hoàn tất một cách khách quan, trang trọng trong văn bản chuyên ngành.'],
        scope: ['Báo cáo kiểm thử, biên bản nghiệm thu, tài liệu phân tích kỹ thuật.'],
        notes: ['Có thể lược bỏ "by O" khi người thực hiện không quan trọng hoặc đã rõ ngữ cảnh.'],
        related: ['g12', 'g1'],
        examples: [
          { en: 'The system architecture has been evaluated by the engineering team.', vi: 'Kiến trúc hệ thống đã được đội kỹ thuật đánh giá.' },
          { en: 'Detailed findings have been shared with all stakeholders.', vi: 'Các kết quả chi tiết đã được chia sẻ cho toàn bộ các bên liên quan.' }
        ],
        miniQuiz: { q: 'The final report _____ approved by the board.', opts: ['has been', 'have been', 'was being', 'is been'], ans: 0, exp: 'Chủ ngữ số ít "The final report" + bị động hoàn thành → has been + V3.' },
        mastered: false, status: 'Đã xuất bản'
      },
      {
        id: 'g12', lessonId: 'gl-b2-7', level: 'B2',
        formula: 'Although + S + V / Despite + N / V-ing',
        chips: [['Although', '#2E1065', '#C4B5FD'], ['S + V', '#1E3A5F', '#60A5FA'], ['Despite', '#451A03', '#FBBF24'], ['N / V-ing', '#11373C', '#2DD4BF']],
        title: 'Cấu trúc nhượng bộ (Although vs. Despite)',
        meaning: ['Diễn đạt hai vế tương phản trong lập luận phân tích: Although đi với mệnh đề (S + V); Despite đi với cụm danh từ hoặc V-ing.'],
        scope: ['Viết báo cáo đánh giá rủi ro, phản biện phương án và tổng kết hiệu năng.'],
        notes: ['Tuyệt đối không dùng "Although ... but ..." trong cùng một câu; không viết "Despite of".'],
        related: ['g7'],
        examples: [
          { en: 'Despite the tight deadline, the team delivered a scalable solution.', vi: 'Mặc dù hạn chót gấp, cả nhóm vẫn bàn giao một giải pháp có khả năng mở rộng.' },
          { en: 'Although traffic doubled, page latency remained under one second.', vi: 'Dù lưu lượng tăng gấp đôi, độ trễ trang vẫn dưới một giây.' }
        ],
        miniQuiz: { q: '_____ the tight budget, the platform launched ahead of schedule.', opts: ['Despite', 'Although', 'Even though', 'Because'], ans: 0, exp: '"the tight budget" là cụm danh từ nên dùng Despite.' },
        mastered: false, status: 'Đã xuất bản'
      }
    ],

    // 8 Curated Readings (2 per CEFR level A1–B2)
    readings: [
      {
        id: 'rd-a1', level: 'A1', topic: 'Đời sống', unitCode: 'Unit 1', duration: '0:28', wordCount: 44, title: 'My Daily Routine in the City',
        viTitle: 'Thói quen mỗi ngày của tôi tại thành phố', status: 'Đã xuất bản',
        sentences: [
          { en: 'Hello! Let me introduce myself. My name is An and I study computer science.', vi: 'Xin chào! Để mình tự giới thiệu. Mình tên An và đang học khoa học máy tính.' },
          { en: 'My morning routine starts at 6:30 with a polite greeting to my neighbors and a cup of tea.', vi: 'Thói quen sáng của mình bắt đầu lúc 6:30 với lời chào lịch sự tới hàng xóm và một tách trà.' },
          { en: 'Every evening, I practice English for fifteen minutes before dinner.', vi: 'Mỗi buổi tối, mình luyện tiếng Anh 15 phút trước bữa tối.' }
        ],
        glossary: {
          introduce: { word: 'introduce', ipa: '/ˌɪntrəˈdjuːs/', pos: 'verb', meaning: 'giới thiệu', example: 'Let me introduce myself.' },
          routine: { word: 'routine', ipa: '/ruːˈtiːn/', pos: 'noun', meaning: 'thói quen hằng ngày', example: 'My morning routine starts at 6:30.' },
          polite: { word: 'polite', ipa: '/pəˈlaɪt/', pos: 'adjective', meaning: 'lịch sự', example: 'A polite greeting to my neighbors.' },
          practice: { word: 'practice', ipa: '/ˈpræktɪs/', pos: 'verb', meaning: 'luyện tập', example: 'I practice English every evening.' }
        },
        grammarIds: ['g5', 'g8'],
        keyVocabIds: ['v9', 'v10', 'v11'],
        questions: [
          { q: '1. An bắt đầu thói quen buổi sáng lúc mấy giờ?', opts: ['6:30 sáng', '7:30 sáng', '8:00 sáng'], ans: 0, exp: 'Câu 2 nêu rõ: "My morning routine starts at 6:30".', evidenceSentenceIdx: 1 },
          { q: '2. Mỗi buổi tối An luyện tiếng Anh bao lâu?', opts: ['5 phút', '15 phút', '45 phút'], ans: 1, exp: 'Câu 3 ghi: "I practice English for fifteen minutes".', evidenceSentenceIdx: 2 }
        ]
      },
      {
        id: 'rd-a1-2', level: 'A1', topic: 'Mua sắm', unitCode: 'Unit 2', duration: '0:26', wordCount: 42, title: 'Ordering Coffee Near Campus',
        viTitle: 'Gọi cà phê sáng gần trường đại học', status: 'Đã xuất bản',
        sentences: [
          { en: 'Before my morning class, I stop at a small cafe near the university gate.', vi: 'Trước buổi học sáng, mình ghé một quán cà phê nhỏ gần cổng trường.' },
          { en: 'I usually ask politely for an iced latte with less ice and a bottle of water.', vi: 'Mình thường lịch sự gọi một ly latte đá ít đá và một chai nước suối.' },
          { en: 'The barista always smiles and hands me the receipt right away.', vi: 'Bạn pha chế luôn mỉm cười và đưa biên lai cho mình ngay lập tức.' }
        ],
        glossary: {
          politely: { word: 'polite', ipa: '/pəˈlaɪt/', pos: 'adjective', meaning: 'lịch sự', example: 'Ask politely for an iced latte.' },
          receipt: { word: 'receipt', ipa: '/rɪˈsiːt/', pos: 'noun', meaning: 'biên lai, hóa đơn', example: 'Hands me the receipt right away.' }
        },
        grammarIds: ['g9', 'g5'],
        keyVocabIds: ['v10', 'v16'],
        questions: [
          { q: '1. Quán cà phê nằm ở đâu?', opts: ['Gần cổng trường đại học', 'Trong trung tâm thương mại', 'Ở tầng 10 văn phòng'], ans: 0, exp: 'Câu 1 nêu rõ: "near the university gate".', evidenceSentenceIdx: 0 },
          { q: '2. Nhân viên pha chế đưa gì cho nhân vật tôi?', opts: ['Biên lai (receipt)', 'Phiếu giảm giá', 'Bánh ngọt miễn phí'], ans: 0, exp: 'Câu 3 nêu: "hands me the receipt right away".', evidenceSentenceIdx: 2 }
        ]
      },
      {
        id: 'rd-1', level: 'A2', topic: 'Công việc', unitCode: 'Unit 4', duration: '0:42', wordCount: 68, title: 'A Productive Morning at the Office',
        viTitle: 'Buổi sáng hiệu quả tại văn phòng công nghệ', status: 'Đã xuất bản',
        sentences: [
          { en: 'Linh has worked at a software company since 2022.', vi: 'Linh đã làm việc tại một công ty phần mềm từ năm 2022.' },
          { en: 'This morning, she has already finished the weekly report and sent the invoice to her client.', vi: 'Sáng nay, cô ấy đã hoàn thành báo cáo tuần và gửi hóa đơn cho khách hàng.' },
          { en: 'At 9:30, she joined a quick meeting with her colleague to update the project schedule.', vi: 'Lúc 9:30, cô tham gia cuộc họp nhanh với đồng nghiệp để cập nhật lịch trình dự án.' },
          { en: "They haven't received the final feedback yet, so they will meet the deadline tomorrow afternoon.", vi: 'Họ vẫn chưa nhận được phản hồi cuối cùng, nên họ sẽ kịp hạn chót vào chiều mai.' }
        ],
        glossary: {
          worked: { word: 'worked', ipa: '/wɜːrkt/', pos: 'verb (V3)', meaning: 'đã làm việc', example: 'Linh has worked here since 2022.' },
          invoice: { word: 'invoice', ipa: '/ˈɪnvɔɪs/', pos: 'noun', meaning: 'hóa đơn', example: 'She sent the invoice to her client.' },
          colleague: { word: 'colleague', ipa: '/ˈkɒliːɡ/', pos: 'noun', meaning: 'đồng nghiệp', example: 'She joined a meeting with her colleague.' },
          schedule: { word: 'schedule', ipa: '/ˈʃedjuːl/', pos: 'noun', meaning: 'lịch trình', example: 'Update the project schedule.' },
          feedback: { word: 'feedback', ipa: '/ˈfiːdbæk/', pos: 'noun', meaning: 'phản hồi, góp ý', example: 'Waiting for final feedback.' },
          deadline: { word: 'deadline', ipa: '/ˈdedlaɪn/', pos: 'noun', meaning: 'hạn chót', example: 'We must meet the deadline tomorrow.' }
        },
        grammarIds: ['g1', 'g2', 'g4'],
        keyVocabIds: ['v2', 'v6', 'v7', 'v4'],
        questions: [
          { q: '1. Linh làm việc tại công ty phần mềm từ khi nào?', opts: ['Từ năm 2022', 'Từ tuần trước', 'Từ năm 2024'], ans: 0, exp: 'Câu 1 nêu: "Linh has worked at a software company since 2022."', evidenceSentenceIdx: 0 },
          { q: '2. Việc nào Linh ĐÃ hoàn thành trong buổi sáng?', opts: ['Nhận phản hồi cuối cùng', 'Gửi báo cáo tuần và hóa đơn', 'Kết thúc hạn chót ngày mai'], ans: 1, exp: 'Câu 2 cho biết cô ấy đã hoàn thành báo cáo tuần và gửi hóa đơn cho khách hàng.', evidenceSentenceIdx: 1 }
        ]
      },
      {
        id: 'rd-2', level: 'A2', topic: 'Email công sở', unitCode: 'Unit 3', duration: '0:35', wordCount: 54, title: 'Thank-You Email to a Colleague',
        viTitle: 'Email cảm ơn đồng nghiệp sau chuyến công tác', status: 'Đã xuất bản',
        sentences: [
          { en: 'Dear Minh, thank you for the snacks you left on my desk this morning.', vi: 'Chào Minh, cảm ơn bạn vì hộp bánh để trên bàn mình sáng nay nhé.' },
          { en: 'I visited your desk earlier to say thanks, but you were in a client meeting.', vi: 'Mình vừa qua bàn bạn để cảm ơn nhưng bạn đang họp với khách hàng.' },
          { en: 'The proposal slides you shared are very clear and helpful for our deadline.', vi: 'Slide đề xuất bạn gửi rất rõ ràng và hữu ích cho hạn chót của nhóm.' }
        ],
        glossary: {
          proposal: { word: 'proposal', ipa: '/prəˈpəʊzl/', pos: 'noun', meaning: 'bản đề xuất', example: 'The proposal slides are very clear.' },
          deadline: { word: 'deadline', ipa: '/ˈdedlaɪn/', pos: 'noun', meaning: 'hạn chót', example: 'Helpful for our deadline.' },
          client: { word: 'client', ipa: '/ˈklaɪənt/', pos: 'noun', meaning: 'khách hàng', example: 'You were in a client meeting.' }
        },
        grammarIds: ['g10', 'g1'],
        keyVocabIds: ['v3', 'v2'],
        questions: [
          { q: '1. Vì sao tác giả gửi email thay vì cảm ơn trực tiếp?', opts: ['Vì Minh đang nghỉ phép', 'Vì Minh đang họp với khách hàng', 'Vì tác giả quên'], ans: 1, exp: 'Câu 2 nêu rõ: "but you were in a client meeting."', evidenceSentenceIdx: 1 }
        ]
      },
      {
        id: 'rd-b1', level: 'B1', topic: 'Đàm phán', unitCode: 'Unit 5', duration: '0:46', wordCount: 62, title: 'Preparing for a Client Negotiation',
        viTitle: 'Chuẩn bị cho buổi đàm phán dự án với khách hàng', status: 'Đã xuất bản',
        sentences: [
          { en: 'Next week, our product team will negotiate the new contract with an international partner.', vi: 'Tuần tới, đội sản phẩm của chúng tôi sẽ đàm phán hợp đồng mới với đối tác quốc tế.' },
          { en: 'If we reach this milestone on time, the client will extend the partnership for two more years.', vi: 'Nếu chúng tôi đạt cột mốc này đúng hạn, khách hàng sẽ gia hạn hợp tác thêm hai năm.' },
          { en: 'Everyone feels confident because the proposal has clear timelines and measurable goals.', vi: 'Mọi người đều tự tin vì bản đề xuất có lộ trình rõ ràng và mục tiêu đo lường được.' }
        ],
        glossary: {
          negotiate: { word: 'negotiate', ipa: '/nɪˈɡəʊʃieɪt/', pos: 'verb', meaning: 'đàm phán, thương lượng', example: 'Negotiate the new contract.' },
          milestone: { word: 'milestone', ipa: '/ˈmaɪlstəʊn/', pos: 'noun', meaning: 'cột mốc quan trọng', example: 'Reach this milestone on time.' },
          partnership: { word: 'partnership', ipa: '/ˈpɑːtnəʃɪp/', pos: 'noun', meaning: 'quan hệ đối tác', example: 'Extend the partnership.' },
          confident: { word: 'confident', ipa: '/ˈkɒnfɪdənt/', pos: 'adjective', meaning: 'tự tin', example: 'Everyone feels confident.' }
        },
        grammarIds: ['g6', 'g1'],
        keyVocabIds: ['v12', 'v13', 'v18'],
        questions: [
          { q: '1. Điều gì xảy ra nếu nhóm đạt cột mốc đúng hạn?', opts: ['Khách hàng gia hạn hợp tác thêm 2 năm', 'Dự án tạm dừng', 'Phải viết lại hợp đồng'], ans: 0, exp: 'Câu 2 nêu rõ: "the client will extend the partnership for two more years."', evidenceSentenceIdx: 1 }
        ]
      },
      {
        id: 'rd-b1-2', level: 'B1', topic: 'Công tác', unitCode: 'Unit 5', duration: '0:40', wordCount: 56, title: 'Confirming a Business Trip Itinerary',
        viTitle: 'Xác nhận lịch trình chuyến công tác Singapore', status: 'Đã xuất bản',
        sentences: [
          { en: 'Our team lead sent the updated travel itinerary which includes two workshops in Singapore.', vi: 'Trưởng nhóm đã gửi lịch trình công tác cập nhật gồm hai buổi hội thảo tại Singapore.' },
          { en: 'The engineer who manages our mobile app will present the new prototype on Tuesday morning.', vi: 'Kỹ sư phụ trách ứng dụng di động sẽ trình bày bản mẫu mới vào sáng thứ Ba.' },
          { en: 'If the flight arrives on schedule, we will meet our local partner for dinner.', vi: 'Nếu chuyến bay đến đúng giờ, chúng tôi sẽ gặp đối tác địa phương ăn tối.' }
        ],
        glossary: {
          itinerary: { word: 'itinerary', ipa: '/aɪˈtɪnərəri/', pos: 'noun', meaning: 'lịch trình chuyến đi', example: 'Sent the updated travel itinerary.' },
          schedule: { word: 'schedule', ipa: '/ˈʃedjuːl/', pos: 'noun', meaning: 'lịch trình', example: 'Arrives on schedule.' }
        },
        grammarIds: ['g11', 'g6'],
        keyVocabIds: ['v17', 'v8'],
        questions: [
          { q: '1. Ai sẽ trình bày bản mẫu mới vào sáng thứ Ba?', opts: ['Kỹ sư phụ trách ứng dụng di động', 'Khách hàng tại Singapore', 'Bộ phận tài chính'], ans: 0, exp: 'Câu 2 ghi rõ: "The engineer who manages our mobile app will present the new prototype".', evidenceSentenceIdx: 1 }
        ]
      },
      {
        id: 'rd-b2', level: 'B2', topic: 'Công nghệ', unitCode: 'Unit 6', duration: '0:50', wordCount: 64, title: 'Evaluating System Performance Quarterly',
        viTitle: 'Đánh giá hiệu năng hệ thống định kỳ theo quý', status: 'Đã xuất bản',
        sentences: [
          { en: 'Over the past quarter, the core platform has been evaluated across desktop and mobile devices.', vi: 'Trong quý vừa qua, nền tảng cốt lõi đã được đánh giá trên cả máy tính và thiết bị di động.' },
          { en: 'Engineers reduced page load latency significantly after simplifying the client data architecture.', vi: 'Các kỹ sư đã giảm đáng kể độ trễ tải trang sau khi tinh gọn kiến trúc dữ liệu phía khách.' },
          { en: 'Detailed findings have been shared with stakeholders to guide next quarter priorities.', vi: 'Các kết quả chi tiết đã được chia sẻ cho các bên liên quan để định hướng ưu tiên quý tới.' }
        ],
        glossary: {
          evaluated: { word: 'evaluate', ipa: '/ɪˈvæljueɪt/', pos: 'verb', meaning: 'đánh giá chuyên sâu', example: 'The platform has been evaluated.' },
          latency: { word: 'latency', ipa: '/ˈleɪtənsi/', pos: 'noun', meaning: 'độ trễ hệ thống', example: 'Reduced page load latency.' },
          stakeholders: { word: 'stakeholder', ipa: '/ˈsteɪkhəʊldər/', pos: 'noun', meaning: 'bên liên quan', example: 'Shared with stakeholders.' }
        },
        grammarIds: ['g7'],
        keyVocabIds: ['v14', 'v19'],
        questions: [
          { q: '1. Đội kỹ thuật đã giảm độ trễ tải trang bằng cách nào?', opts: ['Tinh gọn kiến trúc dữ liệu phía khách', 'Tăng số lượng máy chủ', 'Tắt phiên bản di động'], ans: 0, exp: 'Câu 2 cho biết: "after simplifying the client data architecture."', evidenceSentenceIdx: 1 }
        ]
      },
      {
        id: 'rd-b2-2', level: 'B2', topic: 'Kiến trúc', unitCode: 'Unit 6', duration: '0:48', wordCount: 60, title: 'Designing a Scalable Learning Platform',
        viTitle: 'Thiết kế nền tảng học tập có khả năng mở rộng', status: 'Đã xuất bản',
        sentences: [
          { en: 'Despite strict memory limits, the engineering team built a scalable web platform for language learners.', vi: 'Mặc dù giới hạn bộ nhớ nghiêm ngặt, đội kỹ thuật vẫn xây dựng nền tảng web mở rộng tốt cho người học.' },
          { en: 'Language content has been separated from application logic so new courses can be added cleanly.', vi: 'Nội dung ngôn ngữ đã được tách khỏi logic ứng dụng để thêm khóa mới gọn gàng.' },
          { en: 'Although peak usage doubled during exams, response times stayed consistently under one second.', vi: 'Dù lượng truy cập cao điểm tăng gấp đôi mùa thi, thời gian phản hồi vẫn luôn dưới 1 giây.' }
        ],
        glossary: {
          scalable: { word: 'scalable', ipa: '/ˈskeɪləbl/', pos: 'adjective', meaning: 'có khả năng mở rộng', example: 'Built a scalable web platform.' },
          latency: { word: 'latency', ipa: '/ˈleɪtənsi/', pos: 'noun', meaning: 'độ trễ', example: 'Low latency under load.' }
        },
        grammarIds: ['g12', 'g7'],
        keyVocabIds: ['v20', 'v19'],
        questions: [
          { q: '1. Vì sao nội dung ngôn ngữ được tách khỏi mã nguồn ứng dụng?', opts: ['Để bổ sung khóa/ngôn ngữ mới mà không sửa logic', 'Để cắt bỏ bài kiểm tra', 'Để giảm số cấp độ CEFR'], ans: 0, exp: 'Câu 2 nêu rõ: "so new courses can be added cleanly."', evidenceSentenceIdx: 1 }
        ]
      }
    ],

    writingPrompts: [
      {
        id: 'wr-a1', level: 'A1', genre: 'Đoạn văn ngắn', unitCode: 'Unit 1–2', status: 'Đã xuất bản',
        title: 'Giới thiệu bản thân & thói quen (50–70 từ)',
        instruction: 'Viết một đoạn văn ngắn (tối thiểu 50 từ) giới thiệu bản thân, công việc hoặc ngành học và thói quen học tiếng Anh mỗi ngày của bạn.',
        grammarTips: [
          { label: 'Mở đầu giới thiệu', sample: 'Hello everyone, let me introduce myself. My name is Minh Anh and I am a university student in Ho Chi Minh City.' },
          { label: 'Nói về thói quen', sample: 'My daily routine starts at 6:30 in the morning. Every evening, I practice English vocabulary and listening for fifteen minutes because I want to feel confident when talking with colleagues.' }
        ],
        vocabTips: [{ w: 'introduce', vi: 'giới thiệu' }, { w: 'routine', vi: 'thói quen' }, { w: 'polite', vi: 'lịch sự' }, { w: 'practice', vi: 'luyện tập' }, { w: 'confident', vi: 'tự tin' }]
      },
      {
        id: 'wr-1', level: 'A2', genre: 'Email công việc', unitCode: 'Unit 4', status: 'Đã xuất bản',
        title: 'Viết email xin nghỉ phép & bàn giao (50–80 từ)',
        instruction: 'Viết một email ngắn (tối thiểu 50 từ) gửi quản lý để xin nghỉ phép 1 ngày vì việc gia đình, nêu rõ đầu việc đã hoàn thành và người bàn giao.',
        grammarTips: [
          { label: 'Nêu lý do lịch sự', sample: 'Dear Manager, I am writing to request one day of leave tomorrow because I have an urgent family matter.' },
          { label: 'Hiện tại hoàn thành', sample: 'I have already finished my weekly report and sent the invoice to our client this morning.' },
          { label: 'Cam kết bàn giao', sample: 'My colleague Linh will handle urgent messages while I am away, and I will meet all deadlines on Friday. Thank you for your understanding.' }
        ],
        vocabTips: [{ w: 'request', vi: 'đề nghị' }, { w: 'leave', vi: 'nghỉ phép' }, { w: 'colleague', vi: 'đồng nghiệp' }, { w: 'deadline', vi: 'hạn chót' }, { w: 'feedback', vi: 'phản hồi' }]
      },
      {
        id: 'wr-2', level: 'B1', genre: 'Báo cáo tuần', unitCode: 'Unit 5', status: 'Đã xuất bản',
        title: 'Báo cáo tiến độ tuần & cam kết (50–100 từ)',
        instruction: 'Viết đoạn báo cáo ngắn (tối thiểu 50 từ) tổng kết những việc nhóm bạn đã hoàn thành trong tuần và kế hoạch hoàn tất trước thứ Sáu.',
        grammarTips: [
          { label: 'Mở đầu báo cáo', sample: 'This week, our team has reached two important milestones on the LinguaGo release and prepared the updated project proposal.' },
          { label: 'Nêu việc còn lại & cam kết', sample: 'However, we have not received the final feedback from the client yet. If they approve the draft tomorrow morning, we will finalize the schedule before Friday afternoon.' }
        ],
        vocabTips: [{ w: 'milestone', vi: 'cột mốc' }, { w: 'proposal', vi: 'bản đề xuất' }, { w: 'negotiate', vi: 'đàm phán' }, { w: 'schedule', vi: 'lịch trình' }, { w: 'achievement', vi: 'thành tựu' }]
      },
      {
        id: 'wr-b2', level: 'B2', genre: 'Báo cáo phân tích', unitCode: 'Unit 6', status: 'Đã xuất bản',
        title: 'Đánh giá hiệu năng & đề xuất cải tiến (60–120 từ)',
        instruction: 'Viết đoạn tóm tắt chuyên môn (tối thiểu 50 từ) trình bày kết quả đánh giá hiệu năng sản phẩm quý vừa qua và 2 ưu tiên cải tiến cho quý tới.',
        grammarTips: [
          { label: 'Câu bị động trang trọng', sample: 'Over the past quarter, the core web platform has been evaluated across desktop and mobile devices by our engineering team.' },
          { label: 'Đề xuất ưu tiên quý tới', sample: 'Detailed findings have been shared with stakeholders to reduce latency and improve measurable user retention in the upcoming release.' }
        ],
        vocabTips: [{ w: 'evaluate', vi: 'đánh giá' }, { w: 'architecture', vi: 'kiến trúc' }, { w: 'latency', vi: 'độ trễ' }, { w: 'scalable', vi: 'mở rộng tốt' }, { w: 'stakeholders', vi: 'bên liên quan' }]
      }
    ],

    dictationItems: [
      { id: 'd-a1-1', level: 'A1', topic: 'Chào hỏi', text: 'Let me introduce myself to the team.', vi: 'Để tôi tự giới thiệu bản thân với cả nhóm.' },
      { id: 'd-a1-2', level: 'A1', topic: 'Thói quen', text: 'My morning routine starts with a cup of tea.', vi: 'Thói quen sáng của tôi bắt đầu bằng một tách trà.' },
      { id: 'd1', level: 'A2', topic: 'Báo cáo tuần', text: 'I have already finished my weekly report.', vi: 'Tôi đã hoàn thành báo cáo tuần của mình rồi.' },
      { id: 'd2', level: 'A2', topic: 'Khách hàng', text: 'She sent the invoice to her client this morning.', vi: 'Cô ấy đã gửi hóa đơn cho khách hàng sáng nay.' },
      { id: 'd3', level: 'A2', topic: 'Hạn chót', text: 'We must meet the deadline before Friday.', vi: 'Chúng ta phải kịp hạn chót trước thứ Sáu.' },
      { id: 'd4', level: 'A2', topic: 'Phản hồi', text: 'Have you received the final feedback yet?', vi: 'Bạn đã nhận được phản hồi cuối cùng chưa?' },
      { id: 'd5', level: 'A2', topic: 'Thuyết trình', text: 'She feels confident when presenting to the team.', vi: 'Cô ấy cảm thấy tự tin khi thuyết trình trước nhóm.' },
      { id: 'd-b1-1', level: 'B1', topic: 'Đàm phán', text: 'We will negotiate the new contract next week.', vi: 'Chúng tôi sẽ đàm phán hợp đồng mới vào tuần tới.' },
      { id: 'd-b2-1', level: 'B2', topic: 'Hiệu năng', text: 'The core platform has been evaluated across devices.', vi: 'Nền tảng cốt lõi đã được đánh giá trên nhiều thiết bị.' }
    ],

    // 8 Curated Listening Units (2 per CEFR level A1–B2, 4 options A-D, evidenceSegIdx, transcript hidden by default per FR-04/UC-19)
    listeningUnits: [
      {
        id: 'lu-a1-1', level: 'A1', unitId: 'u1', partNo: 1, status: 'Đã xuất bản',
        title: 'Phần 1 · Tự giới thiệu trong lớp mới (Unit 1)',
        instruction: 'Nghe đoạn hội thoại ngắn giữa An và giáo viên, sau đó chọn 1 đáp án đúng nhất (A–D) cho mỗi câu hỏi.',
        durationSec: 32,
        segments: [
          { speaker: 'Teacher', en: 'Good morning! Welcome to the A1 English class. Could you introduce yourself?', vi: 'Chào buổi sáng! Chào mừng em đến lớp Tiếng Anh A1. Em giới thiệu bản thân nhé?' },
          { speaker: 'An', en: 'Hello everyone! My name is An, and I am a first-year computer science student.', vi: 'Xin chào mọi người! Mình tên An, sinh viên năm nhất ngành khoa học máy tính.' },
          { speaker: 'Teacher', en: 'Nice to meet you, An. How do you usually practice English every day?', vi: 'Rất vui được gặp An. Em thường luyện tiếng Anh mỗi ngày như thế nào?' },
          { speaker: 'An', en: 'My routine is simple: I review flashcards for fifteen minutes every evening at eight.', vi: 'Thói quen của em đơn giản thôi: em ôn flashcard 15 phút mỗi tối lúc 8 giờ.' }
        ],
        questions: [
          { id: 'luq-a1-1', q: 'An hiện đang học ngành gì?', opts: ['Khoa học máy tính', 'Quản trị kinh doanh', 'Ngôn ngữ Nhật', 'Kế toán tài chính'], ans: 0, exp: 'An nói: "I am a first-year computer science student."', evidenceSegIdx: 1 },
          { id: 'luq-a1-2', q: 'Mỗi tối An ôn Flashcard trong bao lâu?', opts: ['5 phút', '10 phút', '15 phút', '30 phút'], ans: 2, exp: 'An nêu rõ: "I review flashcards for fifteen minutes every evening."', evidenceSegIdx: 3 },
          { id: 'luq-a1-3', q: 'An thường ôn từ vựng vào khung giờ nào?', opts: ['6 giờ sáng', '12 giờ trưa', '8 giờ tối', '10 giờ tối'], ans: 2, exp: 'Câu cuối nhắc rõ "every evening at eight" (8 giờ tối).', evidenceSegIdx: 3 }
        ]
      },
      {
        id: 'lu-a1-2', level: 'A1', unitId: 'u2', partNo: 2, status: 'Đã xuất bản',
        title: 'Phần 2 · Gọi đồ uống & Hỏi biên lai (Unit 2)',
        instruction: 'Nghe đoạn đối thoại tại quán cà phê gần trường và chọn đáp án đúng (A–D).',
        durationSec: 30,
        segments: [
          { speaker: 'Barista', en: 'Good morning! What can I get for you today?', vi: 'Chào buổi sáng! Hôm nay bạn muốn gọi gì ạ?' },
          { speaker: 'Customer', en: 'Hi, can I have an iced latte with less ice, please?', vi: 'Chào bạn, cho mình một ly latte đá ít đá nhé.' },
          { speaker: 'Barista', en: 'Sure! That will be three dollars. Would you like the receipt?', vi: 'Vâng ạ! Tổng cộng hết 3 đô. Bạn có lấy biên lai không?' },
          { speaker: 'Customer', en: 'Yes, please. I will pay by card.', vi: 'Có, cho mình xin nhé. Mình thanh toán bằng thẻ.' }
        ],
        questions: [
          { id: 'luq-a1-4', q: 'Khách hàng đã gọi loại đồ uống nào?', opts: ['Latte đá ít đá', 'Trà xanh nóng', 'Cà phê đen không đường', 'Nước cam ép'], ans: 0, exp: 'Khách hàng nói: "can I have an iced latte with less ice, please?"', evidenceSegIdx: 1 },
          { id: 'luq-a1-5', q: 'Giá ly đồ uống là bao nhiêu?', opts: ['2 đô la', '3 đô la', '4 đô la', '5 đô la'], ans: 1, exp: 'Nhân viên báo giá: "That will be three dollars."', evidenceSegIdx: 2 },
          { id: 'luq-a1-6', q: 'Khách hàng chọn phương thức thanh toán nào?', opts: ['Tiền mặt', 'Chuyển khoản ngân hàng', 'Thanh toán bằng thẻ', 'Điểm tích lũy'], ans: 2, exp: 'Khách hàng trả lời: "I will pay by card."', evidenceSegIdx: 3 }
        ]
      },
      {
        id: 'lu-a2-1', level: 'A2', unitId: 'u3', partNo: 1, status: 'Đã xuất bản',
        title: 'Phần 1 · Sắp xếp lịch họp đầu giờ (Unit 3)',
        instruction: 'Nghe cuộc trao đổi sắp xếp lịch làm việc giữa Linh và Minh rồi chọn đáp án đúng (A–D).',
        durationSec: 38,
        segments: [
          { speaker: 'Linh', en: 'Good morning Minh! Did you see my note about updating the project schedule?', vi: 'Chào buổi sáng Minh! Bạn thấy ghi chú của mình về việc cập nhật lịch dự án chưa?' },
          { speaker: 'Minh', en: 'Yes, I saw it. Can we have a quick meeting at 9:30 in Room 3B?', vi: 'Rồi, mình thấy rồi. Mình họp nhanh lúc 9:30 ở phòng 3B được không?' },
          { speaker: 'Linh', en: 'Room 3B is booked until ten. Let us meet in Room 2A at 9:30 instead.', vi: 'Phòng 3B có người đặt tới 10 giờ rồi. Mình họp ở phòng 2A lúc 9:30 nhé.' },
          { speaker: 'Minh', en: 'Sounds good. I will bring the printed proposal slides for everyone.', vi: 'Ổn đấy. Mình sẽ mang bản in slide đề xuất cho mọi người.' }
        ],
        questions: [
          { id: 'luq-a2-1', q: 'Mục đích chính của cuộc họp nhanh là gì?', opts: ['Cập nhật lịch trình dự án', 'Phỏng vấn nhân viên mới', 'Ký hợp đồng thuê văn phòng', 'Đặt tiệc cuối tuần'], ans: 0, exp: 'Linh mở đầu bằng: "updating the project schedule".', evidenceSegIdx: 0 },
          { id: 'luq-a2-2', q: 'Vì sao hai người KHÔNG họp ở phòng 3B?', opts: ['Phòng đang sửa điều hòa', 'Phòng đã được đặt đến 10 giờ', 'Phòng không có máy chiếu', 'Phòng quá nhỏ'], ans: 1, exp: 'Linh nói: "Room 3B is booked until ten."', evidenceSegIdx: 2 },
          { id: 'luq-a2-3', q: 'Cuối cùng cuộc họp diễn ra ở đâu và lúc mấy giờ?', opts: ['Phòng 3B lúc 10:00', 'Phòng 2A lúc 9:30', 'Phòng 2A lúc 10:30', 'Họp trực tuyến lúc 9:00'], ans: 1, exp: 'Linh chốt: "Let us meet in Room 2A at 9:30 instead."', evidenceSegIdx: 2 }
        ]
      },
      {
        id: 'lu-a2-2', level: 'A2', unitId: 'u4', partNo: 2, status: 'Đã xuất bản',
        title: 'Phần 2 · Báo cáo tiến độ & Phản hồi khách hàng (Unit 4)',
        instruction: 'Nghe đoạn trao đổi giữa Anna và Minh về tiến độ dự án trước hạn chót và chọn đáp án đúng (A–D).',
        durationSec: 42,
        segments: [
          { speaker: 'Anna', en: 'Hi Minh, have you finished the project proposal for our client yet?', vi: 'Chào Minh, bạn làm xong bản đề xuất dự án cho khách hàng chưa?' },
          { speaker: 'Minh', en: 'Yes, I have already finished the proposal and sent the monthly invoice this morning.', vi: 'Rồi, mình đã hoàn thành bản đề xuất và gửi hóa đơn tháng sáng nay rồi.' },
          { speaker: 'Anna', en: 'Great job! What about the final budget sheet?', vi: 'Làm tốt lắm! Còn bảng ngân sách cuối thì sao?' },
          { speaker: 'Minh', en: 'I have not updated the budget sheet yet because I am still waiting for feedback from the finance team.', vi: 'Mình vẫn chưa cập nhật bảng ngân sách vì còn đang chờ góp ý từ bộ phận tài chính.' },
          { speaker: 'Anna', en: 'No problem. Once they reply, we will meet the deadline before Friday afternoon.', vi: 'Không sao. Ngay khi họ phản hồi, ta sẽ kịp hạn chót trước chiều thứ Sáu.' }
        ],
        questions: [
          { id: 'luq-a2-4', q: 'Sáng nay Minh ĐÃ hoàn thành những đầu việc nào?', opts: ['Hoàn thành bản đề xuất và gửi hóa đơn', 'Cập nhật xong bảng ngân sách cuối', 'Nhận phản hồi từ bộ phận tài chính', 'Họp tổng kết vào chiều thứ Sáu'], ans: 0, exp: 'Minh nói: "I have already finished the proposal and sent the monthly invoice this morning."', evidenceSegIdx: 1 },
          { id: 'luq-a2-5', q: 'Vì sao Minh chưa cập nhật xong bảng ngân sách?', opts: ['Vì thiếu dữ liệu khách hàng', 'Vì đang chờ góp ý từ bộ phận tài chính', 'Vì quên mật khẩu hệ thống', 'Vì bận đi công tác'], ans: 1, exp: 'Minh giải thích: "still waiting for feedback from the finance team."', evidenceSegIdx: 3 },
          { id: 'luq-a2-6', q: 'Hạn chót (deadline) của nhóm là khi nào?', opts: ['Chiều thứ Tư', 'Sáng thứ Năm', 'Trước chiều thứ Sáu', 'Sáng thứ Hai tuần sau'], ans: 2, exp: 'Anna nêu rõ: "meet the deadline before Friday afternoon."', evidenceSegIdx: 4 }
        ]
      },
      {
        id: 'lu-b1-1', level: 'B1', unitId: 'u5', partNo: 1, status: 'Đã xuất bản',
        title: 'Phần 1 · Thống nhất cột mốc & Đàm phán (Unit 5)',
        instruction: 'Nghe cuộc thảo luận giữa trưởng nhóm và lập trình viên về cột mốc phát hành quý rồi chọn đáp án đúng (A–D).',
        durationSec: 40,
        segments: [
          { speaker: 'Lead', en: 'If we finish testing before Thursday, we will reach our quarterly milestone on schedule.', vi: 'Nếu ta kiểm thử xong trước thứ Năm, ta sẽ đạt cột mốc quý đúng kế hoạch.' },
          { speaker: 'Dev', en: 'Good news! I have already evaluated the mobile screen layout and fixed the navigation bug.', vi: 'Tin vui đây! Mình đã đánh giá bố cục màn hình di động và sửa xong lỗi điều hướng rồi.' },
          { speaker: 'Lead', en: 'Awesome. Next week, we will negotiate the two-year partnership contract with our client.', vi: 'Tuyệt vời. Tuần tới ta sẽ đàm phán hợp đồng hợp tác 2 năm với khách hàng.' },
          { speaker: 'Dev', en: 'I will prepare a clean live demo so everyone feels confident during the pitch.', vi: 'Mình sẽ chuẩn bị bản demo chạy mượt để cả nhóm tự tin trong buổi thuyết trình.' }
        ],
        questions: [
          { id: 'luq-b1-1', q: 'Nhóm cần hoàn tất kiểm thử trước ngày nào để đạt cột mốc đúng hạn?', opts: ['Thứ Hai', 'Thứ Ba', 'Thứ Năm', 'Chủ Nhật'], ans: 2, exp: 'Trưởng nhóm nói: "If we finish testing before Thursday".', evidenceSegIdx: 0 },
          { id: 'luq-b1-2', q: 'Lập trình viên vừa khắc phục xong lỗi gì?', opts: ['Lỗi thanh toán', 'Lỗi điều hướng trên màn hình di động', 'Lỗi máy chủ cơ sở dữ liệu', 'Lỗi xuất tệp âm thanh'], ans: 1, exp: 'Dev nói: "evaluated the mobile screen layout and fixed the navigation bug."', evidenceSegIdx: 1 },
          { id: 'luq-b1-3', q: 'Kế hoạch vào tuần tới của nhóm là gì?', opts: ['Đàm phán hợp đồng hợp tác 2 năm', 'Tuyển thêm 3 thiết kế viên', 'Chuyển văn phòng mới', 'Nghỉ phép toàn bộ nhóm'], ans: 0, exp: 'Trưởng nhóm nêu: "negotiate the two-year partnership contract with our client."', evidenceSegIdx: 2 }
        ]
      },
      {
        id: 'lu-b1-2', level: 'B1', unitId: 'u5', partNo: 2, status: 'Đã xuất bản',
        title: 'Phần 2 · Xác nhận lịch trình công tác (Unit 5)',
        instruction: 'Nghe thông báo chuẩn bị chuyến công tác Singapore và chọn đáp án đúng (A–D).',
        durationSec: 36,
        segments: [
          { speaker: 'Coordinator', en: 'Please check the updated travel itinerary which I emailed ten minutes ago.', vi: 'Mọi người kiểm tra lịch trình công tác cập nhật mình vừa gửi email 10 phút trước nhé.' },
          { speaker: 'Engineer', en: 'I got it. Is the prototype workshop still on Tuesday morning?', vi: 'Mình nhận được rồi. Buổi trình bày bản mẫu vẫn diễn ra sáng thứ Ba chứ?' },
          { speaker: 'Coordinator', en: 'Yes, at 9:30 AM. Remember to bring the adapter that works with Singapore sockets.', vi: 'Đúng rồi, lúc 9:30 sáng. Nhớ mang đầu chuyển ổ cắm dùng được ở Singapore nhé.' }
        ],
        questions: [
          { id: 'luq-b1-4', q: 'Lịch trình công tác cập nhật đã được gửi qua kênh nào?', opts: ['Tin nhắn SMS', 'Email cách đây 10 phút', 'Gọi điện thoại trực tiếp', 'Bảng thông báo văn phòng'], ans: 1, exp: 'Điều phối viên nói: "which I emailed ten minutes ago".', evidenceSegIdx: 0 },
          { id: 'luq-b1-5', q: 'Buổi trình bày bản mẫu diễn ra vào thời gian nào?', opts: ['Sáng thứ Hai lúc 8:00', 'Sáng thứ Ba lúc 9:30', 'Chiều thứ Tư lúc 14:00', 'Sáng thứ Năm lúc 10:00'], ans: 1, exp: 'Xác nhận: "Tuesday morning ... at 9:30 AM."', evidenceSegIdx: 2 },
          { id: 'luq-b1-6', q: 'Người điều phối nhắc kỹ sư mang theo vật dụng gì?', opts: ['Máy chiếu mini', 'Đầu chuyển ổ cắm phù hợp Singapore', 'Hợp đồng bản cứng', 'Thẻ nhân viên cũ'], ans: 1, exp: 'Câu cuối nhắc: "bring the adapter that works with Singapore sockets."', evidenceSegIdx: 2 }
        ]
      },
      {
        id: 'lu-b2-1', level: 'B2', unitId: 'u6', partNo: 1, status: 'Đã xuất bản',
        title: 'Phần 1 · Đánh giá hiệu năng hệ thống (Unit 6)',
        instruction: 'Nghe phần trình bày báo cáo kỹ thuật quý và chọn đáp án đúng nhất (A–D).',
        durationSec: 44,
        segments: [
          { speaker: 'Architect', en: 'Over the past quarter, the core web platform has been evaluated across desktop and mobile networks.', vi: 'Trong quý vừa qua, nền tảng web cốt lõi đã được đánh giá trên cả mạng máy tính và di động.' },
          { speaker: 'Architect', en: 'Despite a fifty-percent surge in concurrent learners, page load latency dropped by forty percent.', vi: 'Mặc dù lượng người học đồng thời tăng 50%, độ trễ tải trang vẫn giảm tới 40%.' },
          { speaker: 'Manager', en: 'What contributed most to that performance gain?', vi: 'Yếu tố nào đóng góp lớn nhất cho mức cải thiện hiệu năng đó?' },
          { speaker: 'Architect', en: 'Client data caching was simplified, and static assets have been optimized for 4G connections.', vi: 'Bộ đệm dữ liệu phía khách đã được tinh gọn, và tài nguyên tĩnh đã tối ưu cho mạng 4G.' }
        ],
        questions: [
          { id: 'luq-b2-1', q: 'Độ trễ tải trang (latency) đã thay đổi ra sao trong quý vừa qua?', opts: ['Tăng thêm 50%', 'Giảm 40%', 'Không thay đổi', 'Chỉ giảm trên máy tính'], ans: 1, exp: 'Kiến trúc sư nêu: "page load latency dropped by forty percent."', evidenceSegIdx: 1 },
          { id: 'luq-b2-2', q: 'Lượng người học truy cập đồng thời tăng bao nhiêu phần trăm?', opts: ['20%', '30%', '50%', '80%'], ans: 2, exp: 'Câu 2 ghi rõ: "Despite a fifty-percent surge in concurrent learners".', evidenceSegIdx: 1 },
          { id: 'luq-b2-3', q: 'Giải pháp nào giúp tối ưu tốc độ trên mạng 4G?', opts: ['Tinh gọn bộ đệm dữ liệu & tối ưu tài nguyên tĩnh', 'Giới hạn số lượng khóa học', 'Bỏ chế độ giao diện tối', 'Tắt tính năng âm thanh'], ans: 0, exp: 'Câu cuối nêu: "Client data caching was simplified, and static assets have been optimized".', evidenceSegIdx: 3 }
        ]
      },
      {
        id: 'lu-b2-2', level: 'B2', unitId: 'u6', partNo: 2, status: 'Đã xuất bản',
        title: 'Phần 2 · Mở rộng đa ngôn ngữ & Bảo mật (Unit 6)',
        instruction: 'Nghe cuộc họp kiến trúc sản phẩm về khả năng mở rộng và bảo mật dữ liệu, chọn đáp án đúng (A–D).',
        durationSec: 42,
        segments: [
          { speaker: 'PM', en: 'How easily can we launch Japanese and Korean courses next semester?', vi: 'Học kỳ tới chúng ta mở thêm khóa tiếng Nhật và tiếng Hàn có thuận tiện không?' },
          { speaker: 'Lead', en: 'All language content has been decoupled from core code, so adding a new space requires zero logic rewrites.', vi: 'Toàn bộ nội dung ngôn ngữ đã được tách rời khỏi mã lõi, nên thêm không gian mới không cần viết lại logic.' },
          { speaker: 'PM', en: 'And how is learner speaking audio handled for privacy compliance?', vi: 'Còn âm thanh luyện nói của học viên được xử lý thế nào để tuân thủ quyền riêng tư?' },
          { speaker: 'Lead', en: 'Audio is processed strictly in memory for pronunciation scoring and is never stored on disk.', vi: 'Âm thanh chỉ xử lý tạm thời trong bộ nhớ để chấm phát âm và không bao giờ lưu trữ trên ổ đĩa.' }
        ],
        questions: [
          { id: 'luq-b2-4', q: 'Vì sao việc mở thêm khóa tiếng Nhật/Hàn không cần viết lại logic?', opts: ['Nội dung ngôn ngữ đã được tách khỏi mã lõi', 'Dùng chung 1 kho từ vựng duy nhất', 'Bỏ qua phần kiểm tra đầu ra', 'Chỉ chạy trên máy tính'], ans: 0, exp: 'Lead giải thích: "All language content has been decoupled from core code".', evidenceSegIdx: 1 },
          { id: 'luq-b2-5', q: 'Âm thanh luyện nói của người học được xử lý bảo mật ra sao?', opts: ['Lưu vĩnh viễn trên máy chủ', 'Chỉ xử lý tạm để chấm điểm, không lưu trữ', 'Gửi công khai lên diễn đàn', 'Lưu 30 ngày trong bản báo cáo PDF'], ans: 1, exp: 'Lead khẳng định: "processed strictly in memory for pronunciation scoring and is never stored".', evidenceSegIdx: 3 },
          { id: 'luq-b2-6', q: 'Hai ngôn ngữ dự kiến mở rộng tiếp theo là gì?', opts: ['Tiếng Pháp và Đức', 'Tiếng Nhật và Hàn', 'Tiếng Tây Ban Nha và Ý', 'Tiếng Nga và Thái'], ans: 1, exp: 'PM hỏi ngay câu đầu: "launch Japanese and Korean courses".', evidenceSegIdx: 0 }
        ]
      }
    ],

    speakingSentences: [
      { id: 'sp-a1-1', level: 'A1', topic: 'Giới thiệu', text: 'Let me introduce myself to the team.', ipa: '/let miː ˌɪntrəˈdjuːs maɪˈself tuː ðə tiːm/', vi: 'Để tôi tự giới thiệu bản thân với cả nhóm.' },
      { id: 'sp1', level: 'A2', topic: 'Báo cáo tuần', text: 'I have already finished my weekly report.', ipa: '/aɪ hæv ɔːlˈredi ˈfɪnɪʃt maɪ ˈwiːkli rɪˈpɔːrt/', vi: 'Tôi đã hoàn thành báo cáo tuần của mình rồi.' },
      { id: 'sp2', level: 'A2', topic: 'Hạn chót', text: 'We will meet the deadline tomorrow afternoon.', ipa: '/wiː wɪl miːt ðə ˈdedlaɪn təˈmɒrəʊ ˌɑːftəˈnuːn/', vi: 'Chúng tôi sẽ kịp hạn chót vào chiều mai.' },
      { id: 'sp3', level: 'A2', topic: 'Hóa đơn', text: 'Have you sent the invoice to the client yet?', ipa: '/hæv juː sent ði ˈɪnvɔɪs tuː ðə ˈklaɪənt jet/', vi: 'Bạn đã gửi hóa đơn cho khách hàng chưa?' },
      { id: 'sp-b1-1', level: 'B1', topic: 'Đề xuất', text: 'If we finish early, we will review the proposal together.', ipa: '/ɪf wiː ˈfɪnɪʃ ˈɜːrli wiː wɪl rɪˈvjuː ðə prəˈpəʊzl təˈɡeðər/', vi: 'Nếu xong sớm, chúng ta sẽ rà lại bản đề xuất cùng nhau.' },
      { id: 'sp-b2-1', level: 'B2', topic: 'Đánh giá', text: 'The final report has been evaluated by the engineering team.', ipa: '/ðə ˈfaɪnl rɪˈpɔːrt hæz biːn ɪˈvæljueɪtɪd baɪ ði ˌendʒɪˈnɪərɪŋ tiːm/', vi: 'Báo cáo cuối cùng đã được đội kỹ thuật đánh giá.' }
    ],

    roleplayScenarios: [
      {
        id: 'rp1', level: 'A2', duration: '3 phút', title: 'Họp nhóm công việc', userRole: 'Thành viên nhóm', partnerRole: 'Trưởng nhóm',
        goal: 'Báo cáo việc đã xong và hỏi góp ý cho bản đề xuất.',
        turns: [
          { partner: 'Good morning! Have you finished the weekly report yet?', ipa: '/ɡʊd ˈmɔːrnɪŋ! hæv juː ˈfɪnɪʃt ðə ˈwiːkli rɪˈpɔːrt jet?/', vi: 'Chào buổi sáng! Bạn đã hoàn thành báo cáo tuần chưa?', keywords: ['finished', 'report', 'done', 'yet', 'will'], suggestions: ['Yes, I have already finished the weekly report.', 'Not yet, I will finish it before 3 PM.'] },
          { partner: 'Great! Could you also share the project proposal for feedback?', ipa: '/ɡreɪt! kʊd juː ˈɔːlsəʊ ʃeər ðə ˈprɒdʒekt prəˈpəʊzl fɔːr ˈfiːdbæk?/', vi: 'Tuyệt! Bạn chia sẻ thêm bản đề xuất dự án để góp ý nhé?', keywords: ['sent', 'proposal', 'email', 'share', 'upload', 'sure'], suggestions: ['Sure, I have just sent the proposal to your email.', 'Of course, I will upload it right now.'] }
        ]
      },
      {
        id: 'rp2', level: 'A1', duration: '3 phút', title: 'Gọi món tại quán cà phê', userRole: 'Khách hàng', partnerRole: 'Nhân viên pha chế',
        goal: 'Gọi 1 đồ uống, hỏi giá và yêu cầu ít đá.',
        turns: [
          { partner: 'Good morning! What can I get for you today?', ipa: '/ɡʊd ˈmɔːrnɪŋ! wɒt kæn aɪ ɡet fɔːr juː təˈdeɪ?/', vi: 'Chào buổi sáng! Hôm nay bạn muốn gọi gì ạ?', keywords: ['latte', 'tea', 'coffee', 'ice', 'please', 'like'], suggestions: ['Can I have an iced latte with less ice, please?', "I'd like a cup of green tea, please."] },
          { partner: 'Sure! Anything else for you?', ipa: '/ʃʊər! ˈeniθɪŋ els fɔːr juː?/', vi: 'Dạ vâng! Bạn có muốn gọi thêm gì không ạ?', keywords: ['thank', 'much', 'just', 'no', 'please'], suggestions: ['No, thank you. How much is it?', 'Just that, please.'] }
        ]
      }
    ],

    questions: [
      { id: 'q-a1-1', level: 'A1', skill: 'Ngữ pháp', type: 'Trắc nghiệm', q: 'She _____ English for 15 minutes every evening.', opts: ['practices', 'practice', 'practicing', 'practiced'], ans: 0, exp: 'Chủ ngữ She (ngôi 3 số ít) + thói quen every evening → chia Hiện tại đơn thêm -s (practices).', status: 'Đã xuất bản' },
      { id: 'q-a1-2', level: 'A1', skill: 'Từ vựng', type: 'Trắc nghiệm', q: 'Let me _____ myself to the new class.', opts: ['introduce', 'invoice', 'deadline', 'negotiate'], ans: 0, exp: 'introduce myself: tự giới thiệu bản thân.', status: 'Đã xuất bản' },
      { id: 'q-a1-3', level: 'A1', skill: 'Từ vựng', type: 'Trắc nghiệm', q: 'My morning _____ starts at 6:30 with a cup of tea.', opts: ['routine', 'proposal', 'feedback', 'milestone'], ans: 0, exp: 'morning routine: thói quen buổi sáng.', status: 'Đã xuất bản' },
      { id: 'q-a1-4', level: 'A1', skill: 'Nghe hiểu', type: 'Trắc nghiệm', audioText: 'Can I have an iced latte with less ice, please?', q: '(Nghe câu) Người nói yêu cầu điều gì với ly đồ uống?', opts: ['Ít đá (less ice)', 'Không đường', 'Thêm sữa nóng', 'Cỡ lớn nhất'], ans: 0, exp: 'Câu nghe có cụm "with less ice, please" (ít đá).', status: 'Đã xuất bản' },
      { id: 'q1', level: 'A2', skill: 'Ngữ pháp', type: 'Trắc nghiệm', q: 'She _____ her weekly report already.', opts: ['has finished', 'have finished', 'finished', 'is finishing'], ans: 0, exp: 'Chủ ngữ ngôi 3 số ít + already → Hiện tại hoàn thành (has finished).', status: 'Đã xuất bản' },
      { id: 'q2', level: 'A2', skill: 'Ngữ pháp', type: 'Trắc nghiệm', q: 'We have worked at this software company _____ 2022.', opts: ['for', 'since', 'at', 'from'], ans: 1, exp: '2022 là mốc thời gian cụ thể nên dùng since.', status: 'Đã xuất bản' },
      { id: 'q3', level: 'A2', skill: 'Từ vựng', type: 'Trắc nghiệm', q: 'We must finish the slides today to meet the _____.', opts: ['invoice', 'deadline', 'colleague', 'polite'], ans: 1, exp: 'Cụm từ cố định: meet the deadline (kịp hạn chót).', status: 'Đã xuất bản' },
      { id: 'q4', level: 'A2', skill: 'Ngữ pháp', type: 'Trắc nghiệm', q: "They haven't received the final feedback _____.", opts: ['already', 'just', 'yet', 'since'], ans: 2, exp: 'Trong câu phủ định Hiện tại hoàn thành dùng "yet" ở cuối câu.', status: 'Đã xuất bản' },
      { id: 'q5', level: 'A2', skill: 'Từ vựng', type: 'Trắc nghiệm', q: 'She feels _____ when presenting her proposal to the team.', opts: ['confident', 'schedule', 'introduce', 'negotiate'], ans: 0, exp: 'feel + adjective → feel confident (cảm thấy tự tin).', status: 'Đã xuất bản' },
      { id: 'q6', level: 'A2', skill: 'Ngữ pháp', type: 'Trắc nghiệm', q: '_____ you ever presented a project in English?', opts: ['Did', 'Do', 'Have', 'Has'], ans: 2, exp: 'Hỏi về trải nghiệm (ever + V3/ed) với chủ ngữ you → Have.', status: 'Đã xuất bản' },
      { id: 'q-rd-1', level: 'A2', skill: 'Đọc hiểu', type: 'Trắc nghiệm', q: 'Đọc đoạn: "Linh joined a quick meeting with her colleague at 9:30 to update the schedule." — Mục đích cuộc họp là gì?', opts: ['Cập nhật lịch trình dự án', 'Phỏng vấn nhân sự mới', 'Thanh toán hóa đơn', 'Đặt bàn ăn trưa'], ans: 0, exp: 'Cụm "to update the schedule" nêu rõ mục đích là cập nhật lịch trình.', status: 'Đã xuất bản' },
      { id: 'q-ls-1', level: 'A2', skill: 'Nghe hiểu', type: 'Trắc nghiệm', audioText: 'I have already sent the proposal, but I am still waiting for feedback from the finance team.', q: '(Nghe câu) Người nói vẫn đang chờ điều gì?', opts: ['Phản hồi từ bộ phận tài chính', 'Bản đề xuất từ khách hàng', 'Hóa đơn hàng tháng', 'Lịch họp tuần sau'], ans: 0, exp: 'Câu nghe nêu: "waiting for feedback from the finance team".', status: 'Đã xuất bản' },
      { id: 'q-b1-1', level: 'B1', skill: 'Ngữ pháp', type: 'Trắc nghiệm', q: 'If we _____ early, we will review the proposal together.', opts: ['finish', 'will finish', 'finished', 'finishing'], ans: 0, exp: 'Câu điều kiện loại 1: mệnh đề If chia Hiện tại đơn (finish).', status: 'Đã xuất bản' },
      { id: 'q-b1-2', level: 'B1', skill: 'Từ vựng', type: 'Trắc nghiệm', q: 'Our team reached a major _____ ahead of schedule.', opts: ['milestone', 'routine', 'polite', 'invoice'], ans: 0, exp: 'reach a milestone: đạt được một cột mốc quan trọng.', status: 'Đã xuất bản' },
      { id: 'q-b1-3', level: 'B1', skill: 'Đọc hiểu', type: 'Trắc nghiệm', q: 'Đọc đoạn: "If we reach this milestone on time, the client will extend the partnership for two more years." — Điều kiện để gia hạn hợp tác là gì?', opts: ['Đạt cột mốc đúng hạn', 'Giảm 20% chi phí', 'Đổi nhóm kỹ thuật', 'Hủy bản đề xuất cũ'], ans: 0, exp: 'Mệnh đề If nêu rõ điều kiện là "reach this milestone on time".', status: 'Đã xuất bản' },
      { id: 'q-b2-1', level: 'B2', skill: 'Ngữ pháp', type: 'Trắc nghiệm', q: 'The system architecture _____ evaluated by the team.', opts: ['has been', 'have been', 'is been', 'was being'], ans: 0, exp: 'Bị động Hiện tại hoàn thành với chủ ngữ số ít: has been + V3/ed.', status: 'Đã xuất bản' },
      { id: 'q-b2-2', level: 'B2', skill: 'Từ vựng', type: 'Trắc nghiệm', q: 'Engineers _____ performance metrics at the end of each quarter.', opts: ['evaluate', 'introduce', 'polite', 'routine'], ans: 0, exp: 'evaluate performance metrics: đánh giá các chỉ số hiệu năng.', status: 'Đã xuất bản' },
      { id: 'q-b2-3', level: 'B2', skill: 'Đọc hiểu', type: 'Trắc nghiệm', q: 'Đọc đoạn: "Engineers reduced page load latency significantly after simplifying the client data architecture." — Kết quả sau khi tinh gọn kiến trúc là gì?', opts: ['Giảm đáng kể độ trễ tải trang', 'Tăng dung lượng ổ cứng', 'Thay đổi màu sắc giao diện', 'Cắt giảm nhân sự'], ans: 0, exp: '"reduced page load latency significantly" nghĩa là giảm đáng kể độ trễ tải trang.', status: 'Đã xuất bản' },
      { id: 'q-draft-1', level: 'B2', skill: 'Từ vựng', type: 'Trắc nghiệm', q: 'The board conducted a _____ study before launching.', opts: ['feasibility', 'routine', 'deadline', 'colleague'], ans: 0, exp: 'feasibility study: nghiên cứu tính khả thi.', status: 'Bản nháp' }
    ],

    customReadings: [],
    customWritingPrompts: [],

    progress: {
      lessons: {
        'l-1-1': { status: 'completed', completedSkills: ['vocab', 'grammar'] },
        'l-1-2': { status: 'completed', completedSkills: ['listen-speak'] },
        'l-2-1': { status: 'completed', completedSkills: ['grammar'] },
        'l-2-2': { status: 'completed', completedSkills: ['reading'] },
        'l-3-1': { status: 'completed', completedSkills: ['vocab'] },
        'l-3-2': { status: 'completed', completedSkills: ['reading'] },
        'l-4-1': { status: 'completed', completedSkills: ['vocab'] },
        'l-4-2': { status: 'current', completedSkills: ['vocab', 'grammar'] },
      },
      checkpoints: {
        'cp-u1': { passed: true, bestScore: 9.0 },
        'cp-u2': { passed: true, bestScore: 8.5 },
        'cp-u3': { passed: true, bestScore: 8.0 },
      },
      // Ground-truth exercise results (100% real computed 4-skill metrics, zero hardcoded 65/60/72/64%!)
      exerciseResults: {
        'lu-lu-a1-1': { scorePct: 100, updatedAt: '18/12/2026 20:10' },
        'read-rd-a1': { scorePct: 100, updatedAt: '18/12/2026 20:25' },
        'read-rd-2': { scorePct: 100, updatedAt: '19/12/2026 09:40' },
        'rp-rp2': { scorePct: 100, updatedAt: '18/12/2026 20:35' },
      },
      completedExercises: {
        'lu-lu-a1-1': true,
        'read-rd-a1': true,
        'read-rd-2': true,
        'rp-rp2': true,
      },
      writingDrafts: {},
      writingAiReviews: {},
      quizDrafts: {},
      lastListenMode: 'unit',
      lastGrammarLessonId: 'gl-a2-4',
      weeklyMin: [10, 15, 12, 15, 14, 15, 10],
      monthlyWeeks: [68, 82, 91],
      history: [
        { id: 'h1', type: 'Kiểm tra', examCategory: 'unit_checkpoint', testId: 'unit-u3', title: 'Kiểm tra tổng hợp Unit 3 (A2)', scoreNum: 8.0, score: '8.0 / 10', grade: 'Giỏi', tone: 'success', date: 'Hôm qua' }
      ]
    },

    auditLog: [
      { id: 'log1', actor: 'admin@linguago.vn', action: 'Xuất bản Bài 4.2 · Thì hiện tại hoàn thành trong công việc', time: '19/12/2026 09:15', traceCode: 'FR-08' }
    ]
  }
};
