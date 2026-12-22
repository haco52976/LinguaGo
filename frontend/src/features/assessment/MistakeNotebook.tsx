import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAxiosError } from 'axios';
import { Icon } from '@/components/common/Icons';
import { apiClient } from '@/services/apiClient';

interface MistakeItem {
  id: number; // MaCH
  level: string;
  stem: string;
  explanation: string;
  wrong_count: number;
  last_wrong_attempt_id: number;
  last_wrong_option_id: number;
  resolved_on_server: boolean;
  last_wrong_at: string;
  options: Array<{ id: number; order: number; text: string; is_correct: boolean }>;
}

// questionId -> lượt sai gần nhất tại thời điểm khắc phục. Sai lại ở lượt mới thì câu mở lại.
type ResolvedMap = Record<number, number>;

const storageKey = (owner: string) => `linguago:mistakes:resolved:${owner}`;

function readResolved(owner: string): ResolvedMap {
  try {
    return JSON.parse(window.localStorage.getItem(storageKey(owner)) || '{}');
  } catch {
    return {};
  }
}

export function MistakeNotebook() {
  const navigate = useNavigate();
  const [level, setLevel] = useState('ALL');
  const [status, setStatus] = useState<'open' | 'resolved' | 'all'>('open');
  const [items, setItems] = useState<MistakeItem[]>([]);
  const [owner, setOwner] = useState('');
  const [resolved, setResolved] = useState<ResolvedMap>({});
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setPicked({});
    setRevealed({});
    apiClient
      .get<{ items: MistakeItem[]; owner: string }>('/features/mistakes', {
        params: { level },
        signal: controller.signal,
      })
      .then(({ data }) => {
        setItems(data.items);
        setOwner(data.owner);
        setResolved(readResolved(data.owner));
        setLoading(false);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError((isAxiosError<{ error?: string }>(err) && err.response?.data?.error) || 'Không tải được sổ lỗi sai.');
        setLoading(false);
      });
    return () => controller.abort();
  }, [level, retry]);

  const isResolved = (q: MistakeItem) => q.resolved_on_server || resolved[q.id] === q.last_wrong_attempt_id;

  const answer = (q: MistakeItem, optionId: number) => {
    setPicked((prev) => ({ ...prev, [q.id]: optionId }));
    if (!q.options.find((o) => o.id === optionId)?.is_correct) return;
    const next = { ...resolved, [q.id]: q.last_wrong_attempt_id };
    setResolved(next);
    try {
      window.localStorage.setItem(storageKey(owner), JSON.stringify(next));
    } catch {
      // Trình duyệt chặn localStorage: chỉ giữ trong phiên này
    }
  };

  const reset = (id: number) => {
    setPicked(({ [id]: _a, ...rest }) => rest);
    setRevealed(({ [id]: _b, ...rest }) => rest);
  };

  // Câu vừa làm trong phiên vẫn hiển thị để người học đọc giải thích
  const visible = items.filter((q) => {
    if (status === 'all' || picked[q.id] || revealed[q.id]) return true;
    return status === 'resolved' ? isResolved(q) : !isResolved(q);
  });
  const openCount = items.filter((q) => !isResolved(q)).length;

  return (
    <div className="col fv-mistakes" style={{ gap: 14 }}>
      <div className="breadcrumb">
        <button type="button" onClick={() => navigate('/app/assessment')}>
          <Icon name="arrowLeft" size={14} /> Trung tâm Kiểm tra
        </button>
        <span>/</span>
        <strong>Sổ lỗi sai</strong>
      </div>

      <div className="card row between wrap" style={{ gap: 10 }}>
        <div>
          <h2>Sổ lỗi sai</h2>
          <p className="muted">
            {openCount} câu chưa khắc phục / {items.length} câu từng sai
          </p>
        </div>
        <div className="row wrap" style={{ gap: 10 }}>
          <div className="pill-group">
            {['ALL', 'A1', 'A2', 'B1', 'B2'].map((lv) => (
              <button key={lv} type="button" className={`pill-opt ${level === lv ? 'active' : ''}`} onClick={() => setLevel(lv)}>
                {lv === 'ALL' ? 'Tất cả' : lv}
              </button>
            ))}
          </div>
          <div className="pill-group">
            {([['open', 'Chưa khắc phục'], ['resolved', 'Đã khắc phục'], ['all', 'Mọi câu']] as const).map(([k, label]) => (
              <button key={k} type="button" className={`pill-opt ${status === k ? 'active' : ''}`} onClick={() => setStatus(k)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="card fv-state">Đang tải...</div>
      ) : error ? (
        <div className="card fv-state fv-error">
          {error}{' '}
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRetry((n) => n + 1)}>
            Thử lại
          </button>
        </div>
      ) : visible.length === 0 ? (
        <div className="card fv-state">
          {items.length === 0
            ? 'Chưa có câu sai nào. Sổ ghi nhận từ các đề TOEIC trong Trung tâm Kiểm tra.'
            : 'Không có câu nào ở bộ lọc này.'}
        </div>
      ) : (
        visible.map((q) => {
          const choice = picked[q.id];
          const shown = Boolean(choice || revealed[q.id]);
          return (
            <div key={q.id} className="card col fv-question" style={{ gap: 10 }}>
              <div className="row wrap" style={{ gap: 8 }}>
                <span className="badge primary">CEFR {q.level}</span>
                <span className="badge danger">Sai {q.wrong_count} lần</span>
                {isResolved(q) && <span className="badge success">Đã khắc phục ✓</span>}
                <span className="muted" style={{ fontSize: '0.8rem' }}>Lần sai gần nhất {q.last_wrong_at}</span>
              </div>
              <strong>{q.stem}</strong>
              <div className="col" style={{ gap: 6 }}>
                {q.options.map((o, i) => {
                  const cls = !shown ? '' : o.is_correct ? 'correct' : choice === o.id ? 'wrong' : '';
                  return (
                    <button key={o.id} type="button" className={`opt-btn ${cls}`} disabled={shown} onClick={() => answer(q, o.id)}>
                      <strong>{String.fromCharCode(65 + i)}.</strong> {o.text}
                      {shown && o.id === q.last_wrong_option_id && <span className="muted"> · bạn từng chọn</span>}
                    </button>
                  );
                })}
              </div>
              {shown && (
                <div className="card subtle" style={{ padding: 12 }}>
                  {choice && (
                    <strong>{q.options.find((o) => o.id === choice)?.is_correct ? '✓ Chính xác. ' : '✗ Chưa đúng. '}</strong>
                  )}
                  {q.explanation || 'Câu này chưa có giải thích.'}
                </div>
              )}
              <div className="row" style={{ gap: 8 }}>
                {shown ? (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => reset(q.id)}>
                    Làm lại
                  </button>
                ) : (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRevealed((p) => ({ ...p, [q.id]: true }))}>
                    Xem đáp án
                  </button>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
