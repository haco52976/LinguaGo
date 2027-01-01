import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { AdminOverviewDashboard } from '@/features/admin/AdminOverviewDashboard';
import {
  AdminPgAuditPanel,
  AdminPgLessonsPanel,
  AdminPgQuestionsPanel,
  AdminPgUsersPanel,
  AdminSystemHealthPanel,
} from '@/features/admin/AdminPgPanels';
import { AdminPgToeicPanel } from '@/features/admin/AdminPgToeicPanel';
import { type AdminStats, linguagoApi } from '@/services/linguagoApi';

type AdminTab = 'overview' | 'vocab' | 'lessons' | 'questions' | 'users' | 'audit' | 'system';

const VALID_TABS = new Set<AdminTab>(['overview', 'vocab', 'lessons', 'questions', 'users', 'audit', 'system']);

const TAB_META: Record<AdminTab, { title: string; subtitle: string; icon: string }> = {
  overview: {
    title: 'Tổng quan & Báo cáo',
    subtitle: 'Thống kê thực tế về tiến độ học viên, hiệu suất kiểm tra, cân bằng học liệu và sức khỏe vận hành',
    icon: 'chart',
  },
  vocab: {
    title: 'Kho từ vựng',
    subtitle: 'Quản lý từ vựng theo 81 bộ chủ đề CEFR A1–B2, hỗ trợ xóa tạm hoàn tác 6 giây',
    icon: 'layers',
  },
  lessons: {
    title: 'Khóa học & Bài học',
    subtitle: 'Điều phối bài học 5 kỹ năng theo cấp độ CEFR, kiểm soát xuất bản và bản nháp',
    icon: 'book',
  },
  questions: {
    title: 'Câu hỏi & Bộ đề kiểm tra',
    subtitle: 'Ngân hàng câu hỏi chuẩn 4 phương án / 1 đáp án đúng (BR-02) và quản lý 16 bộ đề thi',
    icon: 'clipboard',
  },
  users: {
    title: 'Quản lý người dùng',
    subtitle: 'Theo dõi chuỗi học sống, tiến độ từng học viên và quản lý trạng thái tài khoản',
    icon: 'user',
  },
  audit: {
    title: 'Nhật ký hệ thống',
    subtitle: 'Ghi nhận tự động toàn bộ thao tác thêm, sửa, xóa tạm, khôi phục và xuất bản nội dung',
    icon: 'fileText',
  },
  system: {
    title: 'Hệ thống AI & Nhắc học',
    subtitle: 'Chẩn đoán dịch vụ chấm điểm LLM, nhận dạng giọng nói STT, kho media và bộ lập lịch nhắc học',
    icon: 'shield',
  },
};

const INITIAL_STATS: AdminStats = {
  vocabCount: 0,
  deckCount: 0,
  lessonCount: 0,
  publishedLessonCount: 0,
  draftLessonCount: 0,
  questionCount: 0,
  examCount: 0,
  publishedExamCount: 0,
  userCount: 0,
  learnerCount: 0,
  testAccountCount: 0,
  auditCount: 0,
  reminderCount: 0,
  reminderClickedCount: 0,
};

