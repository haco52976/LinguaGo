import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';
import type { LanguageSpace } from '@/types/linguago';
import { getUnitProgress } from '@/utils/learningUtils';
import {
  GRADE_LABEL,
  cefrPillClass,
  scoreTone,
  type ExamBriefingTarget,
  type PgHistoryItem,
  type PgTestItem,
} from './assessmentTypes';

interface AssessmentSubPagesProps {
  section: string;
  pub: LanguageSpace;
  pgTests: PgTestItem[];
  pgHistory: PgHistoryItem[];
  onRequestBriefing: (target: ExamBriefingTarget) => void;
  showToast: (msg: string) => void;
}

export function AssessmentSubPages({
  section,
  pub,
  pgTests,
  pgHistory,
  onRequestBriefing,
  showToast,
}: AssessmentSubPagesProps) {
  const navigate = useNavigate();

  // Filters for Mock Exams
  const [mockLevel, setMockLevel] = useState('ALL');
  const [mockType, setMockType] = useState<'ALL' | 'toeic' | 'cefr'>('ALL');
  const [mockStatus, setMockStatus] = useState<'ALL' | 'new' | 'done'>('ALL');
  const [mockQuery, setMockQuery] = useState('');

  // Filter for Skills
  const [skillLevel, setSkillLevel] = useState('ALL');

  // State for Paginated Part 5 Bank (2,258 questions)
  const [bankLevel, setBankLevel] = useState('ALL');
  const [bankSearch, setBankSearch] = useState('');
  const [bankPage, setBankPage] = useState(1);
  const [bankTotal, setBankTotal] = useState(0);
  const [bankTotalPages, setBankTotalPages] = useState(1);
  const [bankLoading, setBankLoading] = useState(false);
  const [bankItems, setBankItems] = useState<
    Array<{
      id: number;
      level: string;
      stem: string;
      explanation: string;
      options: Array<{ id: number; order: number; text: string; is_correct: boolean }>;
    }>
  >([]);
  const [bankAnswers, setBankAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    if (section !== 'part5-bank') return;
    const t = window.setTimeout(() => {
      setBankLoading(true);
      linguagoApi
        .listPgQuestions({ level: bankLevel, q: bankSearch.trim(), page: bankPage, limit: 12 })
        .then(res => {
          setBankItems(res.items);
          setBankTotal(res.pagination.total);
          setBankTotalPages(res.pagination.totalPages);
        })
        .catch(() => showToast('Không thể tải kho câu hỏi Part 5.'))
        .finally(() => setBankLoading(false));
    }, 180);
    return () => window.clearTimeout(t);
  }, [section, bankLevel, bankSearch, bankPage, showToast]);

  const SubHeader = ({ title, subtitle, badge }: { title: string; subtitle: string; badge: string }) => (
    <div className="col" style={{ gap: 12 }}>
      <div className="row between" style={{ flexWrap: 'wrap', gap: 10 }}>
        <div className="breadcrumb">
          <button onClick={() => navigate('/app/assessment')}>
            <Icon name="arrowLeft" size={14} /> Trung tâm Kiểm tra
          </button>
          <span>/</span>
          <strong>{title}</strong>
        </div>
        <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
          {(
            [
              ['units', 'Cột mốc Unit'],
              ['mock-exams', 'Đề TOEIC & CEFR'],
              ['skills', '4 Kỹ năng'],
              ['part5-bank', 'Kho Part 5'],
              ['history', 'Lịch sử'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              className={`pill-opt ${section === key ? 'active' : ''}`}
              onClick={() => navigate(`/app/assessment/${key}`)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="as-sub-banner">
        <div>
          <span className="badge primary">{badge}</span>
          <h1 style={{ fontSize: '1.46rem', margin: '6px 0 4px' }}>{title}</h1>
          <p className="muted" style={{ margin: 0, fontSize: '0.9rem' }}>{subtitle}</p>
        </div>
      </div>
    </div>
  );

  // ======================== 1. MOCK EXAMS (TOEIC + CEFR A1–B2) ========================
  if (section === 'mock-exams') {
    const localHistory = (pub.progress.history || []).filter(
      h => h.type === 'Kiểm tra' && typeof h.scoreNum === 'number'
    );
    const cefrExams = (['A1', 'A2', 'B1', 'B2'] as const).map(lv => {
      const qs = pub.questions.filter(q => q.level === lv);
      const count = qs.length || 6;
      const past = localHistory.filter(h => h.title.includes(`CEFR ${lv}`));
      const best = past.length ? Math.max(...past.map(p => p.scoreNum ?? 0)) : null;
      return {
        key: `cefr-${lv}`,
        source: 'local' as const,
        id: `cefr-${lv.toLowerCase()}`,
        kind: 'cefr' as const,
        level: lv,
        title: `Đề thi Tổng hợp trình độ CEFR ${lv}`,
        subtitle: 'Trộn đủ Từ vựng, Ngữ pháp, Đọc hiểu & Nghe hiểu',
        questionCount: count,
        durationMins: Math.max(6, Math.ceil(count * 1.2)),
        attemptsCount: past.length,
        bestScore: best,
      };
    });

    const toeicExams = pgTests.map(t => ({
      key: `pg-${t.id}`,
      source: 'pg' as const,
      id: String(t.id),
      kind: 'toeic' as const,
      level: t.level,
      title: t.title,
      subtitle: 'Bộ đề chuẩn TOEIC Part 5–6 có chấm điểm & giải thích chi tiết',
      questionCount: t.question_count,
      durationMins: t.duration_mins,
      attemptsCount: t.attempts_count,
      bestScore: t.best_score,
    }));

    const combined = [...toeicExams, ...cefrExams].filter(ex => {
      if (mockLevel !== 'ALL' && ex.level !== mockLevel) return false;
      if (mockType !== 'ALL' && ex.kind !== mockType) return false;
      if (mockStatus === 'new' && ex.attemptsCount > 0) return false;
      if (mockStatus === 'done' && (ex.bestScore === null || ex.bestScore < 6.5)) return false;
      if (mockQuery.trim() && !ex.title.toLowerCase().includes(mockQuery.trim().toLowerCase())) return false;
      return true;
    });

    return (
      <div className="col" style={{ gap: 16 }}>
        <SubHeader
          title="Bộ đề chuẩn TOEIC & Tổng hợp CEFR"
          subtitle="Chọn đề theo cấp độ A1–B2. Bấm vào bất kỳ đề nào để chọn chế độ Thi thử chuẩn giờ hoặc Luyện tập tức thì."
          badge={`${toeicExams.length + cefrExams.length} bộ đề sẵn sàng`}
        />

        {/* Search + 2D Filter Bar */}
        <div className="card col" style={{ gap: 12, padding: 16 }}>
          <div className="row between" style={{ flexWrap: 'wrap', gap: 10 }}>
            <input
              className="input"
              style={{ flex: 1, minWidth: 240 }}
              value={mockQuery}
              onChange={e => setMockQuery(e.target.value)}
              placeholder="Tìm tên bộ đề (vd: Từ loại, Chia thì, Bị động, CEFR B1...)"
            />
            <div className="pill-group">
              {(
                [
                  ['ALL', 'Tất cả trạng thái'],
                  ['new', 'Chưa làm'],
                  ['done', 'Đã đạt ≥ 6.5'],
                ] as const
              ).map(([k, lbl]) => (
                <button key={k} className={`pill-opt ${mockStatus === k ? 'active' : ''}`} onClick={() => setMockStatus(k)}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="row between" style={{ flexWrap: 'wrap', gap: 10 }}>
            <div className="pill-group">
              {['ALL', 'A1', 'A2', 'B1', 'B2'].map(lv => (
                <button key={lv} className={`pill-opt ${mockLevel === lv ? 'active' : ''}`} onClick={() => setMockLevel(lv)}>
                  {lv === 'ALL' ? 'Mọi cấp độ' : `CEFR ${lv}`}
                </button>
              ))}
            </div>
            <div className="pill-group">
              {(
                [
                  ['ALL', 'Tất cả loại đề'],
                  ['toeic', `TOEIC Part 5–6 (${toeicExams.length})`],
                  ['cefr', 'Tổng hợp CEFR (4)'],
                ] as const
              ).map(([k, lbl]) => (
                <button key={k} className={`pill-opt ${mockType === k ? 'active' : ''}`} onClick={() => setMockType(k)}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2-Column Clean Exam Cards */}
        <div className="grid-2">
          {combined.length > 0 ? (
            combined.map(ex => (
              <div
                key={ex.key}
                className="as-exam-card"
                onClick={() =>
                  onRequestBriefing({
                    source: ex.source,
                    id: ex.id,
                    title: ex.title,
                    level: ex.level,
                    categoryLabel: ex.kind === 'toeic' ? 'TOEIC Part 5–6' : 'Tổng hợp CEFR',
                    questionCount: ex.questionCount,
                    durationMins: ex.durationMins,
                    passScore: 6.5,
                    hasAudio: ex.kind === 'cefr',
                  })
                }
              >
                <div className="row between" style={{ gap: 8 }}>
                  <div className="row" style={{ gap: 8 }}>
                    <span className={cefrPillClass(ex.level)}>{ex.kind === 'toeic' ? `TOEIC ${ex.level}` : `CEFR ${ex.level}`}</span>
                    <span className="badge neutral">{ex.kind === 'toeic' ? 'Part 5–6' : '4 Kỹ năng'}</span>
                  </div>
                  {ex.bestScore !== null ? (
                    <span className={`badge ${scoreTone(ex.bestScore)}`}>Cao nhất: {ex.bestScore}/10</span>
                  ) : (
                    <span className="badge neutral">Chưa làm</span>
                  )}
                </div>

                <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
                  <span className={`as-icon-tile sm ${ex.kind === 'toeic' ? 'sky' : 'indigo'}`}>
                    <Icon name={ex.kind === 'toeic' ? 'clipboard' : 'trophy'} size={18} />
                  </span>
                  <div className="col" style={{ gap: 3, flex: 1 }}>
                    <strong style={{ fontSize: '0.98rem', lineHeight: 1.35 }}>{ex.title}</strong>
                    <span className="muted" style={{ fontSize: '0.83rem' }}>{ex.subtitle}</span>
                  </div>
                </div>

                <div className="as-exam-meta-foot">
                  <div className="row muted" style={{ gap: 12, fontSize: '0.82rem', fontWeight: 600 }}>
                    <span><Icon name="fileText" size={13} /> {ex.questionCount} câu</span>
                    <span><Icon name="clock" size={13} /> {ex.durationMins} phút</span>
                    <span>{ex.attemptsCount} lượt thi</span>
                  </div>
                  <span className="as-btn-soft sm">Làm đề →</span>
                </div>
              </div>
            ))
          ) : (
            <div className="card col" style={{ gridColumn: '1/-1', alignItems: 'center', padding: 32, gap: 8 }}>
              <strong>Không tìm thấy bộ đề phù hợp bộ lọc</strong>
              <span className="muted">Hãy thử đặt lại bộ lọc cấp độ hoặc từ khóa tìm kiếm.</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ======================== 2. UNIT MILESTONE CHECKPOINTS ========================
  if (section === 'units') {
    return (
      <div className="col" style={{ gap: 16 }}>
        <SubHeader
          title="Kiểm tra Cột mốc theo Lộ trình (Units)"
          subtitle="Hoàn thành cột mốc từng chặng A1 → B2 với điểm ≥ 6.5/10 để nhận Cúp Unit trên lộ trình học tập."
          badge={`${pub.units.length} cột mốc Lộ trình`}
        />

        <div className="grid-3">
          {pub.units.map(u => {
            const upPct = getUnitProgress(u, pub.progress);
            const cp = u.checkpoint ? pub.progress.checkpoints?.[u.checkpoint.id] : undefined;
            const best = cp?.bestScore;
            const passScore = u.checkpoint?.passScore || 6.5;
            const passed = Boolean(cp?.passed);
            const qCount = u.checkpoint?.questionIds?.length || pub.questions.filter(q => q.level === u.level).length || 4;
            const dur = Math.max(5, Math.ceil(qCount * 1.2));

            return (
              <div
                key={u.id}
                className="as-exam-card"
                onClick={() =>
                  onRequestBriefing({
                    source: 'local',
                    id: `unit-${u.id}`,
                    title: u.checkpoint?.title || `Kiểm tra Cột mốc ${u.code}`,
                    level: u.level,
                    categoryLabel: `Cột mốc ${u.code}`,
                    questionCount: qCount,
                    durationMins: dur,
                    passScore,
                    hasAudio: true,
                  })
                }
              >
                <div className="row between">
                  <span className={cefrPillClass(u.level)}>{u.code} · {u.level}</span>
                  <span className={`badge ${passed ? 'success' : best !== undefined ? scoreTone(best) : 'neutral'}`}>
                    {passed ? `🏆 Đạt ${best}/10` : best !== undefined ? `${best}/10` : 'Chưa thi'}
                  </span>
                </div>
                <strong style={{ fontSize: '0.98rem' }}>{u.title}</strong>
                <div className="col" style={{ gap: 5 }}>
                  <div className="row between muted" style={{ fontSize: '0.8rem' }}>
                    <span>Tiến độ bài học</span>
                    <strong>{upPct}%</strong>
                  </div>
                  <div className="as-mini-progress">
                    <div style={{ width: `${upPct}%`, background: passed ? '#16A34A' : 'var(--color-brand-primary)' }} />
                  </div>
                </div>
                <div className="as-exam-meta-foot">
                  <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                    {qCount} câu · {dur} phút
                  </span>
                  <span className="as-btn-soft sm">{passed ? 'Thi cải thiện →' : 'Vào thi →'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ======================== 3. 4 CORE SKILLS ========================
  if (section === 'skills') {
    const skillSpecs = [
      {
        key: 'vocab',
        name: 'Kiểm tra Từ vựng',
        skillName: 'Từ vựng',
        icon: 'layers',
        tone: 'emerald',
        desc: 'Nghĩa từ, ngữ cảnh câu, collocations và cụm từ cố định công sở.',
      },
      {
        key: 'grammar',
        name: 'Kiểm tra Ngữ pháp',
        skillName: 'Ngữ pháp',
        icon: 'git',
        tone: 'indigo',
        desc: 'Cấu trúc thì, câu điều kiện, bị động, mệnh đề quan hệ và từ loại.',
      },
      {
        key: 'reading',
        name: 'Kiểm tra Đọc hiểu',
        skillName: 'Đọc hiểu',
        icon: 'book',
        tone: 'sky',
        desc: 'Đọc hiểu đoạn thông báo/email ngắn và suy luận ý chính.',
      },
      {
        key: 'listening',
        name: 'Kiểm tra Nghe hiểu',
        skillName: 'Nghe hiểu',
        icon: 'headphones',
        tone: 'amber',
        desc: 'Nghe phát âm tiếng Anh chuẩn và chọn thông tin chính xác.',
      },
    ];

    return (
      <div className="col" style={{ gap: 16 }}>
        <SubHeader
          title="Kiểm tra Chuyên sâu từng Kỹ năng"
          subtitle="Chọn cấp độ CEFR bên dưới để lọc bộ câu hỏi chuyên sâu theo đúng trình độ của bạn."
          badge="4 Kỹ năng tiếng Anh"
        />

        <div className="row between" style={{ flexWrap: 'wrap', gap: 10 }}>
          <span className="muted" style={{ fontSize: '0.88rem', fontWeight: 600 }}>Lọc theo cấp độ CEFR:</span>
          <div className="pill-group">
            {['ALL', 'A1', 'A2', 'B1', 'B2'].map(lv => (
              <button key={lv} className={`pill-opt ${skillLevel === lv ? 'active' : ''}`} onClick={() => setSkillLevel(lv)}>
                {lv === 'ALL' ? 'Mọi cấp độ' : `CEFR ${lv}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-2">
          {skillSpecs.map(sk => {
            const matched = pub.questions.filter(
              q => q.skill === sk.skillName && (skillLevel === 'ALL' || q.level === skillLevel)
            );
            const count = matched.length || pub.questions.filter(q => q.skill === sk.skillName).length;
            const dur = Math.max(5, Math.ceil(count * 1.3));
            return (
              <div
                key={sk.key}
                className="as-exam-card"
                onClick={() =>
                  onRequestBriefing({
                    source: 'local',
                    id: `skill-${sk.key}-${skillLevel}`,
                    title: `${sk.name} (${skillLevel === 'ALL' ? 'Tổng hợp A1–B2' : `CEFR ${skillLevel}`})`,
                    level: skillLevel === 'ALL' ? 'A1–B2' : skillLevel,
                    categoryLabel: sk.skillName,
                    questionCount: count,
                    durationMins: dur,
                    passScore: 6.5,
                    hasAudio: sk.key === 'listening',
                  })
                }
              >
                <div className="row between">
                  <span className={`as-icon-tile ${sk.tone}`}>
                    <Icon name={sk.icon} size={22} />
                  </span>
                  <span className={cefrPillClass(skillLevel)}>{skillLevel === 'ALL' ? 'A1–B2' : `CEFR ${skillLevel}`}</span>
                </div>
                <div className="col" style={{ gap: 4 }}>
                  <h3 style={{ margin: 0 }}>{sk.name}</h3>
                  <p className="muted" style={{ margin: 0, fontSize: '0.86rem' }}>{sk.desc}</p>
                </div>
                <div className="as-exam-meta-foot">
                  <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                    {count} câu hỏi · ~{dur} phút
                  </span>
                  <span className="as-btn-soft sm">Bắt đầu kiểm tra →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ======================== 4. PART 5 QUESTION BANK (2,258 QUESTIONS) ========================
  if (section === 'part5-bank') {
    return (
      <div className="col" style={{ gap: 16 }}>
        <SubHeader
          title="Kho Luyện nhanh TOEIC Part 5"
          subtitle="Luyện tập tự do theo từng câu trong ngân hàng 2.258 câu hỏi Part 5 — chọn đáp án để xem giải thích ngay lập tức."
          badge={`${bankTotal || 2258} câu hỏi Part 5`}
        />

        <div className="card row between" style={{ flexWrap: 'wrap', gap: 10, padding: 14 }}>
          <div className="pill-group">
            {['ALL', 'A1', 'A2', 'B1', 'B2'].map(lv => (
              <button
                key={lv}
                className={`pill-opt ${bankLevel === lv ? 'active' : ''}`}
                onClick={() => {
                  setBankLevel(lv);
                  setBankPage(1);
                }}
              >
                {lv === 'ALL' ? 'Tất cả' : `CEFR ${lv}`}
              </button>
            ))}
          </div>
          <input
            className="input"
            style={{ maxWidth: 320, flex: 1 }}
            value={bankSearch}
            onChange={e => {
              setBankSearch(e.target.value);
              setBankPage(1);
            }}
            placeholder="Tìm từ khóa trong câu hỏi Part 5..."
          />
        </div>

        {bankLoading ? (
          <div className="card" style={{ padding: 28, textAlign: 'center' }}>Đang tải danh sách câu hỏi Part 5...</div>
        ) : (
          <div className="col" style={{ gap: 12 }}>
            {bankItems.map((q, idx) => {
              const pickedId = bankAnswers[q.id];
              const correctOpt = q.options.find(o => o.is_correct);
              return (
                <div key={q.id} className="card col" style={{ gap: 12, padding: 18 }}>
                  <div className="row between">
                    <div className="row" style={{ gap: 8 }}>
                      <span className="badge primary">Câu {(bankPage - 1) * 12 + idx + 1}</span>
                      <span className={cefrPillClass(q.level)}>TOEIC {q.level}</span>
                    </div>
                    {pickedId !== undefined && (
                      <span className={`badge ${pickedId === correctOpt?.id ? 'success' : 'danger'}`}>
                        {pickedId === correctOpt?.id ? '✓ Chính xác' : `✗ Đáp án: ${correctOpt?.text}`}
                      </span>
                    )}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.98rem', lineHeight: 1.5 }}>{q.stem}</div>
                  <div className="grid-2" style={{ gap: 10 }}>
                    {q.options.map(opt => {
                      const isPicked = pickedId === opt.id;
                      let cls = 'opt-btn';
                      if (pickedId !== undefined) {
                        if (opt.is_correct) cls += ' correct';
                        else if (isPicked && !opt.is_correct) cls += ' wrong';
                      }
                      return (
                        <button
                          key={opt.id}
                          className={cls}
                          onClick={() => setBankAnswers(prev => ({ ...prev, [q.id]: opt.id }))}
                        >
                          <strong style={{ marginRight: 8 }}>{String.fromCharCode(64 + opt.order)}.</strong>
                          {opt.text}
                        </button>
                      );
                    })}
                  </div>
                  {pickedId !== undefined && q.explanation && (
                    <div className="as-explain-box">{q.explanation}</div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="row between">
          <span className="muted" style={{ fontSize: '0.86rem' }}>
            Trang {bankPage}/{bankTotalPages} · Tổng {bankTotal.toLocaleString('vi-VN')} câu hỏi
          </span>
          <div className="row" style={{ gap: 8 }}>
            <button className="btn btn-secondary btn-sm" disabled={bankPage <= 1} onClick={() => setBankPage(p => p - 1)}>
              ← Trang trước
            </button>
            <button className="btn btn-secondary btn-sm" disabled={bankPage >= bankTotalPages} onClick={() => setBankPage(p => p + 1)}>
              Trang sau →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ======================== 5. UNIFIED HISTORY & REPORTS ========================
  const allHistory = [
    ...pgHistory.map(h => ({
      key: `pg-${h.attempt_id}`,
      title: h.test_title,
      level: h.level,
      correctText: `${h.correct_count} câu đúng`,
      score10: h.score10,
      gradeLabel: GRADE_LABEL[h.grade] || h.grade,
      time: h.submitted_at,
      retake: () => navigate(`/exam/pg/${h.test_id}?mode=exam`),
    })),
    ...(pub.progress.history || [])
      .filter(h => h.type === 'Kiểm tra' && typeof h.scoreNum === 'number')
      .map((t, idx) => {
        const sc = t.scoreNum ?? 0;
        return {
          key: `loc-${idx}`,
          title: t.title,
          level: 'CEFR',
          correctText: t.score || `${sc}/10`,
          score10: sc,
          gradeLabel: sc >= 8 ? 'Giỏi' : sc >= 6.5 ? 'Khá' : sc >= 5 ? 'Trung bình' : 'Cần ôn tập',
          time: t.date || '',
          retake: null,
        };
      }),
  ];

  return (
    <div className="col" style={{ gap: 16 }}>
      <SubHeader
        title="Lịch sử làm bài & Phân tích kết quả"
        subtitle="Theo dõi điểm số các lần thi gần đây và chuyển nhanh sang Báo cáo Tiến độ để xuất PDF."
        badge={`${allHistory.length} lượt đã hoàn thành`}
      />

      <div className="card col" style={{ gap: 10, padding: 18 }}>
        <div className="row between">
          <strong>Danh sách lượt thi gần nhất</strong>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/app/progress')}>
            <Icon name="chart" size={14} /> Mở Báo cáo &amp; Xuất PDF →
          </button>
        </div>

        {allHistory.length > 0 ? (
          <div className="col" style={{ gap: 8 }}>
            {allHistory.map(item => (
              <div key={item.key} className="as-history-row">
                <div className="row" style={{ gap: 10, minWidth: 0 }}>
                  <span className={cefrPillClass(item.level)}>{item.level}</span>
                  <div className="col" style={{ gap: 2, minWidth: 0 }}>
                    <span className="as-history-title">{item.title}</span>
                    <span className="muted" style={{ fontSize: '0.78rem' }}>{item.correctText} · {item.time}</span>
                  </div>
                </div>
                <div className="row" style={{ gap: 10, flexShrink: 0 }}>
                  <span className={`badge ${scoreTone(item.score10)}`}>
                    {item.score10}/10 · {item.gradeLabel}
                  </span>
                  {item.retake && (
                    <button className="btn btn-secondary btn-sm" onClick={item.retake}>
                      Thi lại
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="muted" style={{ padding: '16px 0', textAlign: 'center' }}>
            Chưa có lượt làm bài nào được ghi nhận.
          </div>
        )}
      </div>
    </div>
  );
}
