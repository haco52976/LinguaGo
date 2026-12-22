import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { AuthSplitLayout } from '@/features/auth/AuthSplitLayout';
import { GoogleSignInButton } from '@/features/auth/GoogleSignInButton';
import { linguagoApi } from '@/services/linguagoApi';

export function RegisterPage() {
  const { setState, showToast } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setErr('Họ tên phải có ít nhất 2 ký tự.');
      return;
    }
    if (password.length < 8) {
      setErr('Mật khẩu phải có ít nhất 8 ký tự.');
      return;
    }
    setErr('');
    setSubmitting(true);
    try {
      const res = await linguagoApi.registerLearner({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        level: 'A1',
      });
      setState(res.state);
      showToast(`Tạo tài khoản thành công! Chào mừng ${res.user.name}!`);
      navigate('/app');
    } catch (error: any) {
      setErr(error?.response?.data?.error || 'Không thể đăng ký tài khoản.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthSplitLayout
      mode="register"
      title="Bắt đầu hành trình mới"
      subtitle="Tạo tài khoản miễn phí, xác định trình độ ngay khi vào học."
    >
      <GoogleSignInButton onError={setErr} onBusyChange={setSubmitting} />

      <form id="rg-form" className="auth-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="rg-name">Họ và tên</label>
          <input
            id="rg-name"
            className="input auth-input"
            type="text"
            autoComplete="name"
            placeholder="Nguyễn Văn A"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="rg-email">Email</label>
          <input
            id="rg-email"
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
          <div className="auth-label-row">
            <label htmlFor="rg-pass">Mật khẩu</label>
            <span className="auth-field-hint">Tối thiểu 8 ký tự</span>
          </div>
          <div className="auth-pass-wrap">
            <input
              id="rg-pass"
              className="input auth-input auth-pass-input"
              type={showPass ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Nhập mật khẩu của bạn"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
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
          <div id="rg-err" className="err-msg">
            {err}
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary auth-submit-btn"
          disabled={submitting}
        >
          {submitting ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
        </button>
      </form>
    </AuthSplitLayout>
  );
}
