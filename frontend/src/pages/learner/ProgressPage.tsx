import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import {
  classifyScore,
  computeSkillMetrics,
  getAverageTestScore,
  getCourseProgress,
  getCurrentActiveLesson,
  getPublishedSpace,
  getSpace,
} from '@/utils/learningUtils';

export function ProgressPage() {
  const { state, showToast } = useApp();
  const navigate = useNavigate();
  const [progressRange, setProgressRange] = useState<'7d' | '30d'>('7d');
  const [historyFilter, setHistoryFilter] = useState<'ALL' | 'unit' | 'skill' | 'practice'>('ALL');

  if (!state) return null;
  const s = state;
  const pub = getPublishedSpace(s);
  const masteredVocab = pub.vocab.filter(v => v.mastered).length;
  const masteredGram = pub.grammarPatterns.filter(g => g.mastered).length;
  const avgScore = getAverageTestScore(getSpace(s));
  const avgGrade = avgScore !== null ? classifyScore(avgScore) : null;
  const active = getCurrentActiveLesson(s);
  const curUnit = active?.unit;
  const curLesson = active?.lesson;
  const realSkills = computeSkillMetrics(pub);
  const skillList = [realSkills.listening, realSkills.speaking, realSkills.reading, realSkills.writing];

  const thisWeekSum = pub.progress.weeklyMin.reduce((a, b) => a + b, 0);
  const monthlyPrev = pub.progress.monthlyWeeks || [68, 82, 91];
  const chartData =
    progressRange === '7d'
      ? pub.progress.weeklyMin.map((v, i) => ({
          lbl: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][i],
          val: v,
          today: i === pub.progress.weeklyMin.length - 1,
        }))
      : [
          ...monthlyPrev.map((v, i) => ({ lbl: `Tuần ${i + 1}`, val: v, today: false })),
          { lbl: 'Tuần này', val: thisWeekSum, today: true },
        ];
  const chartMax = Math.max(15, ...chartData.map(d => d.val));

  const filteredHist = pub.progress.history.filter(h => {
    if (historyFilter === 'ALL') return true;
    if (historyFilter === 'unit') return h.examCategory === 'unit_checkpoint';
    if (historyFilter === 'skill')
      return h.examCategory === 'skill_test' || h.examCategory === 'level_full' || h.examCategory === 'quick5';
    return h.type !== 'Kiểm tra';
  });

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
          · Từ đã thuộc: <strong>{masteredVocab}/{pub.vocab.length}</strong> · Chuỗi học: <strong>{s.settings.streak} ngày</strong>
        </p>
      </div>

      <div className="card row between no-print">
        <div>
          <span className="badge primary">Vị trí hiện tại trên Lộ trình</span>
          <h2 style={{ marginTop: 4 }}>
            {curUnit ? `Khóa ${curUnit.level} › ${curUnit.code} · ${curLesson?.shortTitle || curUnit.title}` : 'Tiếng Anh A1–B2'}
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
          <span className="kpi-num">{masteredVocab}/{pub.vocab.length}</span>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem' }}>Ngữ pháp nắm vững</span>
          <span className="kpi-num">{masteredGram}/{pub.grammarPatterns.length}</span>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem' }}>Chuỗi học tập</span>
          <span className="kpi-num" style={{ color: 'var(--color-status-warning)' }}>{s.settings.streak} ngày</span>
        </div>
      </div>

      {/* Per-Course Progress Breakdown */}
      <div className="card col" style={{ gap: 12 }}>
        <div className="sec-heading">Tiến độ theo từng Khóa học (CEFR A1–B2)</div>
        <div className="grid-4">
          {pub.courses.map(c => {
            const pct = getCourseProgress(pub, c);
            return (
              <div
                key={c.id}
                className="card subtle col"
                style={{ padding: '12px 14px', gap: 6, cursor: 'pointer' }}
                onClick={() => navigate(`/app/path/${c.level}`)}
              >
                <div className="row between">
                  <span className="badge primary">CEFR {c.level}</span>
                  <strong>{pct}%</strong>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{c.name}</div>
                <div className="prog-track">
                  <div className={`prog-fill ${pct === 100 ? 'success' : ''}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid-2">
        <div className="card col" style={{ gap: 14 }}>
          <div className="row between">
            <h3>Tiến độ 4 kỹ năng</h3>
            <span className="badge neutral">Tính từ bài chuẩn đã nộp</span>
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
                  <span className={`badge ${h.type === 'Kiểm tra' ? 'primary' : h.type === 'Luyện viết' ? 'purple' : 'accent'}`}>
                    {h.type}
                  </span>
                  <div>
                    <div style={{ fontWeight: 700 }}>{h.title}</div>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>{h.date}</div>
                  </div>
                </div>
                <div className="row">
                  <strong>{h.score || h.scoreText}</strong>
                  <span className={`badge ${h.tone || 'primary'}`}>{h.grade}</span>
                  {h.testId && (
                    <button
                      className="btn btn-ghost btn-sm no-print"
                      onClick={() => navigate(`/app/assessment/take/${h.testId}`)}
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
