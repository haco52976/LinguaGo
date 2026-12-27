import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { useSyncOverview } from '@/hooks/useSyncOverview';
import { linguagoApi, type SyncPath, type SyncProgress } from '@/services/linguagoApi';
import { classifyScore } from '@/utils/learningUtils';

const WEEKDAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const pct = (done: number, total: number) => (total ? Math.round((done / total) * 100) : 0);
const sumMin = (rows: Array<{ minutes: number }>) => rows.reduce((n, d) => n + d.minutes, 0);

interface HistoryRow {
  id: string;
  group: 'unit' | 'skill' | 'practice';
  type: string;
  badge: string;
  title: string;
  date: string;
  score: string;
  grade: string;
  tone: string;
  redo?: string;
}

export function ProgressPage() {
  const { state, showToast } = useApp();
  const navigate = useNavigate();
  const [progressRange, setProgressRange] = useState<'7d' | '30d'>('7d');
  const [historyFilter, setHistoryFilter] = useState<'ALL' | 'unit' | 'skill' | 'practice'>('ALL');
  const [data, setData] = useState<SyncProgress | null>(null);
  const [path, setPath] = useState<SyncPath | null>(null);
  const [error, setError] = useState(false);
  const { data: sync } = useSyncOverview(state?.user.level);

  const load = useCallback(async () => {
    try {
      const [progress, lp] = await Promise.all([linguagoApi.getSyncProgress(), linguagoApi.getSyncPath()]);
      setData(progress);
      setPath(lp);
      setError(false);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (!state) return null;
  if (!data || !path) {
    return (
      <div className="card col" style={{ gap: 10 }}>
        <span>{error ? 'Không tải được báo cáo từ máy chủ.' : 'Đang tải báo cáo…'}</span>
        {error && <button className="btn btn-secondary btn-sm" onClick={load}>Thử lại</button>}
      </div>
    );
  }

  const s = state;
  const sk = data.skills;
  const streak = sync?.streak ?? 0;
  const avgScore = sync?.avgExamScore10 ?? null;
  const avgGrade = avgScore !== null ? classifyScore(avgScore) : null;
  const curUnit = path.levels.flatMap(l => l.units).find(u => u.level === path.currentLevel && u.percent < 100)
    || path.levels.flatMap(l => l.units).find(u => u.percent < 100);

  const skillList = [
    { label: 'Từ vựng (đã thuộc)', pct: pct(sk.vocab.done, sk.vocab.total), tone: 'primary', detail: `${sk.vocab.done}/${sk.vocab.total} từ` },
    { label: 'Ngữ pháp', pct: pct(sk.grammar.done, sk.grammar.total), tone: 'accent', detail: `${sk.grammar.done}/${sk.grammar.total} bài hoàn thành` },
    { label: 'Đọc hiểu', pct: pct(sk.reading.done, sk.reading.total), tone: 'success', detail: `${sk.reading.done}/${sk.reading.total} bài hoàn thành` },
    {
      label: 'Nói (phát âm)',
      pct: sk.speaking.recentAvg ?? 0,
      tone: 'warning',
      detail: sk.speaking.attempts ? `Điểm TB ${sk.speaking.recentAvg}/100 · ${sk.speaking.attempts} lượt gần nhất` : 'Chưa có lượt luyện nói',
    },
  ];

  const last7 = data.minutes7;
  const chartData =
    progressRange === '7d'
      ? last7.map((d, i) => ({
          lbl: WEEKDAYS[new Date(`${d.date}T00:00:00`).getDay()],
          val: d.minutes,
          today: i === last7.length - 1,
        }))
      : [3, 2, 1, 0].map(k => {
          const end = data.minutes30.length - k * 7;
          return {
            lbl: k === 0 ? 'Tuần này' : `${k} tuần trước`,
            val: sumMin(data.minutes30.slice(Math.max(0, end - 7), end)),
            today: k === 0,
          };
        });
  const chartMax = Math.max(15, ...chartData.map(d => d.val));

  const history: HistoryRow[] = [
    ...data.exams.map(e => {
      const g = classifyScore(e.score10);
      return {
        id: `e${e.id}`, group: e.is_checkpoint ? 'unit' : 'skill', type: 'Kiểm tra', badge: 'primary',
        title: e.title, date: e.at, score: `${e.score10}/10`, grade: g.label, tone: g.tone, redo: `/exam/pg/${e.exam_id}`,
      } as HistoryRow;
    }),
    ...data.writings.map(w => ({
      id: `w${w.id}`, group: 'practice', type: 'Luyện viết', badge: 'purple',
      title: `Bài viết #${w.id} (${w.word_count} từ)`, date: w.at, score: w.status === 'DaNop' ? 'Đã nộp' : 'Bản nháp',
      grade: w.status === 'DaNop' ? 'Hoàn thành' : 'Nháp', tone: w.status === 'DaNop' ? 'success' : 'neutral',
    } as HistoryRow)),
    ...data.speaking.map(v => {
      const g = classifyScore(v.score / 10);
      return {
        id: `s${v.id}`, group: 'practice', type: 'Luyện nói', badge: 'accent',
        title: v.missed_words ? `Cần sửa: ${v.missed_words}` : 'Phát âm tốt', date: v.at, score: `${v.score}/100`, grade: g.label, tone: g.tone,
      } as HistoryRow;
    }),
  ];
  const filteredHist = history.filter(h => historyFilter === 'ALL' || h.group === historyFilter);

  const nowStr = new Date().toLocaleString('vi-VN');

  return (
    <div className="col" style={{ gap: 18 }}>
      <div className="print-only">
        <h1 style={{ fontSize: '1.5rem' }}>Báo Cáo Tiến Độ Học Tập — LinguaGo</h1>
        <p style={{ marginTop: 4 }}>
          Học viên: <strong>{s.user.name}</strong> ({s.user.email}) · Trình độ: <strong>CEFR {s.user.level}</strong> ·
          Ngày xuất: {nowStr}
        </p>
        <p style={{ marginTop: 2 }}>
          Điểm TB kiểm tra: <strong>{avgScore !== null && avgGrade ? `${avgScore}/10 (${avgGrade.label})` : 'Chưa có'}</strong>{' '}
          · Từ đã thuộc: <strong>{sk.vocab.done}/{sk.vocab.total}</strong> · Chuỗi học: <strong>{streak} ngày</strong>
        </p>
      </div>

      <div className="card row between no-print">
        <div>
          <span className="badge primary">Vị trí hiện tại trên Lộ trình</span>
          <h2 style={{ marginTop: 4 }}>
            {curUnit ? `Khóa ${curUnit.level} › ${curUnit.title}` : 'Tiếng Anh A1–B2'}
          </h2>
        </div>
        <div className="row">
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/app/assessment')}>
            <Icon name="clipboard" size={15} /> Làm bài kiểm tra
          </button>
          <button
            className="btn btn-primary btn-sm"
            id="btn-export-pdf"
            onClick={() => {
              showToast('Đang mở hộp thoại in / lưu báo cáo PDF...');
              window.setTimeout(() => window.print(), 200);
            }}
          >
            <Icon name="download" size={15} /> Xuất báo cáo PDF
          </button>
        </div>
      </div>

      <div className="grid-4">
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem' }}>Điểm TB kiểm tra</span>
          <div className="row between">
            <span className="kpi-num">
              {avgScore !== null ? avgScore : '—'}
              <span className="muted" style={{ fontSize: '0.9rem' }}>/10</span>
            </span>
            {avgGrade && <span className={`badge ${avgGrade.tone}`}>{avgGrade.label}</span>}
          </div>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem' }}>Từ vựng đã thuộc</span>
          <span className="kpi-num">{sk.vocab.done}/{sk.vocab.total}</span>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem' }}>Ngữ pháp nắm vững</span>
          <span className="kpi-num">{sk.grammar.done}/{sk.grammar.total}</span>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem' }}>Chuỗi học tập</span>
          <span className="kpi-num" style={{ color: 'var(--color-status-warning)' }}>{streak} ngày</span>
        </div>
      </div>

      {/* Per-Course Progress Breakdown */}
      <div className="card col" style={{ gap: 12 }}>
        <div className="sec-heading">Tiến độ theo từng Khóa học (CEFR A1–B2)</div>
        <div className="grid-4">
          {path.levels.map(l => (
            <div
              key={l.level}
              className="card subtle col"
              style={{ padding: '12px 14px', gap: 6, cursor: 'pointer' }}
              onClick={() => navigate(`/app/path/${l.level}`)}
            >
              <div className="row between">
                <span className="badge primary">CEFR {l.level}</span>
                <strong>{l.percent}%</strong>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{l.units[0]?.course_title || `Cấp ${l.level}`}</div>
              <div className="prog-track">
                <div className={`prog-fill ${l.percent === 100 ? 'success' : ''}`} style={{ width: `${l.percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-2">
        <div className="card col" style={{ gap: 14 }}>
          <div className="row between">
            <h3>Tiến độ 4 kỹ năng</h3>
            <span className="badge neutral">Dữ liệu thực tế</span>
          </div>
          {skillList.map(sk => (
            <div key={sk.label} className="col" style={{ gap: 5 }}>
              <div className="row between">
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{sk.label}</span>
                <strong>{sk.pct}%</strong>
              </div>
              <div className="prog-track">
                <div className={`prog-fill ${sk.tone}`} style={{ width: `${sk.pct}%` }} />
              </div>
              <span className="muted" style={{ fontSize: '0.78rem' }}>{sk.detail}</span>
            </div>
          ))}
        </div>

        <div className="card col" style={{ gap: 12 }}>
          <div className="row between">
            <h3>Thời lượng học tập</h3>
            <div className="pill-group no-print">
              <button className={`pill-opt ${progressRange === '7d' ? 'active' : ''}`} onClick={() => setProgressRange('7d')}>
                7 ngày
              </button>
              <button className={`pill-opt ${progressRange === '30d' ? 'active' : ''}`} onClick={() => setProgressRange('30d')}>
                30 ngày
              </button>
            </div>
          </div>
          <div className="bar-chart">
            {chartData.map(d => (
              <div key={d.lbl} className="bar-col">
                <span style={{ fontWeight: 700, fontSize: '0.75rem' }}>{d.val}p</span>
                <div
                  className={`bar-stick ${d.today ? 'today' : ''}`}
                  style={{ height: `${Math.max(12, Math.round((d.val / chartMax) * 100))}%` }}
                />
                <span>{d.lbl}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card col" style={{ gap: 12 }}>
        <div className="row between">
          <h3>Lịch sử kiểm tra &amp; luyện kỹ năng</h3>
          <div className="pill-group no-print">
            {(
              [
                ['ALL', 'Tất cả'],
                ['unit', 'Cột mốc Unit'],
                ['skill', 'Kỹ năng & CEFR'],
                ['practice', 'Viết & Nghe/Nói'],
              ] as const
            ).map(([k, lbl]) => (
              <button key={k} className={`pill-opt ${historyFilter === k ? 'active' : ''}`} onClick={() => setHistoryFilter(k)}>
                {lbl}
              </button>
            ))}
          </div>
        </div>
        <div className="col" style={{ gap: 8 }}>
          {filteredHist.length ? (
            filteredHist.map(h => (
              <div key={h.id} className="card subtle row between" style={{ padding: '12px 16px' }}>
                <div className="row">
                  <span className={`badge ${h.badge}`}>
                    {h.type}
                  </span>
                  <div>
                    <div style={{ fontWeight: 700 }}>{h.title}</div>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>{h.date}</div>
                  </div>
                </div>
                <div className="row">
                  <strong>{h.score}</strong>
                  <span className={`badge ${h.tone}`}>{h.grade}</span>
                  {h.redo && (
                    <button
                      className="btn btn-ghost btn-sm no-print"
                      onClick={() => navigate(h.redo!)}
                    >
                      Làm lại
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="muted" style={{ padding: 12 }}>Chưa có lượt làm bài nào trong nhóm này.</div>
          )}
        </div>
      </div>
    </div>
  );
}
