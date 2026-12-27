import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { isAxiosError } from 'axios';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { apiClient } from '@/services/apiClient';
import { linguagoApi } from '@/services/linguagoApi';
import type { CEFRLevel } from '@/types/linguago';

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2'];

interface PlacementQuestion {
  id: number;
  level: CEFRLevel;
  stem: string;
  options: Array<{ id: number; order: number; text: string }>;
}

interface PlacementResult {
  byLevel: Array<{ level: CEFRLevel; correct: number; total: number }>;
  correct: number;
  total: number;
  recommended: CEFRLevel;
}

function errorText(err: unknown, fallback: string): string {
  return (isAxiosError<{ error?: string }>(err) && err.response?.data?.error) || fallback;
}

export function PlacementTestModal() {
  const { state, setState, showToast } = useApp();
  const [open, setOpen] = useState(false);
  const [token, setToken] = useState('');
  const [questions, setQuestions] = useState<PlacementQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<PlacementResult | null>(null);
  const [chosen, setChosen] = useState<CEFRLevel>('A1');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const start = useCallback(async () => {
    setOpen(true);
    setBusy(true);
    setError('');
    setQuestions([]);
    setAnswers({});
    setIndex(0);
    setResult(null);
    try {
      const { data } = await apiClient.get<{ token: string; items: PlacementQuestion[] }>('/features/placement');
      setToken(data.token);
      setQuestions(data.items);
    } catch (err) {
      setError(errorText(err, 'Không tải được bài xếp lớp.'));
    } finally {
      setBusy(false);
    }
  }, []);

  // Mở từ bất kỳ đâu: window.dispatchEvent(new Event('linguago:open-placement'))
  useEffect(() => {
    const onOpen = () => void start();
    window.addEventListener('linguago:open-placement', onOpen);
    return () => window.removeEventListener('linguago:open-placement', onOpen);
  }, [start]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  const current = questions[index];
  const answered = Object.keys(answers).length;

  const submit = async () => {
    setBusy(true);
    setError('');
    try {
      const { data } = await apiClient.post<PlacementResult>('/features/placement/grade', { token, answers });
      setResult(data);
      setChosen(data.recommended);
    } catch (err) {
      setError(errorText(err, 'Không chấm được bài. Hãy thử lại.'));
    } finally {
      setBusy(false);
    }
  };

  const confirmLevel = async () => {
    setBusy(true);
    setError('');
    try {
      const res = await linguagoApi.updateProfile({ level: chosen });
      setState(res.state);
      showToast(`Đã cập nhật trình độ sang ${chosen}.`);
      setOpen(false);
    } catch (err) {
      setError(errorText(err, 'Không cập nhật được hồ sơ.'));
    } finally {
      setBusy(false);
    }
  };

  return createPortal(
    <div className="fv-overlay" onMouseDown={e => e.target === e.currentTarget && setOpen(false)}>
      <div className="fv-dialog col" role="dialog" aria-modal="true" aria-label="Kiểm tra xếp lớp" style={{ gap: 14 }}>
        <div className="row between">
          <h3>Kiểm tra xếp lớp CEFR</h3>
          <button type="button" className="btn btn-ghost btn-icon" aria-label="Đóng" onClick={() => setOpen(false)}>
            <Icon name="x" size={17} />
          </button>
        </div>

        {busy && questions.length === 0 && <div className="fv-state">Đang tải câu hỏi...</div>}
        {error && <div className="fv-state fv-error">{error}</div>}
        {!busy && questions.length === 0 && (
          <button type="button" className="btn btn-primary" onClick={() => void start()}>
            Thử lại
          </button>
        )}

        {current && !result && (
          <>
            <div className="row between">
              <span className="muted">
                Câu {index + 1}/{questions.length} · đã trả lời {answered}
              </span>
              <span className="badge primary">{current.level}</span>
            </div>
            <div className="fv-progress" role="progressbar" aria-valuenow={answered} aria-valuemax={questions.length}>
              <div style={{ width: `${(answered / questions.length) * 100}%` }} />
            </div>
            <strong>{current.stem}</strong>
            <div className="col" style={{ gap: 8 }}>
              {current.options.map((o, i) => (
                <button
                  key={o.id}
                  type="button"
                  className={`opt-btn ${answers[current.id] === o.id ? 'selected' : ''}`}
                  onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: o.id }))}
                >
                  <strong>{String.fromCharCode(65 + i)}.</strong> {o.text}
                </button>
              ))}
            </div>
            <div className="row between">
              <button type="button" className="btn btn-ghost" disabled={index === 0} onClick={() => setIndex(index - 1)}>
                Câu trước
              </button>
              {index + 1 < questions.length ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!answers[current.id]}
                  onClick={() => setIndex(index + 1)}
                >
                  Câu tiếp
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={busy || answered < questions.length}
                  onClick={() => void submit()}
                >
                  {busy ? 'Đang chấm...' : 'Nộp bài'}
                </button>
              )}
            </div>
          </>
        )}

        {result && (
          <>
            <p>
              Bạn đúng <strong>{result.correct}/{result.total}</strong> câu. Trình độ đề xuất:{' '}
              <span className="badge success">{result.recommended}</span>
            </p>
            <div className="col" style={{ gap: 6 }}>
              {result.byLevel.map((x) => (
                <div key={x.level} className="card subtle row between" style={{ padding: '8px 12px' }}>
                  <strong>CEFR {x.level}</strong>
                  <span>
                    {x.correct}/{x.total} câu đúng
                  </span>
                </div>
              ))}
            </div>
            <p className="muted" style={{ fontSize: '0.82rem' }}>
              Bài chỉ có 2 câu mỗi cấp nên kết quả mang tính tham khảo. Hồ sơ (đang là {state?.user.level}) chỉ
              đổi khi bạn xác nhận.
            </p>
            <div className="field">
              <label htmlFor="fv-level">Trình độ muốn áp dụng</label>
              <select id="fv-level" className="select" value={chosen} onChange={(e) => setChosen(e.target.value as CEFRLevel)}>
                {LEVELS.map((lv) => (
                  <option key={lv} value={lv}>CEFR {lv}</option>
                ))}
              </select>
            </div>
            <div className="row between">
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>
                Giữ nguyên
              </button>
              <button type="button" className="btn btn-primary" disabled={busy} onClick={() => void confirmLevel()}>
                {busy ? 'Đang lưu...' : `Xác nhận ${chosen}`}
              </button>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
