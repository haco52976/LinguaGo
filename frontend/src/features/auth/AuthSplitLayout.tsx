import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '@/components/common/Icons';

interface AuthSplitLayoutProps {
  mode: 'login' | 'register';
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthSplitLayout({ mode, title, subtitle, children }: AuthSplitLayoutProps) {
  const navigate = useNavigate();

  const tagline =
    mode === 'login'
      ? 'Học tiếng Anh nhẹ nhàng hơn mỗi ngày cùng Gogo.'
      : 'Khởi đầu hành trình tiếng Anh bài bản cùng Gogo.';

  return (
    <div className="auth-stage">
      <div className="auth-split-card">
        {/* Left: Art-Forward LinguaGo Brand Showcase */}
        <aside className="auth-brand-panel" aria-label="Thương hiệu LinguaGo">
          <img
            src="/assets/brand/linguago-auth-hero.jpg"
            alt="Gogo — Linh vật cú giấy Origami của LinguaGo"
            className="auth-brand-art"
          />
          <div className="auth-brand-overlay">
            <div className="auth-brand-lockup" onClick={() => navigate('/')} role="button" tabIndex={0}>
              <div className="logo-mark">L</div>
              <span className="auth-brand-name">LinguaGo</span>
            </div>
            <p className="auth-brand-tagline">{tagline}</p>
          </div>
        </aside>

        {/* Right: Clean Form Panel */}
        <main className="auth-form-panel">
          {/* Compact brand header on mobile (< 900px) */}
          <div className="auth-mobile-brand">
            <img
              src="/assets/brand/linguago-auth-hero.jpg"
              alt="Gogo"
              className="auth-mobile-avatar"
            />
            <div className="auth-brand-lockup" onClick={() => navigate('/')} role="button" tabIndex={0}>
              <span className="auth-brand-name">LinguaGo</span>
            </div>
          </div>

          <div className="auth-top-bar">
            <button
              type="button"
              className="btn btn-ghost btn-sm auth-back-btn"
              id="lg-back"
              onClick={() => navigate('/')}
            >
              <Icon name="arrowLeft" size={15} /> Trang chủ
            </button>

            <div className="auth-mode-tabs" role="tablist" aria-label="Chế độ tài khoản">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                className={`auth-mode-tab ${mode === 'login' ? 'active' : ''}`}
                onClick={() => mode !== 'login' && navigate('/login')}
              >
                Đăng nhập
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                className={`auth-mode-tab ${mode === 'register' ? 'active' : ''}`}
                onClick={() => mode !== 'register' && navigate('/register')}
              >
                Tạo tài khoản
              </button>
            </div>
          </div>

          <div className="auth-form-body">
            <header className="auth-header">
              <h1>{title}</h1>
              <p className="auth-subtitle">{subtitle}</p>
            </header>

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
