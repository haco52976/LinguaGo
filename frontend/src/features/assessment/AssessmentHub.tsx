import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '@/components/common/Icons';
import { useSyncOverview } from '@/hooks/useSyncOverview';
import { linguagoApi, type SyncPath } from '@/services/linguagoApi';
import type { AppState, LanguageSpace } from '@/types/linguago';
import {
  GRADE_LABEL,
  cefrPillClass,
  scoreTone,
  type ExamBriefingTarget,
  type PgHistoryItem,
  type PgTestItem,
} from './assessmentTypes';

interface AssessmentHubProps {
  appState: AppState;
  pub: LanguageSpace;
  pgTests: PgTestItem[];
  pgHistory: PgHistoryItem[];
  onRequestBriefing: (target: ExamBriefingTarget) => void;
}

export function AssessmentHub({ appState, pgTests, pgHistory, onRequestBriefing }: AssessmentHubProps) {
  const navigate = useNavigate();
  const userLevel = appState.user.level || 'A1';
  const { data: sync } = useSyncOverview(userLevel);
  const [syncPath, setSyncPath] = useState<SyncPath | null>(null);

  useEffect(() => {
    let active = true;
    linguagoApi.getSyncPath().then(d => active && setSyncPath(d)).catch(() => undefined);
    return () => { active = false; };
  }, []);

  const allPathUnits = (syncPath?.levels || []).flatMap(l => l.units);
  const completedStages = allPathUnits.filter(u => u.percent >= 100).length;
  const totalStages = allPathUnits.length || 8;

  const recStage = sync?.recommendedUnit || allPathUnits[0] || null;
  const recLevel = recStage?.level || userLevel;
  const recStagePgTest = pgTests.find(t => t.level === recLevel && t.question_count >= 10) || pgTests.find(t => t.question_count >= 10) || pgTests[0] || null;
  const quickPgTest = pgTests.find(t => t.id === 2 || t.question_count === 5) || pgTests.find(t => t.level === userLevel) || pgTests[0] || null;

  const totalMockExams = pgTests.length;
  const levelCounts = ['A1', 'A2', 'B1', 'B2'].map(lv => ({
    lv,
    count: pgTests.filter(t => t.level === lv).length,
  }));

  const mergedRecent = pgHistory.slice(0, 3).map(h => ({
    key: `pg-${h.attempt_id}`,
    title: h.test_title.replace(/\s*\(\d+\s*câu\)\s*$/i, '').trim(),
    level: h.level,
    score10: h.score10,
    gradeLabel: GRADE_LABEL[h.grade] || h.grade,
    time: h.submitted_at,
  }));

  return (
    <div className="col" style={{ gap: 18 }}>
      {/* TIER 1A: COMPACT HEADER */}
      <div className="as-hub-header">
        <div>
          <h1 style={{ fontSize: '1.58rem', margin: 0 }}>Trung tâm Kiểm tra &amp; Đánh giá</h1>
          <p className="muted" style={{ marginTop: 4, fontSize: '0.92rem' }}>
            Chọn đúng mục tiêu thi của bạn — khi bắt đầu làm bài, hệ thống sẽ chuyển sang phòng thi toàn màn hình tập trung tuyệt đối.
          </p>
        </div>
        <div className="row wrap" style={{ gap: 8 }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => window.dispatchEvent(new Event('linguago:open-placement'))}
          >
            <Icon name="sparkles" size={15} /> Kiểm tra xếp lớp
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/app/assessment/mistakes')}>
            <Icon name="book" size={15} /> Sổ lỗi sai
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/app/assessment/history')}>
            <Icon name="clock" size={15} /> Lịch sử thi
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/app/progress')}>
            <Icon name="chart" size={15} /> Báo cáo PDF
          </button>
        </div>
      </div>

      {/* TIER 1B: 70/30 ONE-CLICK ACTION STRIP */}
      <div className="as-action-strip">
        <div className="as-strip-primary">
          <div className="row" style={{ gap: 12, alignItems: 'center', minWidth: 0 }}>
            <span className="as-icon-tile amber">
              <Icon name="trophy" size={22} />
            </span>
            <div className="col" style={{ gap: 3, minWidth: 0 }}>
              <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                <span className="badge warning">Gợi ý theo Lộ trình</span>
                <span className={cefrPillClass(recLevel)}>CEFR {recLevel}</span>
              </div>
              <strong style={{ fontSize: '1.02rem' }}>{recStage?.title || `Chặng nền tảng ${recLevel}`}</strong>
              <span className="muted" style={{ fontSize: '0.84rem' }}>
                Tiến độ chặng {recStage?.percent ?? 0}% · {recStagePgTest ? `${recStagePgTest.question_count} câu · ${recStagePgTest.duration_mins} phút` : 'Đề kiểm tra chuẩn'} · Đạt ≥ 6.5/10
              </span>
            </div>
          </div>
          <button
            className="btn btn-primary"
            style={{ flexShrink: 0 }}
            onClick={() => {
              if (recStagePgTest) {
                onRequestBriefing({
                  source: 'pg',
                  id: String(recStagePgTest.id),
                  title: recStagePgTest.title.replace(/\s*\(\d+\s*câu\)\s*$/i, '').trim(),
                  level: recStagePgTest.level,
                  categoryLabel: `TOEIC ${recStagePgTest.level}`,
                  questionCount: recStagePgTest.question_count,
                  durationMins: recStagePgTest.duration_mins,
                  passScore: 6.5,
                });
              } else {
                navigate('/app/assessment/mock-exams');
              }
            }}
          >
            Thi thử {recLevel} →
          </button>
        </div>

        <div className="as-strip-quick">
          <div className="row between" style={{ alignItems: 'center' }}>
            <span className="badge primary">⚡ Quiz nhanh 5 câu</span>
            <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
              {quickPgTest ? `${quickPgTest.question_count} câu · ${quickPgTest.duration_mins} phút` : '5 câu · 5 phút'}
            </span>
          </div>
          <strong style={{ fontSize: '0.98rem' }}>Phản xạ nhanh TOEIC</strong>
          <p className="muted" style={{ fontSize: '0.82rem', margin: 0 }}>
            Làm nhanh 5 câu trắc nghiệm, lưu điểm và tự động gom câu sai vào Sổ lỗi sai.
          </p>
          <button
            className="btn as-btn-soft btn-sm"
            style={{ marginTop: 2, alignSelf: 'flex-start' }}
            onClick={() =>
              quickPgTest
                ? navigate(`/exam/pg/${quickPgTest.id}?mode=exam`)
                : navigate('/app/assessment/mock-exams')
            }
          >
            Làm ngay 5 câu →
          </button>
        </div>
      </div>

      {/* TIER 1C: SYMMETRIC 2x2 BENTO PORTAL GRID (4 PILLARS) */}
      <div className="as-bento-grid">
        {/* Pillar 1: Unit Checkpoints */}
        <button
          type="button"
          className="as-portal-card"
          onClick={() => navigate('/app/path')}
        >
          <div className="row between" style={{ width: '100%' }}>
            <span className="as-icon-tile sky"><Icon name="map" size={22} /></span>
            <span className="badge primary">{completedStages}/{totalStages} chặng hoàn thành</span>
          </div>
          <div className="col" style={{ gap: 4, width: '100%' }}>
            <h3>Cột mốc theo Lộ trình</h3>
            <p className="muted">
              Theo dõi và vượt qua các chặng học tập từ A1 đến B2 trên lộ trình cá nhân của bạn.
            </p>
          </div>
          <div className="as-portal-foot">
            <div className="as-mini-progress">
              <div style={{ width: `${Math.round((completedStages / Math.max(1, totalStages)) * 100)}%` }} />
            </div>
            <span className="as-portal-link">Mở lộ trình ({totalStages} chặng) →</span>
          </div>
        </button>

        {/* Pillar 2: TOEIC & CEFR Standardized Mock Exams */}
        <button
          type="button"
          className="as-portal-card"
          onClick={() => navigate('/app/assessment/mock-exams')}
        >
          <div className="row between" style={{ width: '100%' }}>
            <span className="as-icon-tile indigo"><Icon name="clipboard" size={22} /></span>
            <span className="badge purple">{totalMockExams} bộ đề chuẩn</span>
          </div>
          <div className="col" style={{ gap: 4, width: '100%' }}>
            <h3>Bộ đề TOEIC &amp; Tổng hợp CEFR</h3>
            <p className="muted">
              Thi thử chuẩn giờ với đề TOEIC Part 5–6 và đề tổng hợp 4 kỹ năng phân tầng rõ từ A1 đến B2.
            </p>
          </div>
          <div className="as-portal-foot">
            <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
              {levelCounts.map(x => (
                <span key={x.lv} className={cefrPillClass(x.lv)}>
                  {x.lv} · {x.count}
                </span>
              ))}
            </div>
            <span className="as-portal-link">Chọn bộ đề →</span>
          </div>
        </button>

        {/* Pillar 3: 4 Skill Drills */}
        <button
          type="button"
          className="as-portal-card"
          onClick={() => navigate('/app/assessment/skills')}
        >
          <div className="row between" style={{ width: '100%' }}>
            <span className="as-icon-tile emerald"><Icon name="layers" size={22} /></span>
            <span className="badge success">4 kỹ năng cốt lõi</span>
          </div>
          <div className="col" style={{ gap: 4, width: '100%' }}>
            <h3>Kiểm tra Chuyên sâu Kỹ năng</h3>
            <p className="muted">
              Lọc theo cấp độ A1–B2 và tập trung đánh giá riêng từng mảng: Từ vựng, Ngữ pháp, Đọc hiểu hoặc Nghe hiểu.
            </p>
          </div>
          <div className="as-portal-foot">
            <div className="row muted" style={{ gap: 10, fontSize: '0.8rem', fontWeight: 600 }}>
              <span>Từ vựng</span>·<span>Ngữ pháp</span>·<span>Đọc</span>·<span>Nghe</span>
            </div>
            <span className="as-portal-link">Chọn kỹ năng →</span>
          </div>
        </button>

        {/* Pillar 4: 2,258 Part 5 Question Bank */}
        <button
          type="button"
          className="as-portal-card"
          onClick={() => navigate('/app/assessment/part5-bank')}
        >
          <div className="row between" style={{ width: '100%' }}>
            <span className="as-icon-tile violet"><Icon name="grid" size={22} /></span>
            <span className="badge warning">2.258 câu hỏi</span>
          </div>
          <div className="col" style={{ gap: 4, width: '100%' }}>
            <h3>Kho Luyện nhanh TOEIC Part 5</h3>
            <p className="muted">
              Tra cứu, lọc cấp độ và luyện tập từng câu trắc nghiệm Part 5 có đáp án &amp; giải thích tức thì theo trang.
            </p>
          </div>
          <div className="as-portal-foot">
            <div className="row muted" style={{ gap: 8, fontSize: '0.8rem', fontWeight: 600 }}>
              <span>Từ loại</span>·<span>Chia thì</span>·<span>Giới từ</span>·<span>Mệnh đề</span>
            </div>
            <span className="as-portal-link">Mở kho câu hỏi →</span>
          </div>
        </button>
      </div>

      {/* TIER 1D: COMPACT HISTORY PEEK (MAX 3 ROWS) */}
      <div className="card col" style={{ gap: 10, padding: '16px 20px' }}>
        <div className="row between">
          <div className="row" style={{ gap: 8 }}>
            <strong style={{ fontSize: '0.96rem' }}>Lượt thi gần đây</strong>
            <span className="muted" style={{ fontSize: '0.82rem' }}>Hiển thị 3 kết quả mới nhất</span>
          </div>
          <button
            className="btn btn-ghost btn-sm"
            style={{ color: 'var(--color-brand-primary)', fontWeight: 700 }}
            onClick={() => navigate('/app/assessment/history')}
          >
            Xem toàn bộ lịch sử →
          </button>
        </div>

        {mergedRecent.length > 0 ? (
          <div className="col" style={{ gap: 6 }}>
            {mergedRecent.map(item => (
              <div key={item.key} className="as-history-row">
                <div className="row" style={{ gap: 10, minWidth: 0 }}>
                  <span className={cefrPillClass(item.level)}>{item.level}</span>
                  <span className="as-history-title">{item.title}</span>
                </div>
                <div className="row" style={{ gap: 10, flexShrink: 0 }}>
                  <span className={`badge ${scoreTone(item.score10)}`}>
                    {item.score10}/10 · {item.gradeLabel}
                  </span>
                  <span className="muted" style={{ fontSize: '0.8rem' }}>{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="muted" style={{ fontSize: '0.86rem', padding: '6px 0' }}>
            Bạn chưa có lượt thi nào gần đây — hãy bắt đầu một đề kiểm tra phía trên!
          </div>
        )}
      </div>
    </div>
  );
}
