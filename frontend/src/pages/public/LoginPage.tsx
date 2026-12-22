import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';

export function LoginPage() {
  const { setState, showToast } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState('');
  const [googleClientId, setGoogleClientId] = useState<string | null>(null);
  const googleBtnRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    linguagoApi
      .getAuthConfig()
      .then((cfg) => {
        if (cfg.googleEnabled && cfg.googleClientId) {
          setGoogleClientId(cfg.googleClientId);
        }
      })
      .catch(() => {});
  }, []);

  // Load Google Identity Services button dynamically ONLY if GOOGLE_CLIENT_ID is configured
  useEffect(() => {
    if (!googleClientId || !googleBtnRef.current) return;
    const renderBtn = () => {
      const g = (window as any).google;
      if (!g?.accounts?.id || !googleBtnRef.current) return;
      g.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response: { credential?: string }) => {
          if (!response.credential) return;
          setErr('');
          setSubmitting(true);
          try {
            const res = await linguagoApi.loginWithGoogle({ idToken: response.credential });
            setState(res.state);
            showToast(`Chào mừng ${res.user.name} quay lại học tập!`);
            navigate('/app');
          } catch (e: any) {
            setErr(e?.response?.data?.error || 'Đăng nhập Google thất bại.');
          } finally {
            setSubmitting(false);
          }
        },
      });
      googleBtnRef.current.innerHTML = '';
      g.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        width: 380,
        text: 'continue_with',
        shape: 'rectangular',
      });
    };

    if ((window as any).google?.accounts?.id) {
      renderBtn();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = renderBtn;
    document.body.appendChild(script);
  }, [googleClientId, navigate, setState, showToast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 1) {
      setErr('Vui lòng nhập email hợp lệ và mật khẩu.');
      return;
    }
    setErr('');
    setSubmitting(true);
    try {
      const res = await linguagoApi.loginLearner({ email: email.trim().toLowerCase(), password });
      setState(res.state);
      showToast(`Chào mừng ${res.user.name} quay lại học tập!`);
      navigate('/app');
    } catch (error: any) {
      setErr(error?.response?.data?.error || 'Sai email hoặc mật khẩu.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
      <div className="card col" style={{ width: '100%', maxWidth: 440, padding: 28, gap: 18 }}>
        <div className="row between">
          <button className="btn btn-ghost btn-sm" id="lg-back" onClick={() => navigate('/')}>
            <Icon name="arrowLeft" size={15} /> Trang chủ
          </button>
          <span className="badge primary">🇬🇧 Tiếng Anh A1–B2</span>
        </div>

        <div className="col" style={{ gap: 6 }}>
          <div className="row">
            <div className="logo-mark">L</div>
            <h2>Đăng nhập LinguaGo</h2>
          </div>
          <p className="muted" style={{ fontSize: '0.9rem' }}>
            Tiếp tục lộ trình học tập, bộ thẻ từ vựng thông minh và chuỗi mục tiêu hằng ngày của bạn.
          </p>
        </div>

        <form id="lg-form" className="col" style={{ gap: 14 }} onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="lg-email">Email tài khoản</label>
            <input
              id="lg-email"
              className="input"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="lg-pass">Mật khẩu</label>
            <div className="row" style={{ gap: 6 }}>
              <input
                id="lg-pass"
                className="input"
                style={{ flex: 1 }}
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Nhập mật khẩu của bạn"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowPass((v) => !v)}
                aria-label={showPass ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              >
                <Icon name="eye" size={16} />
              </button>
            </div>
          </div>
          {err && <div id="lg-err" className="err-msg">{err}</div>}
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? 'Đang đăng nhập...' : 'Đăng nhập vào học'}
          </button>
        </form>

        {googleClientId && (
          <div className="col" style={{ gap: 10, alignItems: 'center' }}>
            <div className="muted" style={{ fontSize: '0.8rem' }}>— hoặc tiếp tục bằng —</div>
            <div ref={googleBtnRef} />
          </div>
        )}

        <div
          className="row between"
          style={{ paddingTop: 10, borderTop: '1px solid var(--color-border-default)', fontSize: '0.88rem' }}
        >
          <span className="muted">Chưa có tài khoản?</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ color: 'var(--color-brand-primary)', fontWeight: 700 }}
            onClick={() => navigate('/register')}
          >
            Đăng ký tài khoản mới →
          </button>
        </div>
      </div>
    </div>
  );
}
