import { useCallback, useEffect, useState } from 'react';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import {
  AdminBreakdownChart,
  AdminContentMatrixChart,
  AdminTimeSeriesChart,
} from '@/features/admin/AdminCharts';
import { ACTION_TYPE_LABELS, TARGET_TYPE_LABELS } from '@/features/admin/adminFormatters';
import { type AdminAnalyticsData, linguagoApi } from '@/services/linguagoApi';

type RangeKey = '7d' | '30d' | '8w';
type CsvType = 'overview' | 'content' | 'users' | 'exams' | 'audit';

const RANGE_OPTIONS: Array<{ key: RangeKey; label: string }> = [
  { key: '7d', label: '7 ngày' },
  { key: '30d', label: '30 ngày' },
  { key: '8w', label: '8 tuần' },
];

const CSV_TYPES: Array<{ key: CsvType; label: string }> = [
  { key: 'overview', label: 'Tổng hợp theo kỳ' },
  { key: 'content', label: 'Ma trận học liệu A1–B2' },
  { key: 'users', label: 'Danh sách người dùng' },
  { key: 'exams', label: 'Hiệu suất 16 đề thi' },
  { key: 'audit', label: 'Nhật ký quản trị' },
];

function DeltaBadge({ delta }: { delta: number }) {
  const tone = delta > 0 ? 'success' : delta < 0 ? 'danger' : 'neutral';
  const prefix = delta > 0 ? '+' : '';
  return (
    <span className={`badge ${tone}`} title="So với kỳ liền trước">
      {prefix}
      {delta}%
    </span>
  );
}

