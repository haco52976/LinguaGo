import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { AdminPgToeicPanel } from '@/features/admin/AdminPgToeicPanel';
import {
  AdminPgAuditPanel,
  AdminPgLessonsPanel,
  AdminPgQuestionsPanel,
  AdminPgUsersPanel,
  AdminSystemHealthPanel,
} from '@/features/admin/AdminPgPanels';
import { linguagoApi } from '@/services/linguagoApi';

type AdminTab = 'vocab' | 'lessons' | 'questions' | 'users' | 'audit' | 'system';

export function AdminPortalPage() {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();

  const [adminTab, setAdminTab] = useState<AdminTab>('vocab');
  const [stats, setStats] = useState({
    vocabCount: 0,
    lessonCount: 0,
    questionCount: 0,
    examCount: 0,
    userCount: 0,
    auditCount: 0,
    reminderCount: 0,
  });

  const loadStats = useCallback(async () => {
    try {
      const data = await linguagoApi.adminPgStats();
      setStats(data);
    } catch {
      // ignore if stats fail transiently
    }
  }, []);

  useEffect(() => {
    void loadStats();
  }, [loadStats]);

  if (!state) return null;
  const s = state;

  const tabs: Array<[AdminTab, string]> = [
    ['vocab', `Kho từ vựng (${stats.vocabCount.toLocaleString()})`],
    ['lessons', `Khóa học & Bài học (${stats.lessonCount})`],
    ['questions', `Ngân hàng câu hỏi (${stats.questionCount.toLocaleString()})`],
    ['users', `Người dùng (${stats.userCount})`],
    ['audit', `Nhật ký nội dung (${stats.auditCount})`],
    ['system', 'Hệ thống AI & Nhắc học'],
  ];

  return (
    <div className="col" style={{ maxWidth: 1320, margin: '0 auto', padding: '18px 24px 48px', gap: 18 }}>
      <header className="card row between wrap" style={{ padding: '14px 20px', gap: 12 }}>
        <div className="row">
          <div className="logo-mark admin">LG</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>LinguaGo · Cổng Quản trị Nội dung</div>
            <div className="muted" style={{ fontSize: '0.82rem' }}>
              Quản trị dữ liệu tập trung · Xóa tạm hoàn tác 6 giây · Nhật ký thay đổi tự động
            </div>
          </div>
        </div>
        <div className="row wrap" style={{ gap: 8 }}>
          <button
            className="btn btn-ghost btn-sm"
            onClick={async () => {
              const nextTheme = s.settings.theme === 'dark' ? 'light' : 'dark';
              const res = await linguagoApi.updateSettings({ theme: nextTheme });
              setState(res.state);
            }}
          >
            <Icon name={s.settings.theme === 'dark' ? 'sun' : 'moon'} size={15} />{' '}
            {s.settings.theme === 'dark' ? 'Sáng' : 'Tối'}
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/app')}>
            <Icon name="eye" size={15} /> Xem trước trang học
          </button>
          <button
            className="btn btn-danger btn-sm"
            onClick={async () => {
              await linguagoApi.logout();
              setState(prev => (prev ? { ...prev, user: { ...prev.user, loggedIn: false, role: 'learner' } } : prev));
              showToast('Đã đăng xuất khỏi Cổng quản trị.');
              navigate('/admin/login');
            }}
          >
            <Icon name="logout" size={15} /> Đăng xuất
          </button>
        </div>
      </header>

      <div className="grid-4">
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Kho từ vựng</span>
          <span className="kpi-num">{stats.vocabCount.toLocaleString()}</span>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Bài học các kỹ năng</span>
          <span className="kpi-num">{stats.lessonCount.toLocaleString()}</span>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Ngân hàng câu hỏi</span>
          <div className="row between">
            <span className="kpi-num">{stats.questionCount.toLocaleString()}</span>
            <span className="badge primary">{stats.examCount} đề thi</span>
          </div>
        </div>
        <div className="card col" style={{ gap: 4 }}>
          <span className="muted" style={{ fontSize: '0.82rem', fontWeight: 600 }}>Tài khoản &amp; Nhật ký</span>
          <div className="row between">
            <span className="kpi-num">{stats.userCount}</span>
            <span className="badge success">{stats.auditCount} bản ghi</span>
          </div>
        </div>
      </div>

      <div className="card col" style={{ gap: 16 }}>
        <div className="tabs" style={{ border: 0, padding: 0 }}>
          {tabs.map(([k, lbl]) => (
            <button
              key={k}
              className={`tab-btn ${adminTab === k ? 'active' : ''}`}
              data-admtab={k}
              onClick={() => setAdminTab(k)}
            >
              {lbl}
            </button>
          ))}
        </div>

        {adminTab === 'vocab' && <AdminPgToeicPanel />}
        {adminTab === 'lessons' && <AdminPgLessonsPanel onChanged={loadStats} />}
        {adminTab === 'questions' && <AdminPgQuestionsPanel onChanged={loadStats} />}
        {adminTab === 'users' && <AdminPgUsersPanel />}
        {adminTab === 'audit' && <AdminPgAuditPanel />}
        {adminTab === 'system' && <AdminSystemHealthPanel />}
      </div>
    </div>
  );
}
