import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';

export function LoginPage() {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState(state?.user.email || 'minhanh@gmail.com');
  const [password, setPassword] = useState('••••••••');
  const [err, setErr] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      setErr('Vui lòng nhập email hợp lệ và mật khẩu ít nhất 4 ký tự.');
      return;
    }
    setErr('');
    const res = await linguagoApi.loginLearner({ email: email.trim() });
    setState(res.state);
    showToast(`Chào mừng ${res.user.name} quay lại học tập!`);
    navigate('/app');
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
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="lg-pass">Mật khẩu</label>
            <input
              id="lg-pass"
              className="input"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={4}
            />
          </div>
          {err && <div id="lg-err" className="err-msg">{err}</div>}
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Đăng nhập vào học
          </button>
        </form>
      </div>
    </div>
  );
}
