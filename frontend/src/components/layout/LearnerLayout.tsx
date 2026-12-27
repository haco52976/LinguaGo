import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Avatar, Icon } from '@/components/common/Icons';
import { ReminderBell } from '@/components/layout/ReminderBell';
import { useDismissiblePopover } from '@/hooks/useDismissiblePopover';
import { useSyncOverview } from '@/hooks/useSyncOverview';
import { linguagoApi } from '@/services/linguagoApi';
import type { CEFRLevel } from '@/types/linguago';

const ROUTE_TITLES: Array<{ match: (p: string) => boolean; title: string }> = [
  { match: p => p.startsWith('/app/path'), title: 'Lộ trình & Khóa học' },
  { match: p => p.startsWith('/app/vocab'), title: 'Từ vựng & Ôn tập' },
  { match: p => p.startsWith('/app/grammar'), title: 'Sổ tay Ngữ pháp' },
  { match: p => p.startsWith('/app/reading'), title: 'Đọc hiểu' },
  { match: p => p.startsWith('/app/writing'), title: 'Luyện viết' },
  { match: p => p.startsWith('/app/listen-speak'), title: 'Nghe & Nói' },
  { match: p => p.startsWith('/app/assessment'), title: 'Trung tâm Kiểm tra' },
  { match: p => p.startsWith('/app/progress'), title: 'Tiến độ & Báo cáo' },
  { match: p => p.startsWith('/app/profile'), title: 'Hồ sơ & Cài đặt' },
  { match: () => true, title: 'Tổng quan hôm nay' },
];

