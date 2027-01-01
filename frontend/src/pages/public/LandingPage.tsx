import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { GogoMascot } from '@/components/common/Illustrations';
import { linguagoApi } from '@/services/linguagoApi';

const LD_SKILLS = [
  { title: 'Đọc hiểu', badge: '176 bài đọc', tone: 'primary', img: '/assets/illustrations/cover-office-email.webp', desc: 'Email, thông báo và bài báo TOEIC Part 6–7 cùng bài CEFR, có giải thích từng câu hỏi.' },
  { title: 'Luyện viết', badge: 'Chấm theo tiêu chí', tone: 'accent', img: '/assets/illustrations/cover-hr-interview.webp', desc: 'Viết email công việc, nhận nhận xét về ngữ pháp, từ vựng và bố cục.' },
  { title: 'Nghe chép chính tả', badge: 'Điều chỉnh tốc độ', tone: 'success', img: '/assets/illustrations/cover-team-meeting.webp', desc: 'Nghe từng câu ở tốc độ 0.6×–1.25×, gõ lại và đối chiếu từng từ.' },
  { title: 'Luyện nói', badge: 'Chấm phát âm', tone: 'warning', img: '/assets/illustrations/cover-hotel-dining.webp', desc: 'Nhại giọng cả đoạn và nhập vai hội thoại, xem từ nào cần sửa ngay sau khi đọc.' },
];

const LD_LEVELS = [
  { lv: 'A1', title: 'Khởi đầu nền tảng', desc: '2 chặng · câu đơn giản, từ vựng công sở cơ bản' },
  { lv: 'A2', title: 'Giao tiếp công việc', desc: '2 chặng · thì quá khứ, so sánh, email ngắn' },
  { lv: 'B1', title: 'Thảo luận & Đàm phán', desc: '2 chặng · bị động, điều kiện, mệnh đề quan hệ' },
  { lv: 'B2', title: 'Phân tích & Chuyên ngành', desc: '2 chặng · đảo ngữ, giả định, văn phong trang trọng' },
];

const LD_FAQ = [
  { q: 'LinguaGo phù hợp với ai?', a: 'Người tự học từ mất gốc đến trung cấp (A1–B2) và người ôn TOEIC. Bạn chọn đúng trình độ, hệ thống chia lộ trình thành các chặng nhỏ để theo từng bước.' },
  { q: 'Mỗi ngày cần học bao lâu?', a: 'Chỉ cần 5, 10 hoặc 15 phút mỗi ngày. Bạn tự đặt mục tiêu, chuỗi ngày học và nhắc học giúp giữ nhịp đều đặn.' },
  { q: 'Ôn từ vựng thông minh hoạt động thế nào?', a: 'Mỗi lần ôn bạn tự đánh giá mức nhớ. Từ khó sẽ quay lại sớm, từ dễ được giãn cách xa hơn để nhớ lâu mà không phải ôn thừa.' },
  { q: 'Có luyện nói được trên điện thoại không?', a: 'Có. Bạn bấm mic, đọc câu mẫu và xem kết quả đối chiếu từng từ. Âm thanh được xử lý trên trình duyệt, ứng dụng không lưu tệp ghi âm của bạn.' },
  { q: 'Mất mạng giữa chừng thì sao?', a: 'Ứng dụng báo khi mất kết nối và có nút Thử lại khi tải lỗi. Thao tác lưu tiến độ sẽ hoãn cho đến khi mạng trở lại.' },
];

const LEGAL_TERMS = [
  'LinguaGo là sản phẩm học tập phục vụ mục đích giáo dục. Bạn dùng dịch vụ cho việc học cá nhân và không được can thiệp trái phép vào hệ thống.',
  'Nội dung bài học, đề luyện tập chỉ mang tính tham khảo và không thay thế kỳ thi chính thức.',
  'Chúng tôi có thể cập nhật điều khoản khi tính năng thay đổi; bản mới có hiệu lực ngay khi đăng tải.',
];
const LEGAL_PRIVACY = [
  'Chúng tôi lưu những dữ liệu cần cho việc học: tiến độ, kết quả bài làm và cài đặt cá nhân.',
  'Âm thanh luyện nói được xử lý riêng tư trên trình duyệt của bạn, ứng dụng không lưu tệp ghi âm.',
  'Chúng tôi không bán dữ liệu của bạn cho bên thứ ba.',
];