export function AdminPortalPage() {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();
  const { tab: routeTab } = useParams<{ tab?: string }>();

  const activeTab: AdminTab =
    routeTab && VALID_TABS.has(routeTab as AdminTab) ? (routeTab as AdminTab) : 'overview';

  const [lessonFilterPreset, setLessonFilterPreset] = useState<{ level: string; status: string }>({
    level: 'ALL',
    status: 'ALL',
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [statsLoaded, setStatsLoaded] = useState(false);
  const [stats, setStats] = useState<AdminStats>(INITIAL_STATS);
  const [togglingTheme, setTogglingTheme] = useState(false);

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError(null);
    try {
      const data = await linguagoApi.adminPgStats();
      setStats(data);
      setStatsLoaded(true);
    } catch {
      setStatsError('Không thể tải thống kê tổng quan từ máy chủ. Vui lòng kiểm tra kết nối và bấm Thử lại.');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStats();
  }, [loadStats]);

  if (!state) return null;
  const s = state;

  const fmtCount = (n: number) => (statsLoaded && !statsError ? n.toLocaleString() : '—');

  const switchTab = (next: AdminTab, opts?: { level?: string; status?: string }) => {
    if (next === 'lessons') {
      setLessonFilterPreset({
        level: opts?.level || 'ALL',
        status: opts?.status || 'ALL',
      });
    }
    navigate(next === 'overview' ? '/admin' : `/admin/${next}`);
  };

  const navGroups: Array<{
    group: string;
    items: Array<{ id: AdminTab; label: string; icon: string; count?: string }>;
  }> = [
    {
      group: 'Báo cáo',
      items: [{ id: 'overview', label: 'Tổng quan & Báo cáo', icon: 'chart' }],
    },
    {
      group: 'Học liệu',
      items: [
        { id: 'vocab', label: 'Kho từ vựng', icon: 'layers', count: fmtCount(stats.vocabCount) },
        { id: 'lessons', label: 'Khóa học & Bài học', icon: 'book', count: fmtCount(stats.lessonCount) },
        { id: 'questions', label: 'Câu hỏi & Đề thi', icon: 'clipboard', count: fmtCount(stats.questionCount) },
      ],
    },
    {
      group: 'Vận hành',
      items: [
        { id: 'users', label: 'Người dùng', icon: 'user', count: fmtCount(stats.userCount) },
        { id: 'audit', label: 'Nhật ký nội dung', icon: 'fileText', count: fmtCount(stats.auditCount) },
        { id: 'system', label: 'Hệ thống & AI', icon: 'shield' },
      ],
    },
  ];

  const meta = TAB_META[activeTab];

  return (
    <div className="adm-shell">
      {/* Unified 1-DOM Responsive Navigation (Sidebar on Desktop >= 1024px, Horizontal Tabs on Mobile/Tablet) */}
      <aside className="adm-sidebar no-print" aria-label="Điều hướng Cổng Quản trị">
        <div className="adm-brand row">
          <div className="logo-mark admin">LG</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 800, fontSize: '0.98rem', lineHeight: 1.2 }}>LinguaGo Admin</div>
            <div className="muted" style={{ fontSize: '0.75rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {s.user.email}
            </div>
          </div>
        </div>

        <nav className="adm-nav">
          {navGroups.map((grp) => (
            <div key={grp.group} className="adm-nav-group">
              <div className="adm-nav-group-label">{grp.group}</div>
              {grp.items.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-admtab={item.id}
                    aria-current={isActive ? 'page' : undefined}
                    className={`adm-nav-btn ${isActive ? 'active' : ''}`}
                    onClick={() => switchTab(item.id)}
                  >
                    <span className="adm-nav-left">
                      <Icon name={item.icon} size={16} />
                      <span>{item.label}</span>
                    </span>
                    {item.count !== undefined && (
                      <span className="adm-nav-count">{item.count}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="adm-sidebar-footer">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ flex: 1 }}
            disabled={togglingTheme}
            onClick={async () => {
              setTogglingTheme(true);
              try {
                const nextTheme = s.settings.theme === 'dark' ? 'light' : 'dark';
                const res = await linguagoApi.updateSettings({ theme: nextTheme });
                setState(res.state);
              } catch {
                showToast('Không thể lưu chế độ giao diện.');
              } finally {
                setTogglingTheme(false);
              }
            }}
          >
            <Icon name={s.settings.theme === 'dark' ? 'sun' : 'moon'} size={15} />{' '}
            {s.settings.theme === 'dark' ? 'Giao diện sáng' : 'Giao diện tối'}
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={async () => {
              await linguagoApi.logout();
              setState((prev) =>
                prev ? { ...prev, user: { ...prev.user, loggedIn: false, role: 'learner' } } : prev
              );
              showToast('Đã đăng xuất khỏi Cổng quản trị.');
              navigate('/admin/login');
            }}
          >
            <Icon name="logout" size={15} /> Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Admin Workspace */}
      <main className="adm-main">
        <header className="adm-page-head row between wrap" style={{ gap: 12 }}>
          <div style={{ minWidth: 0 }}>
            <h1 style={{ fontSize: '1.35rem', margin: 0, lineHeight: 1.25 }}>{meta.title}</h1>
            <p className="muted" style={{ fontSize: '0.86rem', margin: '4px 0 0' }}>
              {meta.subtitle}
            </p>
          </div>
          <div className="row wrap no-print" style={{ gap: 8 }}>
            <span className="badge success" title="Trạng thái xuất bản bài học">
              {statsLoaded ? `${stats.publishedLessonCount}/${stats.lessonCount} bài xuất bản` : 'Đang đồng bộ...'}
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={statsLoading}
              onClick={() => void loadStats()}
              title="Làm mới bộ đếm"
            >
              <Icon name="refresh" size={14} /> Làm mới
            </button>
          </div>
        </header>

        {statsError && (
          <div
            role="alert"
            className="card row between wrap"
            style={{
              padding: '12px 18px',
              gap: 12,
              borderColor: 'var(--color-status-danger)',
              background: 'var(--color-status-danger-soft)',
              color: 'var(--color-status-danger-text)',
            }}
          >
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{statsError}</span>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={statsLoading}
              onClick={() => void loadStats()}
            >
              <Icon name="refresh" size={14} /> {statsLoading ? 'Đang tải...' : 'Thử lại'}
            </button>
          </div>
        )}

        {activeTab === 'overview' && (
          <AdminOverviewDashboard
            onNavigateTab={(t, opts) => switchTab(t as AdminTab, opts)}
          />
        )}

        {activeTab !== 'overview' && (
          <section className="card col" style={{ padding: 18, gap: 16 }}>
            {activeTab === 'vocab' && <AdminPgToeicPanel onChanged={loadStats} />}
            {activeTab === 'lessons' && (
              <AdminPgLessonsPanel
                onChanged={loadStats}
                initialLevel={lessonFilterPreset.level}
                initialStatus={lessonFilterPreset.status}
              />
            )}
            {activeTab === 'questions' && <AdminPgQuestionsPanel onChanged={loadStats} />}
            {activeTab === 'users' && <AdminPgUsersPanel onChanged={loadStats} />}
            {activeTab === 'audit' && <AdminPgAuditPanel />}
            {activeTab === 'system' && <AdminSystemHealthPanel onChanged={loadStats} />}
          </section>
        )}
      </main>
    </div>
  );
}
