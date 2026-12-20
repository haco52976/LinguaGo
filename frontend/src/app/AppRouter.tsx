import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { LearnerLayout } from '@/components/layout/LearnerLayout';
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage';
import { AdminPortalPage } from '@/pages/admin/AdminPortalPage';
import { AssessmentPage } from '@/pages/learner/AssessmentPage';
import { GrammarPage } from '@/pages/learner/GrammarPage';
import { ListenSpeakPage } from '@/pages/learner/ListenSpeakPage';
import { OverviewPage } from '@/pages/learner/OverviewPage';
import { PathPage } from '@/pages/learner/PathPage';
import { ProfilePage } from '@/pages/learner/ProfilePage';
import { ProgressPage } from '@/pages/learner/ProgressPage';
import { ReadingPage } from '@/pages/learner/ReadingPage';
import { VocabPage } from '@/pages/learner/VocabPage';
import { WritingPage } from '@/pages/learner/WritingPage';
import { LandingPage } from '@/pages/public/LandingPage';
import { LoginPage } from '@/pages/public/LoginPage';

function LearnerGuard({ children }: { children: React.ReactNode }) {
  const { state } = useApp();
  if (!state?.user.loggedIn) return <Navigate to="/login" replace />;
  return <LearnerLayout>{children}</LearnerLayout>;
}

function AdminGuard({ children }: { children: React.ReactNode }) {
  const { state } = useApp();
  if (state?.user.role !== 'admin') return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

export function AppRouter() {
  const { loading, error, refresh } = useApp();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
        <div className="card col" style={{ padding: 28, alignItems: 'center', gap: 10 }}>
          <div className="logo-mark">L</div>
          <strong>Đang tải dữ liệu LinguaGo từ Backend API...</strong>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
        <div className="card col" style={{ padding: 28, maxWidth: 460, gap: 12 }}>
          <h3>Không thể kết nối Backend mẫu</h3>
          <p className="muted" style={{ fontSize: '0.9rem' }}>{error}</p>
          <button className="btn btn-primary btn-sm" onClick={() => void refresh()}>Thử kết nối lại</button>
        </div>
      </div>
    );
  }

  return (
    <HashRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Isolated Admin Portal Routes (NFR-04) */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/*" element={<AdminGuard><AdminPortalPage /></AdminGuard>} />

        {/* Learner Protected Routes */}
        <Route path="/app" element={<LearnerGuard><OverviewPage /></LearnerGuard>} />
        <Route path="/app/path" element={<LearnerGuard><PathPage /></LearnerGuard>} />
        <Route path="/app/path/:level" element={<LearnerGuard><PathPage /></LearnerGuard>} />

        <Route path="/app/vocab" element={<LearnerGuard><VocabPage /></LearnerGuard>} />
        <Route path="/app/vocab/:mode/:id" element={<LearnerGuard><VocabPage /></LearnerGuard>} />

        <Route path="/app/grammar" element={<LearnerGuard><GrammarPage /></LearnerGuard>} />
        <Route path="/app/grammar/:mode/:id" element={<LearnerGuard><GrammarPage /></LearnerGuard>} />

        <Route path="/app/reading" element={<LearnerGuard><ReadingPage /></LearnerGuard>} />
        <Route path="/app/reading/:articleId" element={<LearnerGuard><ReadingPage /></LearnerGuard>} />

        <Route path="/app/writing" element={<LearnerGuard><WritingPage /></LearnerGuard>} />
        <Route path="/app/writing/:promptId" element={<LearnerGuard><WritingPage /></LearnerGuard>} />

        <Route path="/app/listen-speak" element={<LearnerGuard><ListenSpeakPage /></LearnerGuard>} />
        <Route path="/app/listen-speak/:mode" element={<LearnerGuard><ListenSpeakPage /></LearnerGuard>} />
        <Route path="/app/listen-speak/:mode/:id" element={<LearnerGuard><ListenSpeakPage /></LearnerGuard>} />

        <Route path="/app/assessment" element={<LearnerGuard><AssessmentPage /></LearnerGuard>} />
        <Route path="/app/assessment/take/:testId" element={<LearnerGuard><AssessmentPage /></LearnerGuard>} />
        <Route path="/app/assessment/progress" element={<Navigate to="/app/progress" replace />} />

        <Route path="/app/progress" element={<LearnerGuard><ProgressPage /></LearnerGuard>} />
        <Route path="/app/profile" element={<LearnerGuard><ProfilePage /></LearnerGuard>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
