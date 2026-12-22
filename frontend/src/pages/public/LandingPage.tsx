import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { GogoMascot } from '@/components/common/Illustrations';
import { linguagoApi } from '@/services/linguagoApi';

export function LandingPage() {
  const { state, setState, languageSpaces, openModal, closeModal } = useApp();
  const navigate = useNavigate();

  if (!state) return null;
  const s = state;

  const handleToggleTheme = async () => {
    const res = await linguagoApi.updateSettings({ theme: s.settings.theme === 'dark' ? 'light' : 'dark' });
    setState(res.state);
  };

  const handleStart = async () => {
    const res = await linguagoApi.loginLearner({});
    setState(res.state);
    navigate('/app');
  };

  const handleOpenLang = () => {
    openModal(
      <div className="col">
        <div className="row between">
          <div>
            <h3>Không gian ngôn ngữ</h3>
            <p className="muted" style={{ fontSize: '0.86rem', marginTop: 2 }}>
              Mỗi ngôn ngữ có lộ trình, kho từ vựng ôn tập thông minh và bảng tiến độ hoàn toàn tách biệt.
            </p>
          </div>
          <button className="btn btn-ghost btn-icon" onClick={closeModal} aria-label="Đóng">
            <Icon name="x" size={18} />
          </button>
        </div>
        <div className="col" style={{ marginTop: 6 }}>
          {languageSpaces.map(lang => (
            <div
              key={lang.code}
              className={`card ${lang.active ? '' : 'subtle'}`}
              style={{
                padding: '14px 16px',
                borderColor: lang.active ? 'var(--color-brand-primary)' : 'var(--color-border-default)',
              }}
            >
              <div className="row between">
                <div className="row">
                  <span style={{ fontSize: '1.5rem' }}>{lang.flag}</span>
                  <div>
                    <div style={{ fontWeight: 700 }}>{lang.name}</div>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>{lang.levels}</div>
                  </div>
                </div>
                {lang.active ? <span className="badge primary">Đang học</span> : <span className="badge neutral">Sắp ra mắt</span>}
              </div>
              <p className="muted" style={{ fontSize: '0.82rem', marginTop: 8 }}>{lang.desc}</p>
            </div>
          ))}
        </div>
        <div className="row between" style={{ marginTop: 6 }}>
          <span className="muted" style={{ fontSize: '0.8rem' }}>
            Đang hoạt động: <strong>Tiếng Anh ({s.user.level})</strong>
          </span>
          <button className="btn btn-primary btn-sm" onClick={closeModal}>Đóng</button>
        </div>
      </div>
    );
  };

  return (
    <div style={{ maxWidth: 1180, margin: '0 auto', padding: '24px 18px 60px', display: 'flex', flexDirection: 'column', gap: 28 }}>
      <header className="topbar" style={{ position: 'static' }}>
        <div className="row">
          <div className="logo-mark">L</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.1rem', lineHeight: 1.1 }}>LinguaGo</div>
            <div className="muted" style={{ fontSize: '0.75rem' }}>Tự học Tiếng Anh A1–B2</div>
          </div>
        </div>
        <div className="row">
          <button className="btn btn-ghost btn-sm" id="ld-theme" onClick={handleToggleTheme}>
            <Icon name={s.settings.theme === 'dark' ? 'sun' : 'moon'} size={16} />{' '}
            {s.settings.theme === 'dark' ? 'Sáng' : 'Tối'}
          </button>
          <button className="btn btn-ghost btn-sm" id="ld-login" onClick={() => navigate('/login')}>
            Đăng nhập
          </button>
          <button className="btn btn-primary btn-sm" id="ld-start" onClick={handleStart}>
            Vào học ngay <Icon name="arrowRight" size={15} />
          </button>
        </div>
      </header>

      <section className="hero-card">
        <div className="split-main" style={{ alignItems: 'center' }}>
          <div className="col" style={{ gap: 16 }}>
            <div className="row" style={{ gap: 14, alignItems: 'center' }}>
              <GogoMascot variant="welcome" size={92} alt="Linh vật Gogo chào mừng bạn đến với LinguaGo" />
              <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
                <span className="badge primary">🇬🇧 Tiếng Anh CEFR A1 – B2</span>
                <span className="badge accent">Lộ trình S-Curve · 4 kỹ năng</span>
              </div>
            </div>
            <h1 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.55rem)', fontWeight: 800 }}>
              Học Tiếng Anh bài bản,
              <br />
              <span style={{ color: 'var(--color-brand-primary)' }}>rõ từng bước</span> mỗi ngày {s.settings.dailyGoalMin} phút
            </h1>
            <p className="muted" style={{ fontSize: '1rem', maxWidth: 560 }}>
              Chọn đúng trình độ A1–B2, theo dõi con đường bài học trực quan, ôn Từ vựng thông minh, học Ngữ pháp Mindmap,
              luyện Đọc – Viết – Nghe – Nói và đánh giá năng lực theo từng phần riêng biệt.
            </p>
            <div className="row" style={{ marginTop: 4 }}>
              <button className="btn btn-primary" id="ld-cta-main" onClick={handleStart}>
                Bắt đầu học Tiếng Anh {s.user.level} <Icon name="arrowRight" size={17} />
              </button>
              <button className="btn btn-ghost" id="ld-open-lang" onClick={handleOpenLang}>
                <Icon name="globe" size={17} /> Không gian ngôn ngữ
              </button>
            </div>
          </div>

          <div className="card navy" style={{ padding: 22 }}>
            <div className="row between" style={{ marginBottom: 14 }}>
              <span className="badge" style={{ background: '#172E4F', color: '#60A5FA' }}>Mục tiêu hôm nay</span>
              <span style={{ fontSize: '0.84rem', color: '#FBBF24', fontWeight: 700 }}>
                🔥 Chuỗi {s.settings.streak} ngày
              </span>
            </div>
            <div style={{ fontSize: '1.55rem', fontWeight: 800 }}>confident</div>
            <div className="mono" style={{ color: '#94A3B8', fontSize: '0.86rem', marginTop: 2 }}>
              /ˈkɒnfɪdənt/ · adjective
            </div>
            <div style={{ marginTop: 14, padding: '12px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.06)' }}>
              <div style={{ fontWeight: 700, color: '#38BDF8' }}>tự tin</div>
              <div style={{ fontSize: '0.85rem', color: '#CBD5E1', marginTop: 4 }}>
                &quot;Yes, I feel confident about the pitch.&quot;
              </div>
            </div>
            <div className="row" style={{ marginTop: 14, justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Lặp lại ngắt quãng thông minh</span>
              <span className="badge success">Khớp 4 kỹ năng</span>
            </div>
          </div>
        </div>
      </section>

      <section className="col">
        <div className="sec-heading">Lộ trình 3 bước rõ ràng</div>
        <div className="grid-3">
          <div className="card col">
            <span className="badge primary" style={{ width: 'fit-content' }}>Bước 1 · Chọn cấp độ</span>
            <h3>Lộ trình S-Curve &amp; Nền tảng</h3>
            <p className="muted" style={{ fontSize: '0.9rem' }}>
              Chọn khóa A1–B2 phù hợp, đi theo con đường từng bài học kèm Từ vựng thông minh và Ngữ pháp Mindmap cây nhánh.
            </p>
          </div>
          <div className="card col">
            <span className="badge accent" style={{ width: 'fit-content' }}>Bước 2 · Thực hành 4 kỹ năng</span>
            <h3>Đọc · Viết · Nghe · Nói</h3>
            <p className="muted" style={{ fontSize: '0.9rem' }}>
              Kho bài học biên soạn sẵn A1–B2, hỗ trợ tùy chọn tạo thêm bài đọc/viết từ văn bản của bạn hoặc AI khi cần.
            </p>
          </div>
          <div className="card col">
            <span className="badge success" style={{ width: 'fit-content' }}>Bước 3 · Đánh giá &amp; Báo cáo</span>
            <h3>Trung tâm Kiểm tra &amp; Tiến độ PDF</h3>
            <p className="muted" style={{ fontSize: '0.9rem' }}>
              Kiểm tra theo Unit, theo từng kỹ năng hoặc tổng hợp CEFR — theo dõi tiến độ riêng biệt và xuất PDF.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