export function AdminOverviewDashboard({
  onNavigateTab,
}: {
  onNavigateTab: (tab: string, opts?: { level?: string; status?: string }) => void;
}) {
  const { showToast } = useApp();
  const [range, setRange] = useState<RangeKey>('30d');
  const [excludeTest, setExcludeTest] = useState(false);
  const [csvType, setCsvType] = useState<CsvType>('overview');
  const [exporting, setExporting] = useState(false);
  const [data, setData] = useState<AdminAnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await linguagoApi.adminPgAnalytics({ range, excludeTest });
      setData(res);
    } catch {
      setError('Không thể tải dữ liệu phân tích tổng quan. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  }, [range, excludeTest]);

  useEffect(() => {
    void loadAnalytics();
  }, [loadAnalytics]);

  const handleExportCsv = async () => {
    setExporting(true);
    try {
      const filename = await linguagoApi.adminPgExportCsv({ type: csvType, range, excludeTest });
      showToast(`Đã xuất báo cáo CSV: ${filename}`);
    } catch {
      showToast('Không thể xuất tệp CSV.');
    } finally {
      setExporting(false);
    }
  };

  const k = data?.kpis;
  const ops = data?.operations;

  return (
    <div className="col" style={{ gap: 18 }}>
      {/* Print-only report metadata header */}
      <div className="print-only" style={{ display: 'none' }}>
        <strong>Báo cáo Tổng quan LinguaGo Admin</strong>
        <div className="muted" style={{ fontSize: '0.84rem', marginTop: 4 }}>
          Kỳ thống kê: {RANGE_OPTIONS.find((r) => r.key === range)?.label || range} · Phạm vi:{' '}
          {excludeTest ? 'Chỉ học viên thực (đã ẩn tài khoản kiểm thử)' : 'Tất cả tài khoản'}
          {data?.generatedAt ? ` · Cập nhật: ${new Date(data.generatedAt).toLocaleString('vi-VN')}` : ''}
        </div>
      </div>

      {/* Executive Control Bar */}
      <div className="card adm-toolbar row between wrap no-print" style={{ gap: 12, padding: '14px 16px' }}>
        <div className="row wrap" style={{ gap: 10, alignItems: 'center' }}>
          <div className="adm-seg-group" role="group" aria-label="Chọn khoảng thời gian thống kê">
            {RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                data-range={opt.key}
                className={`adm-seg-btn ${range === opt.key ? 'active' : ''}`}
                onClick={() => setRange(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <label className="adm-toggle-label">
            <input
              type="checkbox"
              checked={excludeTest}
              onChange={(e) => setExcludeTest(e.target.checked)}
            />
            <span>
              Ẩn tài khoản kiểm thử
              {k ? ` (${k.activeLearners.testAccountCount})` : ''}
            </span>
          </label>
        </div>

        <div className="row wrap no-print" style={{ gap: 8 }}>
          <select
            className="select"
            aria-label="Chọn loại báo cáo CSV"
            style={{ width: 196 }}
            value={csvType}
            onChange={(e) => setCsvType(e.target.value as CsvType)}
          >
            {CSV_TYPES.map((t) => (
              <option key={t.key} value={t.key}>
                {t.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={exporting}
            onClick={() => void handleExportCsv()}
          >
            <Icon name="download" size={14} /> {exporting ? 'Đang xuất...' : 'Xuất CSV'}
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => window.print()}
          >
            <Icon name="fileText" size={14} /> In / Xuất PDF
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="card row between wrap"
          style={{
            padding: '12px 16px',
            borderColor: 'var(--color-status-danger)',
            background: 'var(--color-status-danger-soft)',
            color: 'var(--color-status-danger-text)',
          }}
        >
          <span>{error}</span>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => void loadAnalytics()}>
            Thử lại
          </button>
        </div>
      )}

      {loading && !data ? (
        <div className="card muted" style={{ padding: 36, textAlign: 'center' }}>
          Đang tổng hợp dữ liệu thống kê thực tế...
        </div>
      ) : data && k && ops ? (
        <>
          {/* 4 Executive KPI Cards with real WoW / MoM Deltas */}
          <div className="grid-4">
            <div className="card adm-kpi-card col">
              <div className="row between">
                <span className="muted adm-kpi-label">Học viên hoạt động</span>
                <DeltaBadge delta={k.activeLearners.deltaPct} />
              </div>
              <div className="kpi-num">{k.activeLearners.current.toLocaleString()}</div>
              <div className="muted adm-kpi-sub">
                +{k.activeLearners.newSignups} đăng ký mới · {k.activeLearners.scopedLearners} học viên
                {excludeTest ? ' thực' : ` (${k.activeLearners.totalUsers} tài khoản)`}
              </div>
            </div>

            <div className="card adm-kpi-card col">
              <div className="row between">
                <span className="muted adm-kpi-label">Thời lượng &amp; Thẻ SM-2</span>
                <DeltaBadge delta={k.studyEffort.deltaPct} />
              </div>
              <div className="kpi-num">{k.studyEffort.totalMinutes.toLocaleString()} <span className="adm-kpi-unit">phút</span></div>
              <div className="muted adm-kpi-sub">
                {k.studyEffort.totalCards.toLocaleString()} thẻ ôn · Đạt mục tiêu ngày: <strong>{k.studyEffort.goalMetRate}%</strong>
              </div>
            </div>

            <div className="card adm-kpi-card col">
              <div className="row between">
                <span className="muted adm-kpi-label">Lượt kiểm tra &amp; Điểm TB</span>
                <DeltaBadge delta={k.assessments.deltaPct} />
              </div>
              <div className="row between" style={{ alignItems: 'baseline', gap: 6 }}>
                <span className="kpi-num">{k.assessments.attempts.toLocaleString()}</span>
                <span className="badge primary" style={{ whiteSpace: 'nowrap' }}>
                  {k.assessments.avgScore10 !== null
                    ? k.assessments.attempts === 0 && k.assessments.allTimeAttempts > 0
                      ? `TB tích lũy ${k.assessments.avgScore10}/10`
                      : `TB ${k.assessments.avgScore10}/10`
                    : '—'}
                </span>
              </div>
              <div className="muted adm-kpi-sub">
                {k.assessments.attempts === 0 && k.assessments.allTimeAttempts > 0
                  ? `Tích lũy ${k.assessments.allTimeAttempts} lượt · Đạt: ${k.assessments.passRate}% · ${k.assessments.publishedExams} đề`
                  : (
                    <>
                      Tỷ lệ đạt (≥5.0): <strong>{k.assessments.passRate}%</strong> · {k.assessments.publishedExams} đề xuất bản
                    </>
                  )}
              </div>
            </div>

            <div className="card adm-kpi-card col">
              <div className="row between" style={{ flexWrap: 'nowrap', gap: 6 }}>
                <span className="muted adm-kpi-label">Sức khỏe học liệu</span>
                <span className={`badge ${k.contentHealth.draftLessons > 0 ? 'warning' : 'success'}`} style={{ whiteSpace: 'nowrap' }}>
                  {k.contentHealth.draftLessons > 0 ? `${k.contentHealth.draftLessons} nháp` : '100% xuất bản'}
                </span>
              </div>
              <div className="kpi-num">
                {k.contentHealth.publishedLessons}
                <span className="adm-kpi-unit">/{k.contentHealth.totalLessons} bài</span>
              </div>
              <div className="muted adm-kpi-sub">
                {k.contentHealth.cmsActionsInRange} thao tác CMS · CTR nhắc học: <strong>{k.contentHealth.reminderCtr}%</strong>
              </div>
            </div>
          </div>

          {/* Chart 1: Full-width Time Series */}
          <div className="card" style={{ padding: 18 }}>
            <AdminTimeSeriesChart data={data.timeSeries} />
          </div>

          {/* Chart 2 + Chart 3 */}
          <div className="adm-two-col">
            <div className="card" style={{ padding: 18 }}>
              <AdminContentMatrixChart
                matrix={data.contentMatrix}
                onSelectLevel={(lv) => onNavigateTab('lessons', { level: lv })}
              />
            </div>

            <div className="card col" style={{ padding: 18, gap: 16 }}>
              <AdminBreakdownChart
                learnersByLevel={data.learnerAndExam.learnersByLevel}
                examGrades={data.learnerAndExam.examGradeDistribution}
              />

              <div className="col" style={{ gap: 8, paddingTop: 12, borderTop: '1px solid var(--color-border-default)' }}>
                <div className="row between">
                  <strong style={{ fontSize: '0.92rem' }}>Hiệu suất bộ đề kiểm tra ({data.learnerAndExam.examPerformance.length} đề)</strong>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm no-print"
                    onClick={() => onNavigateTab('questions')}
                  >
                    Quản lý đề thi →
                  </button>
                </div>
                <div className="tbl-wrap adm-exam-scroll">
                  <table className="data-tbl">
                    <thead>
                      <tr>
                        <th>Đề thi</th>
                        <th>CEFR</th>
                        <th>Số câu</th>
                        <th>Lượt thi</th>
                        <th>Điểm TB</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.learnerAndExam.examPerformance.map((ex) => (
                        <tr key={ex.id}>
                          <td data-label="Đề thi" style={{ fontWeight: 600 }}>{ex.title}</td>
                          <td data-label="CEFR"><span className="badge primary">{ex.level}</span></td>
                          <td data-label="Số câu" className="mono">{ex.question_count}</td>
                          <td data-label="Lượt thi" className="mono">{ex.attempts}</td>
                          <td data-label="Điểm TB">
                            {ex.avg_score !== null ? (
                              <span className={`badge ${ex.avg_score >= 7 ? 'success' : ex.avg_score >= 5 ? 'warning' : 'danger'}`}>
                                {ex.avg_score}/10
                              </span>
                            ) : (
                              <span className="muted">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Chart 4: Reminder Funnel + Data Quality Alerts + Top Learners + Recent Audit */}
          <div className="adm-two-col">
            <div className="card col" style={{ padding: 18, gap: 14 }}>
              <div>
                <strong style={{ fontSize: '0.96rem' }}>Phễu nhắc học &amp; Cảnh báo chất lượng dữ liệu</strong>
                <div className="muted" style={{ fontSize: '0.8rem' }}>
                  Theo dõi tỷ lệ chuyển đổi nhắc học (UC-25) và các hạng mục cần rà soát
                </div>
              </div>

              <div className="adm-funnel-box">
                <div className="row between" style={{ fontSize: '0.84rem' }}>
                  <span>Thông báo đã gửi ({ops.reminderFunnel.learnersReminded} học viên)</span>
                  <strong className="mono">{ops.reminderFunnel.sent.toLocaleString()}</strong>
                </div>
                <div className="adm-progress-track">
                  <div className="adm-progress-fill primary" style={{ width: ops.reminderFunnel.sent > 0 ? '100%' : '0%' }} />
                </div>
                <div className="row between" style={{ fontSize: '0.84rem', marginTop: 6 }}>
                  <span>Học viên bấm &quot;Học ngay&quot;</span>
                  <strong className="mono">
                    {ops.reminderFunnel.clicked.toLocaleString()} ({ops.reminderFunnel.ctr}% CTR)
                  </strong>
                </div>
                <div className="adm-progress-track">
                  <div
                    className="adm-progress-fill success"
                    style={{ width: `${Math.min(100, ops.reminderFunnel.ctr)}%` }}
                  />
                </div>
              </div>

              <div className="col" style={{ gap: 8 }}>
                <div className="adm-alert-row">
                  <span className={`badge ${ops.qualityChecks.draftLessons > 0 ? 'warning' : 'success'}`}>
                    {ops.qualityChecks.draftLessons} bài nháp
                  </span>
                  <span className="muted" style={{ fontSize: '0.84rem', flex: 1 }}>
                    Bài học chưa xuất bản ra giao diện học viên
                  </span>
                  {ops.qualityChecks.draftLessons > 0 && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm no-print"
                      onClick={() => onNavigateTab('lessons', { status: 'Nhap' })}
                    >
                      Kiểm tra
                    </button>
                  )}
                </div>

                <div className="adm-alert-row">
                  <span className={`badge ${ops.qualityChecks.brokenBr02Questions > 0 ? 'danger' : 'success'}`}>
                    {ops.qualityChecks.brokenBr02Questions} lỗi BR-02
                  </span>
                  <span className="muted" style={{ fontSize: '0.84rem', flex: 1 }}>
                    Kiểm định toàn bộ câu hỏi có đủ 4 phương án và đúng 1 đáp án đúng
                  </span>
                </div>

                <div className="adm-alert-row">
                  <span className={`badge ${ops.qualityChecks.inactiveLearners > 0 ? 'neutral' : 'success'}`}>
                    {ops.qualityChecks.inactiveLearners} chưa học
                  </span>
                  <span className="muted" style={{ fontSize: '0.84rem', flex: 1 }}>
                    Học viên trong phạm vi lọc chưa ghi nhận phút học nào ({ops.qualityChecks.testAccounts} tài khoản kiểm thử)
                  </span>
                </div>
              </div>
            </div>

            <div className="card col" style={{ padding: 18, gap: 14 }}>
              <div className="row between">
                <strong style={{ fontSize: '0.96rem' }}>Học viên tích cực &amp; Hoạt động quản trị gần nhất</strong>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm no-print"
                  onClick={() => onNavigateTab('audit')}
                >
                  Xem tất cả nhật ký →
                </button>
              </div>

              <div className="col" style={{ gap: 6 }}>
                <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase' }}>
                  Top 5 học viên theo thời lượng học
                </span>
                {ops.topLearners.length === 0 ? (
                  <span className="muted" style={{ fontSize: '0.84rem' }}>Chưa có học viên trong phạm vi lọc.</span>
                ) : (
                  <div className="tbl-wrap">
                    <table className="data-tbl">
                      <thead>
                        <tr>
                          <th>Học viên</th>
                          <th>CEFR</th>
                          <th>Phút học</th>
                          <th>Thẻ ôn</th>
                          <th>Chuỗi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ops.topLearners.map((u) => (
                          <tr key={u.id}>
                            <td data-label="Học viên">
                              <div style={{ fontWeight: 600 }}>{u.name}</div>
                              <div className="muted" style={{ fontSize: '0.76rem' }}>{u.email}</div>
                            </td>
                            <td data-label="CEFR"><span className="badge primary">{u.level}</span></td>
                            <td data-label="Phút học" className="mono" style={{ whiteSpace: 'nowrap' }}>{u.total_minutes}p</td>
                            <td data-label="Thẻ ôn" className="mono" style={{ whiteSpace: 'nowrap' }}>{u.total_cards}</td>
                            <td data-label="Chuỗi" className="mono" style={{ whiteSpace: 'nowrap' }}>{u.streak} ngày</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="col" style={{ gap: 6 }}>
                <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase' }}>
                  5 thao tác CMS gần nhất
                </span>
                {ops.recentAudits.length === 0 ? (
                  <span className="muted" style={{ fontSize: '0.84rem' }}>Chưa có bản ghi nhật ký.</span>
                ) : (
                  <div className="col" style={{ gap: 6 }}>
                    {ops.recentAudits.map((a) => (
                      <div key={a.id} className="adm-audit-mini row between wrap" style={{ gap: 8 }}>
                        <div className="row wrap" style={{ gap: 6 }}>
                          <span className="badge neutral">{TARGET_TYPE_LABELS[a.target_type] || a.target_type}</span>
                          <span className={`badge ${a.action_type.startsWith('Xoa') ? 'danger' : a.action_type === 'Them' ? 'success' : 'primary'}`}>
                            {ACTION_TYPE_LABELS[a.action_type] || a.action_type}
                          </span>
                          <span style={{ fontSize: '0.83rem' }}>{a.action}</span>
                        </div>
                        <span className="mono muted" style={{ fontSize: '0.76rem' }}>{a.time}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
