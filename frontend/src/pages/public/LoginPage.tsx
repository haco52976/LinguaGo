import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { AuthSplitLayout } from '@/features/auth/AuthSplitLayout';
import { GoogleSignInButton } from '@/features/auth/GoogleSignInButton';
import { linguagoApi } from '@/services/linguagoApi';

export function LoginPage() {
  const { setState, showToast, openModal, closeModal } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState('');

  const openForgotModal = () => {
    let stepEmail = email;
    let stepToken = '';
    let stepNewPass = '';

    const renderStep2 = (prefillToken?: string) => {
      stepToken = prefillToken || '';
      openModal(
        <form
          className="col"
          style={{ gap: 14 }}
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              const res = await linguagoApi.resetPassword({ token: stepToken.trim(), newPassword: stepNewPass });
              closeModal();
              showToast(res.message || 'Đặt lại mật khẩu thành công!');
            } catch (error: any) {
              showToast(error?.response?.data?.error || 'Không thể đặt lại mật khẩu.');
            }
          }}
        >
          <div className="row between">
            <h3>Đặt lại mật khẩu mới</h3>
            <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal}><Icon name="x" size={17} /></button>
          </div>
          <p className="muted" style={{ fontSize: '0.86rem', margin: 0 }}>
            Nhập mã xác nhận (hiệu lực 15 phút) và mật khẩu mới cho tài khoản <strong>{stepEmail}</strong>.
          </p>
          <div className="field">
            <label>Mã đặt lại mật khẩu</label>
            <input
              className="input mono"
              defaultValue={stepToken}
              onChange={(e) => { stepToken = e.target.value; }}
              required
            />
          </div>
          <div className="field">
            <label>Mật khẩu mới (≥ 8 ký tự)</label>
            <input
              type="password"
              className="input"
              minLength={8}
              onChange={(e) => { stepNewPass = e.target.value; }}
              required
            />
          </div>
          <div className="row between">
            <button type="button" className="btn btn-ghost" onClick={closeModal}>Hủy</button>
            <button type="submit" className="btn btn-primary">Xác nhận đổi mật khẩu</button>
          </div>
        </form>
      );
    };

    openModal(
      <form
        className="col"
        style={{ gap: 14 }}
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            const res = await linguagoApi.forgotPassword(stepEmail.trim().toLowerCase());
            showToast(res.message);
            renderStep2(res.devResetToken);
          } catch (error: any) {
            showToast(error?.response?.data?.error || 'Không thể gửi yêu cầu.');
          }
        }}
      >
        <div className="row between">
          <h3>Quên mật khẩu</h3>
          <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal}><Icon name="x" size={17} /></button>
        </div>
        <p className="muted" style={{ fontSize: '0.86rem', margin: 0 }}>
          Nhập địa chỉ email đã đăng ký để nhận mã đặt lại mật khẩu.
        </p>
        <div className="field">
          <label>Email tài khoản</label>
          <input
            type="email"
            className="input"
            defaultValue={stepEmail}
            placeholder="name@example.com"
            onChange={(e) => { stepEmail = e.target.value; }}
            required
          />
        </div>
        <div className="row between">
          <button type="button" className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button type="submit" className="btn btn-primary">Tiếp tục</button>
        </div>
      </form>
    );
  };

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
          <div className="row between">
            <label htmlFor="lg-pass">Mật khẩu</label>
            <button
              type="button"
              className="btn-link"
              style={{ fontSize: '0.82rem', background: 'none', border: 0, cursor: 'pointer', color: 'var(--color-primary)', fontWeight: 600 }}
              onClick={openForgotModal}
            >
              Quên mật khẩu?
            </button>
          </div>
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
