import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { AuthSplitLayout } from '@/features/auth/AuthSplitLayout';
import { GoogleSignInButton } from '@/features/auth/GoogleSignInButton';
import { linguagoApi } from '@/services/linguagoApi';

export function LoginPage() {
  const { setState, showToast } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 1) {
      setErr('Vui lòng nhập email hợp lệ và mật khẩu.');
      return;
    }
    setErr('');
    setSubmitting(true);
    try {
      const res = await linguagoApi.loginLearner({
        email: email.trim().toLowerCase(),
        password,
      });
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
    <AuthSplitLayout
      mode="login"
      title="Chào mừng trở lại"
      subtitle="Tiếp tục lộ trình học và chuỗi ngày của bạn."
    >
      <GoogleSignInButton onError={setErr} onBusyChange={setSubmitting} />

      <form id="lg-form" className="auth-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="lg-email">Email</label>
          <input
            id="lg-email"
            className="input auth-input"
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
          <div className="auth-pass-wrap">
            <input
              id="lg-pass"
              className="input auth-input auth-pass-input"
              type={showPass ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Nhập mật khẩu của bạn"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="auth-eye-btn"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            >
              <Icon name="eye" size={16} />
            </button>
          </div>
        </div>

        {err && (
          <div id="lg-err" className="err-msg">
            {err}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary auth-submit-btn"
          disabled={submitting}
        >
          {submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
        </button>
      </form>
    </AuthSplitLayout>
  );
}
