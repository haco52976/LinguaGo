import { useEffect, useState } from 'react';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';

interface PgTestItem {
  id: number;
  title: string;
  level: string;
  test_type: string;
  duration_mins: number;
  question_count: number;
  attempts_count: number;
  best_score: number | null;
}

interface PgHistoryItem {
  attempt_id: number;
  test_id: number;
  test_title: string;
  level: string;
  correct_count: number;
  score10: number;
  grade: string;
  submitted_at: string;
}

interface PgQuestion {
  id: number;
  sort_order: number;
  level: string;
  stem: string;
  explanation: string | null;
  audio_url: string | null;
  image_url: string | null;
  options: Array<{ id: number; order: number; text: string }>;
}

const GRADE_LABEL: Record<string, string> = {
  Gioi: 'Giỏi',
  Kha: 'Khá',
  TrungBinh: 'Trung bình',
  CanOn: 'Cần ôn tập',
};

export function PgAssessmentPanel() {
  const { showToast } = useApp();
  const [tests, setTests] = useState<PgTestItem[]>([]);
  const [history, setHistory] = useState<PgHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [panelTab, setPanelTab] = useState<'exams' | 'bank'>('exams');

  // Paginated Part 5 Question Bank state (2,258+ questions)
  const [bankLevel, setBankLevel] = useState('ALL');
  const [bankSearch, setBankSearch] = useState('');
  const [bankPage, setBankPage] = useState(1);
  const [bankTotal, setBankTotal] = useState(0);
  const [bankTotalPages, setBankTotalPages] = useState(1);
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
  const [bankLoading, setBankLoading] = useState(false);

  const [activeTest, setActiveTest] = useState<{
    id: number;
    title: string;
    level: string;
    duration_mins: number;
  } | null>(null);
  const [questions, setQuestions] = useState<PgQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    attempt_id: number;
    total: number;
    correct_count: number;
    score10: number;
    grade: string;
    details: Array<{
      question_id: number;
      picked_option_id: number | null;
      correct_option_id: number;
      correct_text: string;
      explanation: string | null;
      is_correct: boolean;
    }>;
  } | null>(null);

  const loadList = async () => {
    setLoading(true);
    try {
      const res = await linguagoApi.listPgAssessments();
      setTests(res.items);
      setHistory(res.history);
    } catch {
      showToast('Không thể tải đề thi TOEIC từ PostgreSQL.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadList();
  }, []);

  useEffect(() => {
    if (panelTab !== 'bank') return;
    const t = setTimeout(() => {
      setBankLoading(true);
      linguagoApi
        .listPgQuestions({ level: bankLevel, q: bankSearch.trim(), page: bankPage, limit: 15 })
        .then((res) => {
          setBankItems(res.items);
          setBankTotal(res.pagination.total);
          setBankTotalPages(res.pagination.totalPages);
        })
        .catch(() => showToast('Không thể tải ngân hàng câu hỏi Part 5.'))
        .finally(() => setBankLoading(false));
    }, 200);
    return () => clearTimeout(t);
  }, [panelTab, bankLevel, bankSearch, bankPage]);

  const startPgTest = async (testId: number) => {
    try {
      const res = await linguagoApi.getPgAssessmentQuestions(testId);
      setActiveTest(res.test);
      setQuestions(res.questions);
      setAnswers({});
      setResult(null);
    } catch {
      showToast('Không thể tải danh sách câu hỏi.');
    }
  };

  const handleSubmit = async () => {
    if (!activeTest) return;
    setSubmitting(true);
    try {
      const res = await linguagoApi.submitPgAssessment(activeTest.id, answers);
      setResult(res);
      await loadList();
      showToast(`Đã chấm & lưu điểm ${res.score10}/10 vào PostgreSQL (LUOT_LAM_BAI)!`);
    } catch {
      showToast('Lỗi khi nộp bài kiểm tra.');
    } finally {
      setSubmitting(false);
    }
  };

  if (activeTest) {
    const answeredCount = Object.keys(answers).length;
    return (
      <section className="card col" style={{ gap: 16 }}>
        <div className="row between wrap" style={{ gap: 10 }}>
          <div>
            <span className="badge primary">Đề TOEIC PostgreSQL · {activeTest.level}</span>
            <h2 style={{ fontSize: '1.2rem', marginTop: 4 }}>{activeTest.title}</h2>
          </div>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setActiveTest(null);
              setResult(null);
            }}
          >
            <Icon name="arrowLeft" size={14} /> Quay lại danh sách đề
          </button>
        </div>

        {result && (
          <div className="hero-card row between wrap" style={{ padding: 18, gap: 12 }}>
            <div>
              <span className="badge success">Đã lưu lượt làm #{result.attempt_id} vào PostgreSQL</span>
              <h3 style={{ fontSize: '1.35rem', marginTop: 6 }}>
                Điểm số: {result.score10}/10 · {GRADE_LABEL[result.grade] || result.grade}
              </h3>
              <div className="muted">
                Đúng {result.correct_count}/{result.total} câu hỏi TOEIC Part 5–6.
              </div>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => startPgTest(activeTest.id)}>
              Làm lại đề này
            </button>
          </div>
        )}

        <div className="col" style={{ gap: 14 }}>
          {questions.map((q) => {
            const detail = result?.details.find((d) => d.question_id === q.id);
            return (
              <div key={q.id} className="card subtle col" style={{ gap: 10, padding: 16 }}>
                <div style={{ fontWeight: 700 }}>
                  Câu {q.sort_order}. {q.stem}
                </div>
                <div className="grid-2">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.id;
                    let border = selected
                      ? '2px solid var(--color-brand-primary)'
                      : '1px solid var(--color-border-default)';
                    if (detail) {
                      if (opt.id === detail.correct_option_id) border = '2px solid #16a34a';
                      else if (selected && !detail.is_correct) border = '2px solid #dc2626';
                    }
                    return (
                      <button
                        key={opt.id}
                        disabled={Boolean(result)}
                        className="btn btn-ghost"
                        style={{ justifyContent: 'flex-start', border, padding: '9px 12px', textAlign: 'left' }}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                      >
                        <strong style={{ marginRight: 8 }}>{String.fromCharCode(64 + opt.order)}.</strong>
                        {opt.text}
                      </button>
                    );
                  })}
                </div>
                {detail && detail.explanation && (
                  <div className="muted" style={{ fontSize: '0.84rem' }}>
                    <strong>{detail.is_correct ? '✓ Đúng: ' : `✗ Đáp án đúng (${detail.correct_text}): `}</strong>
                    {detail.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!result && (
          <div className="row between">
            <span className="muted" style={{ fontSize: '0.88rem' }}>
              Đã chọn {answeredCount}/{questions.length} câu
            </span>
            <button className="btn btn-primary" disabled={submitting} onClick={handleSubmit}>
              {submitting ? 'Đang chấm điểm...' : 'Nộp bài & Lưu vào PostgreSQL'}
            </button>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="col" style={{ gap: 14 }}>
      <div className="row between wrap" style={{ gap: 10 }}>
        <div>
          <div className="sec-heading">Ngân hàng Đề thi &amp; Câu hỏi TOEIC Part 5 (PostgreSQL)</div>
          <div className="muted" style={{ fontSize: '0.84rem' }}>
            Chấm điểm thang 10 (`BR-02`) lưu vào `LUOT_LAM_BAI` hoặc luyện nhanh phân trang trong hơn 2.250 câu Part 5.
          </div>
        </div>
        <div className="tabs" style={{ border: 0, padding: 0 }}>
          <button
            type="button"
            className={`tab-btn ${panelTab === 'exams' ? 'active' : ''}`}
            onClick={() => setPanelTab('exams')}
          >
            Bộ đề thi ({tests.length} đề)
          </button>
          <button
            type="button"
            className={`tab-btn ${panelTab === 'bank' ? 'active' : ''}`}
            onClick={() => setPanelTab('bank')}
          >
            Kho Part 5 phân trang ({bankTotal ? bankTotal.toLocaleString('vi-VN') : '2.258'} câu)
          </button>
        </div>
      </div>

      {panelTab === 'bank' ? (
        <div className="col" style={{ gap: 12 }}>
          <div className="card row between wrap" style={{ gap: 10, padding: '12px 16px' }}>
            <div className="row wrap" style={{ gap: 8 }}>
              <input
                className="input"
                style={{ width: 280 }}
                value={bankSearch}
                onChange={(e) => {
                  setBankSearch(e.target.value);
                  setBankPage(1);
                }}
                placeholder="Tìm câu hỏi TOEIC Part 5..."
              />
              <div className="pill-group">
                {['ALL', 'A1', 'A2', 'B1', 'B2'].map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    className={`pill-opt ${bankLevel === lv ? 'active' : ''}`}
                    onClick={() => {
                      setBankLevel(lv);
                      setBankPage(1);
                    }}
                  >
                    {lv === 'ALL' ? 'Mọi cấp' : lv}
                  </button>
                ))}
              </div>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <span className="muted" style={{ fontSize: '0.84rem' }}>
                Trang {bankPage}/{bankTotalPages} · {bankTotal.toLocaleString('vi-VN')} câu
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={bankPage <= 1}
                onClick={() => setBankPage((p) => p - 1)}
              >
                ← Trước
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={bankPage >= bankTotalPages}
                onClick={() => setBankPage((p) => p + 1)}
              >
                Sau →
              </button>
            </div>
          </div>

          {bankLoading ? (
            <div className="card muted" style={{ textAlign: 'center', padding: 24 }}>
              Đang tải câu hỏi TOEIC Part 5 từ PostgreSQL...
            </div>
          ) : (
            <div className="col" style={{ gap: 10 }}>
              {bankItems.map((q, idx) => {
                const picked = bankAnswers[q.id];
                const answered = picked !== undefined;
                const correctOpt = q.options.find((o) => o.is_correct);
                return (
                  <div key={q.id} className="card col" style={{ gap: 10, padding: 14 }}>
                    <div className="row between" style={{ gap: 8 }}>
                      <strong style={{ fontSize: '0.94rem' }}>
                        #{(bankPage - 1) * 15 + idx + 1}. {q.stem}
                      </strong>
                      <span className="badge primary">{q.level}</span>
                    </div>
                    <div className="grid-2" style={{ gap: 8 }}>
                      {q.options.map((opt) => {
                        let cls = 'opt-btn';
                        if (answered) {
                          if (opt.is_correct) cls += ' correct';
                          else if (picked === opt.id) cls += ' wrong';
                        }
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            className={cls}
                            onClick={() => {
                              if (!answered) setBankAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                            }}
                          >
                            <strong>{String.fromCharCode(64 + opt.order)}.</strong> {opt.text}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className="muted" style={{ fontSize: '0.84rem' }}>
                        <strong>{picked === correctOpt?.id ? '✓ Chính xác! ' : `✗ Đáp án đúng (${correctOpt?.text}): `}</strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : loading ? (
        <div className="card muted" style={{ textAlign: 'center', padding: 20 }}>
          Đang tải danh sách đề thi từ PostgreSQL...
        </div>
      ) : (
        <div className="grid-3">
          {tests.map((t) => (
            <div key={t.id} className="hub-card">
              <div className="row between">
                <span className="badge primary">TOEIC {t.level}</span>
                {t.best_score !== null ? (
                  <span className="badge success">Cao nhất: {t.best_score}/10</span>
                ) : (
                  <span className="badge neutral">{t.question_count} câu · {t.duration_mins}p</span>
                )}
              </div>
              <h3 style={{ fontSize: '0.98rem' }}>{t.title}</h3>
              <div className="muted" style={{ fontSize: '0.82rem' }}>
                {t.question_count} câu hỏi · {t.attempts_count} lượt làm đã lưu DB
              </div>
              <button
                className="btn btn-primary btn-sm"
                style={{ width: '100%', marginTop: 4 }}
                onClick={() => startPgTest(t.id)}
              >
                Làm đề PostgreSQL →
              </button>
            </div>
          ))}
        </div>
      )}

      {history.length > 0 && (
        <div className="card col" style={{ gap: 8 }}>
          <strong>Lịch sử làm bài gần nhất (Bảng LUOT_LAM_BAI)</strong>
          <div className="col" style={{ gap: 6 }}>
            {history.slice(0, 5).map((h) => (
              <div key={h.attempt_id} className="card subtle row between" style={{ padding: '8px 12px', fontSize: '0.86rem' }}>
                <div>
                  <span className="badge primary" style={{ marginRight: 8 }}>{h.level}</span>
                  <strong>{h.test_title}</strong>
                </div>
                <div className="row" style={{ gap: 10 }}>
                  <strong>{h.score10}/10 ({GRADE_LABEL[h.grade] || h.grade})</strong>
                  <span className="muted mono" style={{ fontSize: '0.78rem' }}>{h.submitted_at}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
