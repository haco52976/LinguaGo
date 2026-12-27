import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';

export function AdminLoginPage() {
  const { setState, showToast } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    setSubmitting(true);
    try {
      const res = await linguagoApi.loginAdmin({ email: email.trim().toLowerCase(), password });
      setState(res.state);
      showToast('Đăng nhập quản trị thành công!');
      navigate('/admin');
    } catch (error: any) {
      setErr(error?.response?.data?.error || 'Thông tin đăng nhập quản trị không chính xác.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
        background: 'linear-gradient(160deg,#0F172A 0%,#1E2A45 100%)',
      }}
    >
      <div className="card col" style={{ width: '100%', maxWidth: 440, padding: 28, gap: 18 }}>
        <div className="row between">
          <div className="row">
            <div className="logo-mark admin"><Icon name="shield" size={18} /></div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>LinguaGo Admin</div>
              <div className="muted" style={{ fontSize: '0.76rem' }}>Cổng quản trị nội dung độc lập</div>
            </div>
          </div>
          <span className="badge neutral">🇬🇧 EN A1–B2</span>
        </div>

        <p className="muted" style={{ fontSize: '0.88rem' }}>
          Chỉ dành cho Quản trị viên nội dung được cấp quyền. Mọi thao tác thêm, sửa, xóa và xuất bản đều được ghi nhận đầy đủ trong Nhật ký hệ thống.
        </p>

        <form id="adm-login-form" className="col" style={{ gap: 14 }} onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="adm-email">Email quản trị</label>
            <input
              id="adm-email"
              className="input"
              type="email"
              autoComplete="username"
              placeholder="admin@linguago.vn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="adm-pass">Mật khẩu quản trị</label>
            <input
              id="adm-pass"
              className="input"
              type="password"
              autoComplete="current-password"
              placeholder="Nhập mật khẩu quản trị"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {err && <div id="adm-err" className="err-msg">{err}</div>}
          <button type="submit" className="btn btn-dark" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? 'Đang xác thực...' : 'Đăng nhập Cổng quản trị'}
          </button>
        </form>

        <div className="row between" style={{ paddingTop: 6, borderTop: '1px solid var(--color-border-default)' }}>
          <span className="muted" style={{ fontSize: '0.78rem' }}>Khu vực nội bộ · Xác thực bảo mật</span>
          <button type="button" className="btn btn-ghost btn-sm" id="adm-go-landing" onClick={() => navigate('/')}>
            Về trang chủ
          </button>
        </div>
      </div>
    </div>
  );
}
