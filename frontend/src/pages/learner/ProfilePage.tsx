import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Avatar, Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';
import type { CEFRLevel } from '@/types/linguago';
import { speakText } from '@/utils/learningUtils';

type ServerAiStatus = Awaited<ReturnType<typeof linguagoApi.getAiStatus>>;

export function ProfilePage() {
  const { state, setState, avatars, interestTopics, openModal, closeModal, showToast } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<'info' | 'settings'>(searchParams.get('section') === 'ai' ? 'settings' : 'info');

  useEffect(() => {
    if (searchParams.get('section') === 'ai') setTab('settings');
  }, [searchParams]);
  const [nameInput, setNameInput] = useState(state?.user.name || '');
  const [levelInput, setLevelInput] = useState<CEFRLevel>(state?.user.level || 'A2');
  const [aiStatus, setAiStatus] = useState<ServerAiStatus | null>(null);
  const [aiChecking, setAiChecking] = useState(false);

  const loadAiStatus = async () => {
    setAiChecking(true);
    try {
      const data = await linguagoApi.getAiStatus();
      setAiStatus(data);
    } catch {
      // ignore if unauthenticated
    } finally {
      setAiChecking(false);
    }
  };

  useEffect(() => {
    loadAiStatus();
  }, []);

  if (!state) return null;
  const s = state;
  const aiBadge = aiStatus
    ? {
        label: aiStatus.llm.label,
        tone: aiStatus.llm.provider === 'local_rules' ? 'neutral' : 'success',
      }
    : { label: 'Server AI Adapter', tone: 'neutral' };
  const isSnoozed = Boolean(s.settings.reminderSnoozeUntil && Date.now() < s.settings.reminderSnoozeUntil);
  const interests = s.user.interests || [];

  const handleToggleInterest = async (topic: string) => {
    const next = interests.includes(topic) ? interests.filter(t => t !== topic) : [...interests, topic];
    const res = await linguagoApi.updateProfile({ interests: next });
    setState(res.state);
  };

  const handleSaveInfo = async () => {
    const res = await linguagoApi.updateProfile({ name: nameInput.trim() || s.user.name, level: levelInput });
    setState(res.state);
    showToast(`Đã lưu hồ sơ — ưu tiên lọc mặc định trình độ ${levelInput}!`);
  };

  const handleOpenResetModal = () => {
    let keepCustom = true;
    openModal(
      <div className="col" style={{ gap: 14 }}>
        <div className="row between">
          <h3>Xác nhận khôi phục dữ liệu mẫu</h3>
          <button className="btn btn-ghost btn-icon" onClick={closeModal}><Icon name="x" size={17} /></button>
        </div>
        <p className="muted" style={{ fontSize: '0.9rem' }}>
          Thao tác này sẽ đặt lại toàn bộ tiến độ lộ trình, chuỗi ngày học, lịch sử kiểm tra và tiến độ từ vựng về mặc định ban đầu.
        </p>
        <label className="row" style={{ fontSize: '0.86rem', cursor: 'pointer' }}>
          <input type="checkbox" defaultChecked onChange={e => { keepCustom = e.target.checked; }} /> Giữ lại các bài Đọc/Viết tự tạo của tôi (API Key luôn được giữ riêng)
        </label>
        <div className="row between" style={{ marginTop: 6 }}>
          <button className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button
            className="btn btn-danger"
            onClick={async () => {
              const res = await linguagoApi.resetState(keepCustom);
              setState(res.state);
              closeModal();
              showToast('Đã khôi phục dữ liệu mẫu!');
            }}
          >
            Xác nhận khôi phục
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="col" style={{ gap: 18, maxWidth: 960 }}>
      <div className="card row between" style={{ padding: '12px 18px' }}>
        <div className="tabs" style={{ border: 0, padding: 0 }}>
          <button className={`tab-btn ${tab === 'info' ? 'active' : ''}`} onClick={() => setTab('info')}>
            Hồ sơ &amp; Cá nhân hóa
          </button>
          <button className={`tab-btn ${tab === 'settings' ? 'active' : ''}`} onClick={() => setTab('settings')}>
            Cài đặt Học tập &amp; AI tùy chọn
          </button>
        </div>
        <span className={`badge ${aiBadge.tone}`}>{aiBadge.label}</span>
      </div>

      {tab === 'info' ? (
        <>
          <div className="card col" style={{ gap: 16 }}>
            <div className="sec-heading">Thông tin học viên &amp; Ảnh đại diện</div>
            <div className="row between">
              <div className="row" style={{ gap: 14 }}>
                <Avatar avatarId={s.user.avatarId} avatars={avatars} size={64} />
                <div>
                  <h3>{s.user.name}</h3>
                  <div className="muted" style={{ fontSize: '0.88rem' }}>
                    {s.user.email} · Mục tiêu hiện tại: <strong>CEFR {s.user.level}</strong>
                  </div>
                </div>
              </div>
              <span className="badge primary">Học viên LinguaGo</span>
            </div>

            <div className="col" style={{ gap: 8 }}>
              <label style={{ fontWeight: 600, fontSize: '0.86rem' }}>
                Chọn Avatar đại diện (đồng bộ Topbar &amp; bản đồ Lộ trình):
              </label>
              <div className="row">
                {avatars.map(av => (
                  <button
                    key={av.id}
                    className={`avatar-opt ${s.user.avatarId === av.id ? 'selected' : ''}`}
                    title={av.name}
                    onClick={async () => {
                      const res = await linguagoApi.updateProfile({ avatarId: av.id });
                      setState(res.state);
                      showToast('Đã cập nhật ảnh đại diện!');
                    }}
                  >
                    <Avatar avatarId={av.id} avatars={avatars} size={44} />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-2">
              <div className="field">
                <label htmlFor="pf-name">Họ và tên hiển thị</label>
                <input id="pf-name" className="input" value={nameInput} onChange={e => setNameInput(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="pf-level">Cấp độ mục tiêu (ưu tiên lọc mặc định toàn app)</label>
                <select id="pf-level" className="select" value={levelInput} onChange={e => setLevelInput(e.target.value as CEFRLevel)}>
                  {(['A1', 'A2', 'B1', 'B2'] as const).map(lv => (
                    <option key={lv} value={lv}>CEFR {lv}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="col" style={{ gap: 8 }}>
              <label style={{ fontWeight: 600, fontSize: '0.86rem' }}>
                Chủ đề quan tâm (dùng làm gợi ý nhanh khi tạo bài Đọc / Viết):
              </label>
              <div className="row">
                {interestTopics.map(t => {
                  const on = interests.includes(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      className={`btn ${on ? 'btn-primary' : 'btn-ghost'} btn-sm`}
                      onClick={() => handleToggleInterest(t)}
                    >
                      {on ? '✓ ' : '+ '}
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <button className="btn btn-primary btn-sm" onClick={handleSaveInfo}>Lưu thông tin hồ sơ</button>
            </div>
          </div>

          <div className="card row between">
            <div className="col" style={{ gap: 4 }}>
              <div className="sec-heading">Không gian ngôn ngữ</div>
              <p className="muted" style={{ fontSize: '0.88rem' }}>
                Đang học: <strong>🇬🇧 Tiếng Anh (CEFR A1–B2)</strong> — lộ trình và từ vựng tách riêng theo từng ngôn ngữ.
              </p>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/app/path')}>
              <Icon name="globe" size={15} /> Xem lộ trình
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="card col" style={{ gap: 10 }}>
            <div className="sec-heading">Mục tiêu học &amp; Nhắc ôn tập</div>
            <div className="switch-row">
              <div>
                <div style={{ fontWeight: 600 }}>Mục tiêu mỗi ngày</div>
                <div className="muted" style={{ fontSize: '0.82rem' }}>
                  Hôm nay đã học {s.settings.learnedMinToday}/{s.settings.dailyGoalMin} phút · Chuỗi {s.settings.streak} ngày
                </div>
              </div>
              <div className="pill-group">
                {([5, 10, 15] as const).map(m => (
                  <button
                    key={m}
                    className={`pill-opt ${s.settings.dailyGoalMin === m ? 'active' : ''}`}
                    onClick={async () => {
                      const res = await linguagoApi.updateSettings({ dailyGoalMin: m });
                      setState(res.state);
                    }}
                  >
                    {m} phút
                  </button>
                ))}
              </div>
            </div>

            <div className="switch-row">
              <div>
                <div style={{ fontWeight: 600 }}>Bật nhắc ôn tập mỗi ngày</div>
                <div className="muted" style={{ fontSize: '0.82rem' }}>Tối đa 2 lần/ngày khi chưa đạt mục tiêu thời lượng.</div>
              </div>
              <button
                className={`switch ${s.settings.reminderEnabled ? 'on' : ''}`}
                onClick={async () => {
                  const res = await linguagoApi.updateSettings({ reminderEnabled: !s.settings.reminderEnabled });
                  setState(res.state);
                }}
              />
            </div>

            <div className="switch-row">
              <div>
                <div style={{ fontWeight: 600 }}>Giờ nhắc ôn tập</div>
                <div className="muted" style={{ fontSize: '0.82rem' }}>
                  {isSnoozed ? 'Đang tạm hoãn 30 phút.' : `Tự kiểm tra lúc ${s.settings.reminderTime} hằng ngày.`}
                </div>
              </div>
              <div className="row">
                <input
                  type="time"
                  className="input"
                  style={{ width: 130, padding: '6px 10px' }}
                  value={s.settings.reminderTime}
                  onChange={async e => {
                    const res = await linguagoApi.updateSettings({ reminderTime: e.target.value || '20:00' });
                    setState(res.state);
                  }}
                />
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={async () => {
                    const res = await linguagoApi.triggerReminderDemo();
                    setState(res.state);
                    showToast('Đã bật nhắc ôn tập trên trang Tổng quan!');
                    navigate('/app');
                  }}
                >
                  Gửi thử nhắc học
                </button>
              </div>
            </div>
          </div>

          <div className="card col" style={{ gap: 14, borderColor: 'var(--color-brand-primary)' }}>
            <div className="row between wrap" style={{ gap: 10 }}>
              <div className="sec-heading">Trạng thái Hệ thống AI, Giọng nói (STT) &amp; Media (Server-Side)</div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={aiChecking}
                onClick={() => {
                  loadAiStatus().then(() => showToast('Đã đồng bộ trạng thái AI từ máy chủ!'));
                }}
              >
                <Icon name="refresh" size={14} /> {aiChecking ? 'Đang kiểm tra...' : 'Kiểm tra kết nối'}
              </button>
            </div>
            <p className="muted" style={{ fontSize: '0.86rem' }}>
              Toàn bộ khóa API và mô hình AI (Hugging Face, Ollama, Groq) được quản lý tập trung tại Backend để bảo mật tuyệt đối — trình duyệt không lưu API key.
            </p>
            {aiStatus ? (
              <div className="grid-3" style={{ gap: 12 }}>
                <div className="card subtle col" style={{ padding: 14, gap: 6 }}>
                  <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 700 }}>CHẤM VIẾT &amp; DỊCH (LLM)</span>
                  <strong style={{ fontSize: '0.94rem' }}>{aiStatus.llm.label}</strong>
                  <span className={`badge ${aiStatus.llm.provider === 'local_rules' ? 'neutral' : 'success'}`}>
                    {aiStatus.llm.provider} · {aiStatus.llm.model}
                  </span>
                </div>
                <div className="card subtle col" style={{ padding: 14, gap: 6 }}>
                  <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 700 }}>NHẬN DẠNG GIỌNG NÓI (STT)</span>
                  <strong style={{ fontSize: '0.94rem' }}>{aiStatus.stt.label}</strong>
                  <span className={`badge ${aiStatus.stt.mode === 'server_adapter' ? 'success' : 'primary'}`}>
                    {aiStatus.stt.provider} · NFR-04 RAM-only
                  </span>
                </div>
                <div className="card subtle col" style={{ padding: 14, gap: 6 }}>
                  <span className="muted" style={{ fontSize: '0.78rem', fontWeight: 700 }}>KHO AUDIO BẢN XỨ (TTS)</span>
                  <strong style={{ fontSize: '0.94rem' }}>{aiStatus.media.label}</strong>
                  <span className="badge primary">{aiStatus.media.baseUrl}</span>
                </div>
              </div>
            ) : (
              <div className="card subtle" style={{ padding: '12px 14px', fontSize: '0.86rem' }}>
                Đang tải trạng thái kết nối dịch vụ AI từ máy chủ...
              </div>
            )}
          </div>

          <div className="card col" style={{ gap: 10 }}>
            <div className="sec-heading">Âm thanh, Giao diện &amp; Hệ thống</div>
            <div className="switch-row">
              <div><div style={{ fontWeight: 600 }}>Tốc độ phát âm mẫu</div></div>
              <div className="pill-group">
                {[0.75, 1.0, 1.25, 1.5].map(spVal => (
                  <button
                    key={spVal}
                    className={`pill-opt ${s.settings.audioSpeed === spVal ? 'active' : ''}`}
                    onClick={async () => {
                      const res = await linguagoApi.updateSettings({ audioSpeed: spVal });
                      setState(res.state);
                      speakText('Speed updated.', { ...s.settings, audioSpeed: spVal });
                    }}
                  >
                    {spVal}×
                  </button>
                ))}
              </div>
            </div>
            <div className="switch-row">
              <div><div style={{ fontWeight: 600 }}>Giọng đọc mặc định</div></div>
              <div className="pill-group">
                <button
                  className={`pill-opt ${s.settings.audioAccent === 'en-US' ? 'active' : ''}`}
                  onClick={async () => {
                    const res = await linguagoApi.updateSettings({ audioAccent: 'en-US' });
                    setState(res.state);
                  }}
                >
                  Anh-Mỹ (US)
                </button>
                <button
                  className={`pill-opt ${s.settings.audioAccent === 'en-GB' ? 'active' : ''}`}
                  onClick={async () => {
                    const res = await linguagoApi.updateSettings({ audioAccent: 'en-GB' });
                    setState(res.state);
                  }}
                >
                  Anh-Anh (UK)
                </button>
              </div>
            </div>
            <div className="switch-row">
              <div><div style={{ fontWeight: 600 }}>Hiệu ứng âm thanh đúng / sai</div></div>
              <button
                className={`switch ${s.settings.soundEffects ? 'on' : ''}`}
                onClick={async () => {
                  const res = await linguagoApi.updateSettings({ soundEffects: !s.settings.soundEffects });
                  setState(res.state);
                }}
              />
            </div>
            <div className="switch-row">
              <div><div style={{ fontWeight: 600 }}>Hiển thị phiên âm IPA mặc định</div></div>
              <button
                className={`switch ${s.settings.showIPA ? 'on' : ''}`}
                onClick={async () => {
                  const res = await linguagoApi.updateSettings({ showIPA: !s.settings.showIPA });
                  setState(res.state);
                }}
              />
            </div>
            <div className="switch-row">
              <div><div style={{ fontWeight: 600 }}>Chế độ giao diện</div></div>
              <div className="pill-group">
                <button
                  className={`pill-opt ${s.settings.theme === 'light' ? 'active' : ''}`}
                  onClick={async () => {
                    const res = await linguagoApi.updateSettings({ theme: 'light' });
                    setState(res.state);
                  }}
                >
                  Sáng
                </button>
                <button
                  className={`pill-opt ${s.settings.theme === 'dark' ? 'active' : ''}`}
                  onClick={async () => {
                    const res = await linguagoApi.updateSettings({ theme: 'dark' });
                    setState(res.state);
                  }}
                >
                  Tối
                </button>
              </div>
            </div>
            <div className="row between" style={{ paddingTop: 8 }}>
              {import.meta.env.DEV ? (
                <button className="btn btn-ghost btn-sm" onClick={handleOpenResetModal}>
                  <Icon name="refresh" size={15} /> Đặt lại tiến độ mẫu
                </button>
              ) : (
                <span />
              )}
              <button
                className="btn btn-danger btn-sm"
                onClick={async () => {
                  await linguagoApi.logout();
                  setState(prev => (prev ? { ...prev, user: { ...prev.user, loggedIn: false, role: 'learner' } } : prev));
                  showToast('Bạn đã đăng xuất.');
                  navigate('/login');
                }}
              >
                <Icon name="logout" size={15} /> Đăng xuất
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
