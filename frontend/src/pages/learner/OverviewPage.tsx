import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { GogoMascot } from '@/components/common/Illustrations';
import { linguagoApi } from '@/services/linguagoApi';
import {
  classifyScore,
  getAverageTestScore,
  getCurrentActiveLesson,
  getPublishedSpace,
  getSpace,
  getUnitProgress,
  shouldShowReminderBanner,
} from '@/utils/learningUtils';

export function OverviewPage() {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();

  if (!state) return null;
  const s = state;
  const pub = getPublishedSpace(s);
  const lv = s.user.level || 'A2';
  const lvVocab = pub.vocab.filter(v => v.level === lv);
  const lvMastered = lvVocab.filter(v => v.mastered).length;
  const totalMastered = pub.vocab.filter(v => v.mastered).length;
  const lvDue = lvVocab.filter(v => v.due).length;
  const allDue = pub.vocab.filter(v => v.due).length;

  const pctGoal = Math.min(100, Math.round((s.settings.learnedMinToday / s.settings.dailyGoalMin) * 100));
  const showReminder = shouldShowReminderBanner(s.settings);
  const avgScore = getAverageTestScore(getSpace(s));
  const avgGrade = avgScore !== null ? classifyScore(avgScore) : null;

  const active = getCurrentActiveLesson(s);
  const curUnit = active?.unit;
  const curLesson = active?.lesson;
  const curUnitPct = curUnit ? getUnitProgress(curUnit, pub.progress) : 0;
  const refs = curLesson?.refs || {};
  const doneSkills = curLesson ? pub.progress.lessons[curLesson.id]?.completedSkills || [] : [];

  const lessonSkills = curLesson
    ? [
        { key: 'vocab', icon: 'layers', label: 'Từ vựng', route: `/app/vocab/review/${refs.vocabDeckId || 'deck-a2-5'}?lesson=${curLesson.id}&from=app` },
        { key: 'grammar', icon: 'git', label: 'Ngữ pháp', route: `/app/grammar/lesson/${refs.grammarLessonId || 'gl-a2-4'}?lesson=${curLesson.id}&from=app` },
        { key: 'reading', icon: 'book', label: 'Đọc hiểu', route: `/app/reading/${refs.readingId || 'rd-1'}?lesson=${curLesson.id}&from=app` },
        { key: 'writing', icon: 'pen', label: 'Luyện viết', route: `/app/writing/${refs.writingPromptId || 'wr-1'}?lesson=${curLesson.id}&from=app` },
        { key: 'listen-speak', icon: 'mic', label: 'Nghe & Nói', route: `/app/listen-speak/unit/${refs.listeningUnitId || 'lu-a2-2'}?lesson=${curLesson.id}&from=app` },
      ]
    : [];
  const nextSkill = lessonSkills.find(sk => !doneSkills.includes(sk.key)) || lessonSkills[0];

  const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const maxMin = Math.max(15, ...pub.progress.weeklyMin);

  const handleGoalChange = async (m: 5 | 10 | 15) => {
    const res = await linguagoApi.updateSettings({ dailyGoalMin: m });
    setState(res.state);
    showToast(`Đã cập nhật mục tiêu hằng ngày: ${m} phút/ngày.`);
  };

  const handleSnooze = async () => {
    const res = await linguagoApi.snoozeReminder();
    setState(res.state);
    showToast('Đã hẹn nhắc lại sau 30 phút.');
  };

  return (
    <div className="col" style={{ gap: 18 }}>
      <div className="card row between wrap" style={{ padding: '14px 20px', gap: 16 }}>
        <div className="row" style={{ gap: 14, alignItems: 'center' }}>
          <GogoMascot variant="welcome" size={80} alt="Linh vật Gogo đồng hành cùng mục tiêu hôm nay" />
          <div className="col" style={{ gap: 4 }}>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              <span className="badge primary">Xin chào, {s.user.name || 'Học viên'}</span>
              <span className="badge accent">Trình độ CEFR {lv}</span>
            </div>
            <strong style={{ fontSize: '1.05rem' }}>
              Hôm nay bạn đã học {s.settings.learnedMinToday}/{s.settings.dailyGoalMin} phút ({pctGoal}% mục tiêu)
            </strong>
            <span className="muted" style={{ fontSize: '0.84rem' }}>
              {lvDue > 0
                ? `Còn ${lvDue} từ cấp ${lv} đến hạn ôn tập và bài "${curLesson?.title || 'hiện tại'}" đang chờ.`
                : `Bạn đã hoàn thành từ đến hạn cấp ${lv} — tiếp tục lộ trình bên dưới nhé!`}
            </span>
          </div>
        </div>
        {curUnit && nextSkill && (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => navigate(nextSkill.route)}
          >
            Học tiếp ngay <Icon name="arrowRight" size={14} />
          </button>
        )}
      </div>

      {showReminder && (
        <div className="banner-warn">
          <div className="row">
            <Icon name="bell" size={20} />
            <div>
              <strong>
                Còn {Math.max(1, s.settings.dailyGoalMin - s.settings.learnedMinToday)} phút để giữ chuỗi{' '}
                {s.settings.streak} ngày!
              </strong>
              <div style={{ fontSize: '0.84rem', opacity: 0.9 }}>
                Đã đến giờ ôn tập ({s.settings.reminderTime}) · Bạn có <strong>{lvDue} từ cấp {lv}</strong> đến hạn.
              </div>
            </div>
          </div>
          <div className="row">
            <button className="btn btn-primary btn-sm" onClick={() => navigate(`/app/vocab/review/due?level=${lv}`)}>
              Ôn từ ngay
            </button>
            <button className="btn btn-ghost btn-sm" id="ov-snooze" onClick={handleSnooze}>
              Nhắc lại sau 30 phút
            </button>
          </div>
        </div>
      )}

      {/* 4 Clear KPIs */}
      <div className="grid-4">
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Từ đến hạn (Cấp {lv})</span>
          <div className="row between">
            <span className="kpi-num" style={{ color: lvDue > 0 ? 'var(--color-brand-primary)' : 'var(--color-status-success)' }}>
              {lvDue}
            </span>
            <span className={`badge ${lvDue > 0 ? 'primary' : 'success'}`}>Tổng A1–B2: {allDue}</span>
          </div>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Từ đã thuộc (Cấp {lv})</span>
          <div className="row between">
            <span className="kpi-num">
              {lvMastered}
              <span className="muted" style={{ fontSize: '0.95rem' }}>/{lvVocab.length}</span>
            </span>
            <span className="badge accent">Tổng: {totalMastered}/{pub.vocab.length}</span>
          </div>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Chuỗi học tập</span>
          <div className="row between">
            <span className="kpi-num" style={{ color: 'var(--color-status-warning)' }}>{s.settings.streak} ngày</span>
            <span className="badge warning">🔥 Duy trì</span>
          </div>
        </div>
        <div
          className="card col"
          style={{ gap: 4, cursor: 'pointer' }}
          onClick={() => navigate('/app/progress')}
          title="Xem chi tiết Tiến độ & Báo cáo"
        >
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Điểm TB kiểm tra ↗</span>
          <div className="row between">
            <span className="kpi-num">
              {avgScore !== null ? avgScore : '—'}
              <span className="muted" style={{ fontSize: '0.95rem' }}>/10</span>
            </span>
            <span className={`badge ${avgGrade ? avgGrade.tone : 'neutral'}`}>
              {avgGrade ? avgGrade.label : 'Chưa thi'}
            </span>
          </div>
        </div>
      </div>

      <div className="split-main">
        <div className="col" style={{ gap: 18 }}>
          {curUnit && curLesson && (
            <div className="hub-card highlight" style={{ padding: 22, gap: 14 }}>
              <div className="row between">
                <div className="row" style={{ gap: 8 }}>
                  <span className="badge primary">Đang học trên Lộ trình</span>
                  <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                    Khóa {curUnit.level} › {curUnit.code}
                  </span>
                </div>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/app/path/${curUnit.level}`)}>
                  Mở bản đồ {curUnit.level} →
                </button>
              </div>
              <div>
                <h2 style={{ fontSize: '1.3rem' }}>{curLesson.title}</h2>
                <p className="muted" style={{ fontSize: '0.9rem', marginTop: 4 }}>{curLesson.objective}</p>
              </div>
              <div className="row between" style={{ fontSize: '0.82rem' }}>
                <span className="muted">
                  Tiến độ {curUnit.code} ({doneSkills.length}/{lessonSkills.length} kỹ năng bài này)
                </span>
                <strong>{curUnitPct}%</strong>
              </div>
              <div className="prog-track">
                <div className="prog-fill accent" style={{ width: `${curUnitPct}%` }} />
              </div>

              <div className="row" style={{ gap: 8 }}>
                {lessonSkills.map(sk => {
                  const isDone = doneSkills.includes(sk.key);
                  const isNext = nextSkill?.key === sk.key;
                  return (
                    <button
                      key={sk.key}
                      className={`btn ${isNext ? 'btn-primary' : isDone ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
                      onClick={() => navigate(sk.route)}
                    >
                      <Icon name={sk.icon} size={14} /> {sk.label}{' '}
                      {isDone ? '✓' : isNext ? '· Tiếp theo' : ''}
                    </button>
                  );
                })}
              </div>

              <div className="row between" style={{ paddingTop: 8, borderTop: '1px solid var(--color-border-default)' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => navigate(nextSkill?.route || `/app/path/${curUnit.level}`)}
                >
                  Học tiếp: {nextSkill?.label || 'Bài học'} <Icon name="arrowRight" size={16} />
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => navigate(`/app/assessment/take/unit-${curUnit.id}`)}
                >
                  <Icon name="trophy" size={15} /> Thi Cúp {curUnit.code}
                </button>
              </div>
            </div>
          )}

          {/* Block 2: Daily Habits */}
          <div className="card col" style={{ gap: 12 }}>
            <div className="sec-heading">Thói quen củng cố hằng ngày</div>
            <div className="card subtle row between" style={{ padding: '14px 16px' }}>
              <div className="row">
                <span className="badge primary"><Icon name="layers" size={15} /></span>
                <div>
                  <div style={{ fontWeight: 700 }}>Ôn từ vựng đến hạn ({lvDue} từ cấp {lv})</div>
                  <div className="muted" style={{ fontSize: '0.82rem' }}>
                    Giữ trí nhớ dài hạn chỉ với 3–5 phút lật thẻ mỗi ngày
                  </div>
                </div>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => navigate(`/app/vocab/review/due?level=${lv}`)}>
                Ôn ngay
              </button>
            </div>

            <div className="card subtle row between" style={{ padding: '14px 16px' }}>
              <div className="row">
                <span className="badge accent"><Icon name="clipboard" size={15} /></span>
                <div>
                  <div style={{ fontWeight: 700 }}>Quiz phản xạ nhanh 5 câu</div>
                  <div className="muted" style={{ fontSize: '0.82rem' }}>
                    Kiểm tra nhanh kiến thức tổng hợp hoặc chọn đề theo từng kỹ năng
                  </div>
                </div>
              </div>
              <div className="row">
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/app/assessment/take/quick5')}>
                  Làm 5 câu
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/app/assessment')}>
                  Trung tâm Kiểm tra
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Daily Goal & Weekly Chart */}
        <div className="col" style={{ gap: 18 }}>
          <div className="card col" style={{ gap: 12 }}>
            <div className="row between">
              <h3>Mục tiêu hôm nay</h3>
              <span className={`badge ${pctGoal >= 100 ? 'success' : 'primary'}`}>
                {s.settings.learnedMinToday}/{s.settings.dailyGoalMin} phút
              </span>
            </div>
            <div className="prog-track">
              <div className={`prog-fill ${pctGoal >= 100 ? 'success' : ''}`} style={{ width: `${pctGoal}%` }} />
            </div>
            <div className="row between">
              <span className="muted" style={{ fontSize: '0.82rem' }}>Thời lượng mỗi ngày:</span>
              <div className="pill-group">
                {([5, 10, 15] as const).map(m => (
                  <button
                    key={m}
                    className={`pill-opt ${s.settings.dailyGoalMin === m ? 'active' : ''}`}
                    onClick={() => handleGoalChange(m)}
                  >
                    {m}p
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="card col" style={{ gap: 10 }}>
            <div className="row between">
              <h3>Phút học 7 ngày qua</h3>
              <button
                className="btn btn-ghost btn-sm"
                style={{ minHeight: 28, padding: '2px 8px' }}
                onClick={() => navigate('/app/progress')}
              >
                Báo cáo PDF →
              </button>
            </div>
            <div className="bar-chart">
              {pub.progress.weeklyMin.map((val, idx) => (
                <div key={days[idx]} className="bar-col">
                  <span style={{ fontWeight: 700, fontSize: '0.74rem' }}>{val}p</span>
                  <div
                    className={`bar-stick ${idx === pub.progress.weeklyMin.length - 1 ? 'today' : ''}`}
                    style={{ height: `${Math.max(12, Math.round((val / maxMin) * 100))}%` }}
                  />
                  <span>{days[idx]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