export function LearnerLayout({ children }: { children: React.ReactNode }) {
  const { state, setState, avatars, openModal, openSheet, closeModal, showToast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const { data: sync } = useSyncOverview(state?.user.level);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const avatarWrapRef = useRef<HTMLDivElement | null>(null);
  const closeAvatar = useCallback(() => setAvatarOpen(false), []);
  useDismissiblePopover(avatarOpen, closeAvatar, avatarWrapRef);

  // Sau khi restart backend, trình độ trong RAM bị reset: lấy lại giá trị đã lưu trong PostgreSQL
  const savedLevel = sync?.level;
  useEffect(() => {
    if (savedLevel) {
      setState(prev => (prev && prev.user.level !== savedLevel ? { ...prev, user: { ...prev.user, level: savedLevel } } : prev));
    }
    // Chỉ chạy khi giá trị từ server đổi, tránh ghi đè lúc học viên vừa chọn trình độ mới
  }, [savedLevel, setState]);

  if (!state) return null;
  const route = location.pathname;
  const lvDueCount = sync?.vocabByLevel[state.user.level]?.due ?? 0;
  const compact = state.settings.sidebarCompact;
  const pageTitle = ROUTE_TITLES.find(t => t.match(route))?.title || 'LinguaGo';

  const navGroups = [
    {
      title: 'HỌC TẬP',
      items: [
        { path: '/app', match: (r: string) => r === '/app' || r === '/app/', icon: 'home', label: 'Tổng quan' },
        { path: '/app/path', match: (r: string) => r.startsWith('/app/path'), icon: 'map', label: 'Lộ trình & Khóa học' },
      ],
    },
    {
      title: 'KỸ NĂNG',
      items: [
        {
          path: '/app/vocab',
          match: (r: string) => r.startsWith('/app/vocab'),
          icon: 'layers',
          label: 'Từ vựng',
          badge: lvDueCount > 0 ? lvDueCount : null,
        },
        { path: '/app/grammar', match: (r: string) => r.startsWith('/app/grammar'), icon: 'git', label: 'Sổ tay Ngữ pháp' },
        { path: '/app/reading', match: (r: string) => r.startsWith('/app/reading'), icon: 'book', label: 'Đọc hiểu' },
        { path: '/app/writing', match: (r: string) => r.startsWith('/app/writing'), icon: 'pen', label: 'Luyện viết' },
        { path: '/app/listen-speak', match: (r: string) => r.startsWith('/app/listen-speak'), icon: 'mic', label: 'Nghe & Nói' },
      ],
    },
    {
      title: 'ĐÁNH GIÁ & CÁ NHÂN',
      items: [
        { path: '/app/assessment', match: (r: string) => r.startsWith('/app/assessment'), icon: 'clipboard', label: 'Trung tâm Kiểm tra' },
        { path: '/app/progress', match: (r: string) => r.startsWith('/app/progress'), icon: 'chart', label: 'Tiến độ & Báo cáo' },
        { path: '/app/profile', match: (r: string) => r.startsWith('/app/profile'), icon: 'user', label: 'Hồ sơ & Cài đặt' },
      ],
    },
  ];

  const isMoreActive =
    route.startsWith('/app/grammar') ||
    route.startsWith('/app/reading') ||
    route.startsWith('/app/writing') ||
    route.startsWith('/app/assessment') ||
    route.startsWith('/app/progress') ||
    route.startsWith('/app/profile');

  const handleToggleSidebar = async () => {
    const res = await linguagoApi.updateSettings({ sidebarCompact: !compact });
    setState(res.state);
  };

  const handleToggleTheme = async () => {
    const nextTheme = state.settings.theme === 'dark' ? 'light' : 'dark';
    const res = await linguagoApi.updateSettings({ theme: nextTheme });
    setState(res.state);
  };

  const handleLogout = async () => {
    setAvatarOpen(false);
    closeModal();
    try {
      await linguagoApi.logout();
    } catch {
      // ignore network error on logout
    }
    setState(prev => (prev ? { ...prev, user: { ...prev.user, loggedIn: false, role: 'learner' } } : prev));
    showToast('Bạn đã đăng xuất.');
    navigate('/login');
  };

  const handleOpenLevelModal = () => {
    const levels: Array<{ lv: CEFRLevel; desc: string }> = [
      { lv: 'A1', desc: 'Cơ bản — Giao tiếp hàng ngày & nền tảng' },
      { lv: 'A2', desc: 'Sơ trung cấp — Công việc văn phòng & hội thoại' },
      { lv: 'B1', desc: 'Trung cấp — Thảo luận, trình bày & lập luận' },
      { lv: 'B2', desc: 'Trung cao cấp — Chuyên ngành & văn phong trang trọng' },
    ];
    openModal(
      <div className="col" style={{ gap: 14 }}>
        <div className="row between">
          <h3>Chọn trình độ CEFR mục tiêu</h3>
          <button className="btn btn-ghost btn-icon" onClick={closeModal} aria-label="Đóng">
            <Icon name="x" size={18} />
          </button>
        </div>
        <div className="col" style={{ gap: 8 }}>
          {levels.map(item => (
            <button
              key={item.lv}
              className={`card ${state.user.level === item.lv ? 'active-card' : 'subtle'} row between`}
              style={{
                padding: '12px 14px',
                textAlign: 'left',
                borderColor: state.user.level === item.lv ? 'var(--primary)' : undefined,
              }}
              onClick={async () => {
                const res = await linguagoApi.updateProfile({ level: item.lv });
                setState(res.state);
                closeModal();
                showToast(`Đã chuyển trình độ mục tiêu sang CEFR ${item.lv}`);
              }}
            >
              <div>
                <strong>CEFR {item.lv}</strong>
                <div className="muted" style={{ fontSize: '0.8rem' }}>
                  {item.desc}
                </div>
              </div>
              {state.user.level === item.lv && <span className="badge primary">Hiện tại</span>}
            </button>
          ))}
        </div>
      </div>
    );
  };

  // Mobile "Thêm" Bottom Sheet — 6 remaining learner items (ZERO Admin link per NFR-04!)
  const handleOpenMobileMore = () => {
    const items = [
      { path: '/app/grammar', icon: 'git', label: 'Sổ tay Ngữ pháp', desc: 'Sổ tay A1–B2, thẻ 3D, Bento & Mindmap' },
      { path: '/app/reading', icon: 'book', label: 'Đọc hiểu', desc: '176 bài đọc phân tầng A1–B2 & bài của bạn' },
      { path: '/app/writing', icon: 'pen', label: 'Luyện viết', desc: 'Luyện dịch câu, viết Email & bài luận' },
      { path: '/app/assessment', icon: 'clipboard', label: 'Trung tâm Kiểm tra', desc: 'Đề TOEIC, Cột mốc & Sổ lỗi sai' },
      { path: '/app/progress', icon: 'chart', label: 'Tiến độ & Báo cáo', desc: 'Thống kê kỹ năng & xuất báo cáo PDF' },
      { path: '/app/profile', icon: 'user', label: 'Hồ sơ & Cài đặt', desc: 'Thông tin cá nhân, mục tiêu & âm thanh' },
    ];
    openSheet(
      <div className="col" style={{ gap: 10 }}>
        <div className="row between">
          <h3>Kỹ năng &amp; Tiện ích khác</h3>
          <button className="btn btn-ghost btn-icon" onClick={closeModal}>
            <Icon name="x" size={18} />
          </button>
        </div>
        {items.map(it => (
          <button
            key={it.path}
            className="card subtle row between"
            style={{ padding: '13px 16px', textAlign: 'left', minHeight: 54 }}
            onClick={() => {
              closeModal();
              navigate(it.path);
            }}
          >
            <div className="row" style={{ gap: 12 }}>
              <span className="badge primary" style={{ padding: 8 }}>
                <Icon name={it.icon} size={18} />
              </span>
              <div>
                <div style={{ fontWeight: 700 }}>{it.label}</div>
                <div className="muted" style={{ fontSize: '0.78rem' }}>
                  {it.desc}
                </div>
              </div>
            </div>
            <Icon name="chevRight" size={18} />
          </button>
        ))}
      </div>
    );
  };

  return (
    <>
      <div className="app-shell">
        <a
          href="#view-slot"
          className="skip-link"
          onClick={e => {
            e.preventDefault();
            document.getElementById('view-slot')?.focus();
          }}
        >
          Bỏ qua điều hướng, tới nội dung chính
        </a>
        <aside className={`sidebar ${compact ? 'compact' : ''}`} aria-label="Điều hướng học viên">
          <div className="sb-head">
            <button className="sb-brand" id="sb-home" onClick={() => navigate('/')}>
              <span className="logo-mark">L</span>
              <span className="brand-name">LinguaGo</span>
            </button>
            <button
              className="btn btn-ghost btn-icon"
              style={{ width: 32, height: 32 }}
              id="sb-toggle"
              title="Thu gọn / Mở rộng"
              onClick={handleToggleSidebar}
            >
              <Icon name="panelLeft" size={16} />
            </button>
          </div>

          {navGroups.map(g => (
            <React.Fragment key={g.title}>
              <div className="nav-sec-title">{g.title}</div>
              {g.items.map(it => (
                <button
                  key={it.path}
                  className={`nav-item ${it.match(route) ? 'active' : ''}`}
                  title={it.label}
                  onClick={() => navigate(it.path)}
                >
                  <Icon name={it.icon} size={18} />
                  <span className="nav-label">{it.label}</span>
                  {'badge' in it && it.badge ? <span className="nav-badge">{it.badge}</span> : null}
                </button>
              ))}
            </React.Fragment>
          ))}
        </aside>

        <div className="main-col">
          <header className="topbar">
            <div className="tb-left">
              <span className="tb-title">{pageTitle}</span>
            </div>
            <div className="tb-right">
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                id="tb-level"
                title="Đổi trình độ CEFR mục tiêu"
                onClick={handleOpenLevelModal}
                style={{ fontWeight: 700, padding: '5px 10px', minHeight: 32 }}
              >
                {state.user.level} ▾
              </button>
              <span className="badge warning" title="Chuỗi học tập hằng ngày">
                🔥 {sync?.streak ?? '—'}
              </span>
              <ReminderBell />
              <button
                type="button"
                className="btn btn-ghost btn-icon"
                id="tb-theme"
                title="Đổi giao diện Sáng/Tối"
                onClick={handleToggleTheme}
              >
                <Icon name={state.settings.theme === 'dark' ? 'sun' : 'moon'} size={17} />
              </button>
              <div ref={avatarWrapRef} style={{ position: 'relative' }}>
                <button
                  type="button"
                  className="avatar-btn"
                  id="tb-avatar"
                  aria-expanded={avatarOpen}
                  title={`${state.user.name} — Tài khoản`}
                  onClick={() => setAvatarOpen(v => !v)}
                >
                  <Avatar avatarId={state.user.avatarId} avatars={avatars} size={36} />
                </button>
                {avatarOpen && (
                  <div className="reminder-pop" style={{ width: 230, gap: 6 }} role="menu" aria-label="Menu tài khoản">
                    <div style={{ padding: '4px 6px 8px', borderBottom: '1px solid var(--color-border-default)' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{state.user.name}</div>
                      <div className="muted" style={{ fontSize: '0.76rem', wordBreak: 'break-all' }}>{state.user.email}</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ justifyContent: 'flex-start' }}
                      onClick={() => {
                        setAvatarOpen(false);
                        navigate('/app/profile');
                      }}
                    >
                      <Icon name="user" size={15} /> Hồ sơ &amp; Cài đặt
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ justifyContent: 'flex-start', color: 'var(--color-status-danger)' }}
                      onClick={() => void handleLogout()}
                    >
                      <Icon name="logout" size={15} /> Đăng xuất
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          <main id="view-slot" tabIndex={-1}>{children}</main>
        </div>
      </div>

      <nav className="mobile-nav" aria-label="Điều hướng di động">
        <button
          className={`mob-tab ${route === '/app' || route === '/app/' ? 'active' : ''}`}
          onClick={() => navigate('/app')}
        >
          <Icon name="home" size={20} />
          <span>Hôm nay</span>
        </button>
        <button
          className={`mob-tab ${route.startsWith('/app/path') ? 'active' : ''}`}
          onClick={() => navigate('/app/path')}
        >
          <Icon name="map" size={20} />
          <span>Lộ trình</span>
        </button>
        <button
          className={`mob-tab ${route.startsWith('/app/vocab') ? 'active' : ''}`}
          style={{ position: 'relative' }}
          onClick={() => navigate('/app/vocab')}
        >
          <Icon name="layers" size={20} />
          <span>Ôn từ</span>
          {lvDueCount > 0 && (
            <span
              className="nav-badge"
              style={{ position: 'absolute', top: 2, right: 4, fontSize: '0.65rem', padding: '1px 5px' }}
            >
              {lvDueCount}
            </span>
          )}
        </button>
        <button
          className={`mob-tab ${route.startsWith('/app/listen-speak') ? 'active' : ''}`}
          onClick={() => navigate('/app/listen-speak')}
        >
          <Icon name="mic" size={20} />
          <span>Nghe &amp; Nói</span>
        </button>
        <button
          className={`mob-tab ${isMoreActive ? 'active' : ''}`}
          id="mob-more-btn"
          onClick={handleOpenMobileMore}
        >
          <Icon name="grid" size={20} />
          <span>Thêm</span>
        </button>
      </nav>
    </>
  );
}
