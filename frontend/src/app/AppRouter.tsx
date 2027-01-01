import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { GogoMascot } from '@/components/common/Illustrations';
import { AppBootSkeleton, SkeletonCard } from '@/components/common/Skeleton';
import { LearnerLayout } from '@/components/layout/LearnerLayout';
import { PlacementTestModal } from '@/features/onboarding/PlacementTestModal';
import { GlobalSearchModal } from '@/features/search/GlobalSearchModal';
import { LandingPage } from '@/pages/public/LandingPage';
import { LoginPage } from '@/pages/public/LoginPage';
import { RegisterPage } from '@/pages/public/RegisterPage';

// Code-splitting: mỗi trang lớn tải khi cần, giữ bundle khởi chạy nhỏ
const FullScreenExamRoom = lazy(() => import('@/features/assessment/FullScreenExamRoom').then(m => ({ default: m.FullScreenExamRoom })));
const MistakeNotebook = lazy(() => import('@/features/assessment/MistakeNotebook').then(m => ({ default: m.MistakeNotebook })));
const AdminPortalPage = lazy(() => import('@/pages/admin/AdminPortalPage').then(m => ({ default: m.AdminPortalPage })));
const AdminLoginPage = lazy(() => import('@/pages/admin/AdminLoginPage').then(m => ({ default: m.AdminLoginPage })));
const AssessmentPage = lazy(() => import('@/pages/learner/AssessmentPage').then(m => ({ default: m.AssessmentPage })));
const GrammarPage = lazy(() => import('@/pages/learner/GrammarPage').then(m => ({ default: m.GrammarPage })));
const ListenSpeakPage = lazy(() => import('@/pages/learner/ListenSpeakPage').then(m => ({ default: m.ListenSpeakPage })));
const OverviewPage = lazy(() => import('@/pages/learner/OverviewPage').then(m => ({ default: m.OverviewPage })));
const PathPage = lazy(() => import('@/pages/learner/PathPage').then(m => ({ default: m.PathPage })));
const ProfilePage = lazy(() => import('@/pages/learner/ProfilePage').then(m => ({ default: m.ProfilePage })));
const ProgressPage = lazy(() => import('@/pages/learner/ProgressPage').then(m => ({ default: m.ProgressPage })));
const ReadingPage = lazy(() => import('@/pages/learner/ReadingPage').then(m => ({ default: m.ReadingPage })));
const VocabPage = lazy(() => import('@/pages/learner/VocabPage').then(m => ({ default: m.VocabPage })));
const WritingPage = lazy(() => import('@/pages/learner/WritingPage').then(m => ({ default: m.WritingPage })));

function LearnerGuard({ children }: { children: React.ReactNode }) {
  const { state } = useApp();
  if (!state?.user.loggedIn) return <Navigate to="/login" replace />;
  // NFR-04: Strict portal isolation — Admin accounts cannot enter Learner workspace
  if (state.user.role === 'admin') return <Navigate to="/admin" replace />;
  return (
    <LearnerLayout>
      {children}
      <GlobalSearchModal />
      <PlacementTestModal />
    </LearnerLayout>
  );
}

/** Distraction-free guard: requires login but exits LearnerLayout completely */
function ExamGuard({ children }: { children: React.ReactNode }) {
  const { state } = useApp();
  if (!state?.user.loggedIn) return <Navigate to="/login" replace />;
  if (state.user.role === 'admin') return <Navigate to="/admin" replace />;
  return <>{children}</>;
}

/** Backward-compatible redirect from /app/assessment/take/:testId -> Full-Screen /exam/local/:testId */
function LegacyTakeRedirect() {
  const { testId = '' } = useParams();
  const [searchParams] = useSearchParams();
  const qs = searchParams.toString();
  return <Navigate to={`/exam/local/${testId}${qs ? `?${qs}` : ''}`} replace />;
}

function AdminGuard({ children }: { children: React.ReactNode }) {
  const { state } = useApp();
  if (state?.user.role !== 'admin') return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

export function AppRouter() {
  const { loading, error, refresh } = useApp();

  if (loading) {
    return <AppBootSkeleton />;
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
        <div className="card col" style={{ padding: 28, maxWidth: 460, gap: 12, alignItems: 'center', textAlign: 'center' }}>
          <GogoMascot variant="empty" size={84} alt="Linh vật Gogo thông báo mất kết nối máy chủ" />
          <h3>Không thể kết nối máy chủ</h3>
          <p className="muted" style={{ fontSize: '0.9rem', margin: 0 }}>{error}</p>
          <button className="btn btn-primary btn-sm" onClick={() => void refresh()}>Thử kết nối lại</button>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div style={{ maxWidth: 960, margin: '36px auto', padding: '0 20px' }} role="status" aria-label="Đang tải trang">
            <SkeletonCard rows={5} />
          </div>
        }
      >
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Isolated Admin Portal Routes (NFR-04) */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminGuard><AdminPortalPage /></AdminGuard>} />
        <Route path="/admin/:tab" element={<AdminGuard><AdminPortalPage /></AdminGuard>} />
        <Route path="/admin/*" element={<AdminGuard><Navigate to="/admin" replace /></AdminGuard>} />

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
        <Route path="/app/assessment/take/:testId" element={<LegacyTakeRedirect />} />
        <Route path="/app/assessment/progress" element={<Navigate to="/app/progress" replace />} />
        <Route path="/app/assessment/mistakes" element={<LearnerGuard><MistakeNotebook /></LearnerGuard>} />
        <Route path="/app/assessment/:section" element={<LearnerGuard><AssessmentPage /></LearnerGuard>} />

        {/* Full-Screen Distraction-Free Exam Room (Exits LearnerLayout completely) */}
        <Route path="/exam/:source/:testId" element={<ExamGuard><FullScreenExamRoom /></ExamGuard>} />

        <Route path="/app/progress" element={<LearnerGuard><ProgressPage /></LearnerGuard>} />
        <Route path="/app/profile" element={<LearnerGuard><ProfilePage /></LearnerGuard>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
