import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';

export function RegisterPage() {
  const { setState, showToast } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [level, setLevel] = useState<'A1' | 'A2' | 'B1' | 'B2'>('A1');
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
    if (password !== confirmPass) {
      setErr('Mật khẩu xác nhận không khớp.');
      return;
    }
    setErr('');
    setSubmitting(true);
    try {
      const res = await linguagoApi.registerLearner({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        level,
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
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
      <div className="card col" style={{ width: '100%', maxWidth: 460, padding: 28, gap: 16 }}>
        <div className="row between">
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/login')}>
            <Icon name="arrowLeft" size={15} /> Đăng nhập
          </button>
          <span className="badge primary">Tạo tài khoản học viên</span>
        </div>

        <div className="col" style={{ gap: 4 }}>
          <div className="row">
            <div className="logo-mark">L</div>
            <h2>Đăng ký LinguaGo</h2>
          </div>
          <p className="muted" style={{ fontSize: '0.88rem' }}>
            Mỗi tài khoản có không gian lưu tiến độ từ vựng, ngữ pháp, đọc hiểu và lịch sử thi hoàn toàn riêng biệt.
          </p>
        </div>

        <form id="rg-form" className="col" style={{ gap: 12 }} onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="rg-name">Họ và tên</label>
            <input
              id="rg-name"
              className="input"
              type="text"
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
            <label>Trình độ mục tiêu ban đầu</label>
            <div className="pill-group" style={{ width: '100%' }}>
              {(['A1', 'A2', 'B1', 'B2'] as const).map((lv) => (
                <button
                  key={lv}
                  type="button"
                  className={`pill-opt ${level === lv ? 'active' : ''}`}
                  style={{ flex: 1 }}
                  onClick={() => setLevel(lv)}
                >
                  CEFR {lv}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor="rg-pass">Mật khẩu (tối thiểu 8 ký tự)</label>
            <input
              id="rg-pass"
              className="input"
              type="password"
              autoComplete="new-password"
              placeholder="Nhập mật khẩu ≥ 8 ký tự"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />
          </div>
          <div className="field">
            <label htmlFor="rg-pass2">Xác nhận mật khẩu</label>
            <input
              id="rg-pass2"
              className="input"
              type="password"
              autoComplete="new-password"
              placeholder="Nhập lại mật khẩu"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              required
              minLength={8}
            />
          </div>
          {err && <div id="rg-err" className="err-msg">{err}</div>}
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? 'Đang tạo tài khoản...' : 'Tạo tài khoản & Bắt đầu học'}
          </button>
        </form>
      </div>
    </div>
  );
}