export function LandingPage() {
  const { state, setState, languageSpaces, openModal, closeModal } = useApp();
  const navigate = useNavigate();
  const [flipped, setFlipped] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!state) return null;
  const s = state;

  const handleToggleTheme = async () => {
    const nextTheme = s.settings.theme === 'dark' ? 'light' : 'dark';
    if (!s.user.loggedIn) {
      window.localStorage.setItem('linguago_theme', nextTheme);
      setState(prev => (prev ? { ...prev, settings: { ...prev.settings, theme: nextTheme } } : prev));
      return;
    }
    try {
      const res = await linguagoApi.updateSettings({ theme: nextTheme });
      setState(res.state);
    } catch {
      setState(prev => (prev ? { ...prev, settings: { ...prev.settings, theme: nextTheme } } : prev));
    }
  };

  const handleStart = () => {
    if (s.user.loggedIn) {
      navigate('/app');
    } else {
      navigate('/login');
    }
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

  const openLegal = (title: string, paragraphs: string[]) => {
    openModal(
      <div className="col" style={{ gap: 12 }}>
        <div className="row between">
          <h3>{title}</h3>
          <button className="btn btn-ghost btn-icon" onClick={closeModal} aria-label="Đóng">
            <Icon name="x" size={18} />
          </button>
        </div>
        {paragraphs.map((t, i) => (
          <p key={i} className="muted" style={{ fontSize: '0.9rem', margin: 0 }}>{t}</p>
        ))}
        <button className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-end' }} onClick={closeModal}>Đã hiểu</button>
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
                <span className="badge primary">CEFR A1 – B2</span>
                <span className="badge accent">Lộ trình 4 kỹ năng</span>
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

          <div className="ld-preview col" style={{ gap: 10 }}>
            <div className="row between">
              <span className="badge primary">Thử lật thẻ ngay</span>
              {s.user.loggedIn ? (
                <span style={{ fontSize: '0.84rem', color: 'var(--color-status-warning-text)', fontWeight: 700 }}>
                  🔥 Chuỗi {s.settings.streak} ngày
                </span>
              ) : (
                <span className="muted" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Flashcard 3D</span>
              )}
            </div>
            <button
              type="button"
              className={`ld-flip ${flipped ? 'is-flipped' : ''}`}
              aria-pressed={flipped}
              aria-label="Thẻ từ vựng mẫu: bấm để lật xem nghĩa"
              onClick={() => setFlipped(f => !f)}
            >
              <span className="ld-flip-inner">
                <span className="ld-flip-face ld-flip-front">
                  <img src="/assets/illustrations/gogo-welcome.webp" alt="" aria-hidden="true" className="ld-flip-mascot" />
                  <strong className="ld-flip-word">confident</strong>
                  <span className="ipa-text muted">/ˈkɒnfɪdənt/ · adjective</span>
                  <span className="ld-flip-hint">Chạm để lật thẻ</span>
                </span>
                <span className="ld-flip-face ld-flip-back">
                  <strong className="ld-flip-word" style={{ color: 'var(--color-brand-primary)' }}>tự tin</strong>
                  <span className="muted" style={{ fontSize: '0.9rem' }}>&quot;Yes, I feel confident about the pitch.&quot;</span>
                  <span className="ld-flip-hint">Lặp lại ngắt quãng thông minh</span>
                </span>
              </span>
            </button>
            <span className="muted" style={{ fontSize: '0.78rem', textAlign: 'center' }}>
              Trên điện thoại: lật thẻ rồi vuốt trái (quên) hoặc phải (nhớ).
            </span>
          </div>
        </div>
      </section>

      <section className="col" aria-labelledby="ld-skills-h">
        <div className="sec-heading" id="ld-skills-h">4 kỹ năng cốt lõi, luyện như đi làm thật</div>
        <div className="ld-skill-grid">
          {LD_SKILLS.map(k => (
            <article key={k.title} className="card ld-skill">
              <img src={k.img} alt="" aria-hidden="true" loading="lazy" className="ld-skill-img" />
              <div className="col" style={{ gap: 4 }}>
                <span className={`badge ${k.tone}`} style={{ width: 'fit-content' }}>{k.badge}</span>
                <h3>{k.title}</h3>
                <p className="muted" style={{ fontSize: '0.88rem', margin: 0 }}>{k.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="col" aria-labelledby="ld-path-h">
        <div className="sec-heading" id="ld-path-h">Lộ trình A1 → B2 qua 8 chặng</div>
        <ol className="ld-path">
          {LD_LEVELS.map(l => (
            <li key={l.lv} className="card ld-path-step">
              <span className={`path-stage-badge lv-${l.lv}`}>{l.lv}</span>
              <strong>{l.title}</strong>
              <span className="muted" style={{ fontSize: '0.84rem' }}>{l.desc}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="col" aria-labelledby="ld-faq-h">
        <div className="sec-heading" id="ld-faq-h">Câu hỏi thường gặp</div>
        <div className="col" style={{ gap: 8 }}>
          {LD_FAQ.map((f, i) => (
            <div key={f.q} className="card ld-faq">
              <h3 style={{ margin: 0, fontSize: '1rem' }}>
                <button
                  type="button"
                  className="ld-faq-q"
                  aria-expanded={openFaq === i}
                  aria-controls={`ld-faq-a-${i}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{f.q}</span>
                  <span className={`ld-faq-chev ${openFaq === i ? 'open' : ''}`} aria-hidden="true"><Icon name="chevRight" size={18} /></span>
                </button>
              </h3>
              {openFaq === i && (
                <p id={`ld-faq-a-${i}`} className="muted" style={{ margin: '8px 0 0', fontSize: '0.92rem' }}>{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <footer className="ld-footer">
        <div className="row" style={{ gap: 10 }}>
          <div className="logo-mark">L</div>
          <div>
            <strong>LinguaGo</strong>
            <div className="muted" style={{ fontSize: '0.78rem' }}>Tự học Tiếng Anh CEFR A1–B2</div>
          </div>
        </div>
        <nav className="row" style={{ gap: 14, flexWrap: 'wrap' }} aria-label="Liên kết chân trang">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => openLegal('Điều khoản sử dụng', LEGAL_TERMS)}>
            Điều khoản sử dụng
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => openLegal('Chính sách bảo mật', LEGAL_PRIVACY)}>
            Chính sách bảo mật
          </button>
        </nav>
        <span className="muted" style={{ fontSize: '0.76rem' }}>© 2026 LinguaGo · Đồ án môn Công nghệ phần mềm</span>
      </footer>
    </div>
  );
}
