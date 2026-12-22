import { Icon } from '@/components/common/Icons';

export interface AudioSegment {
  speaker?: string;
  en: string;
  vi?: string;
}

interface AudioPlayerProps {
  segments: AudioSegment[];
  activeIdx: number;
  isPlaying: boolean;
  speed: number;
  accent: string;
  loop: boolean;
  variant: 'reading' | 'listening';
  showVi?: boolean;
  showTranscript?: boolean;
  transcriptLocked?: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectSeg: (idx: number) => void;
  onToggleLoop: () => void;
  onSpeedChange: (sp: number) => void;
  onToggleAccent: () => void;
  onFontDec?: () => void;
  onFontInc?: () => void;
  onToggleVi?: () => void;
  onToggleTranscript?: () => void;
  audioUrl?: string | null;
}

function fmtMMSS(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function UnifiedAudioPlayer({
  segments,
  activeIdx,
  isPlaying,
  speed,
  accent,
  loop,
  variant,
  showVi = true,
  showTranscript = false,
  transcriptLocked = false,
  onTogglePlay,
  onPrev,
  onNext,
  onSelectSeg,
  onToggleLoop,
  onSpeedChange,
  onToggleAccent,
  onFontDec,
  onFontInc,
  onToggleVi,
  onToggleTranscript,
  audioUrl,
}: AudioPlayerProps) {
  const weights = segments.map(seg => Math.max(3, String(seg.en || '').trim().split(/\s+/).length));
  const totalWords = weights.reduce((a, b) => a + b, 0) || 1;
  const estTotalSec = Math.max(8, Math.round(totalWords / 2.3 / (speed || 1)));
  let wordsBefore = 0;
  for (let i = 0; i < Math.max(0, activeIdx); i++) wordsBefore += weights[i] || 0;
  const estCurSec = activeIdx >= 0 ? Math.min(estTotalSec, Math.round((wordsBefore / totalWords) * estTotalSec)) : 0;
  const activeSeg = activeIdx >= 0 ? segments[activeIdx] : null;
  const segCount = segments.length;

  return (
    <div className="lg-audio-player">
      {audioUrl && (
        <div
          className="row between wrap"
          style={{
            gap: 10,
            padding: '8px 12px',
            borderRadius: 12,
            background: 'var(--color-bg-subtle)',
            border: '1px solid var(--color-border-default)',
          }}
        >
          <span className="badge primary" style={{ fontSize: '0.76rem' }}>
            <Icon name="volume" size={13} /> Audio bản xứ (.mp3)
          </span>
          <audio
            controls
            preload="metadata"
            src={audioUrl}
            style={{ flex: 1, minWidth: 220, height: 34 }}
          />
        </div>
      )}
      <div className="lg-seek-row">
        <span className="lg-seek-time">
          {activeIdx >= 0 ? `Đoạn ${activeIdx + 1}/${segCount}` : `0/${segCount} đoạn`} · ~{fmtMMSS(estCurSec)}
        </span>
        <div className="lg-seek" role="group" aria-label="Thanh tiến độ theo từng câu">
          {segments.map((seg, i) => {
            const cls = i === activeIdx ? 'active' : activeIdx > i ? 'past' : '';
            return (
              <button
                key={i}
                type="button"
                className={`lg-seek-seg ${cls}`}
                style={{ flex: weights[i] }}
                title={`Nhảy tới đoạn ${i + 1}: ${(seg.en || '').slice(0, 48)}`}
                onClick={() => onSelectSeg(i)}
              />
            );
          })}
        </div>
        <span className="lg-seek-time">~{fmtMMSS(estTotalSec)}</span>
      </div>

      <div className="lg-player-controls">
        <div className="row" style={{ gap: 8 }}>
          <button type="button" className="btn btn-ghost btn-icon" title="Đoạn trước" disabled={activeIdx <= 0} onClick={onPrev}>
            <Icon name="skipBack" size={16} />
          </button>
          <button
            type="button"
            className="lg-play-circle"
            title={isPlaying ? 'Tạm dừng' : 'Phát audio'}
            aria-label={isPlaying ? 'Tạm dừng' : 'Phát audio'}
            onClick={onTogglePlay}
          >
            <Icon name={isPlaying ? 'pause' : 'play'} size={20} />
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-icon"
            title="Đoạn tiếp"
            disabled={activeIdx >= segCount - 1}
            onClick={onNext}
          >
            <Icon name="skipForward" size={16} />
          </button>
          <button
            type="button"
            className={`btn ${loop ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
            title="Lặp lại đoạn hiện tại"
            onClick={onToggleLoop}
          >
            <Icon name="refresh" size={14} /> Lặp
          </button>
        </div>

        <div className="row" style={{ gap: 8 }}>
          <div className="pill-group" aria-label="Tốc độ đọc">
            {[0.75, 1.0, 1.25].map(spVal => (
              <button
                key={spVal}
                type="button"
                className={`pill-opt ${speed === spVal ? 'active' : ''}`}
                onClick={() => onSpeedChange(spVal)}
              >
                {spVal}×
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-ghost btn-sm" title="Đổi giọng Anh-Mỹ / Anh-Anh" onClick={onToggleAccent}>
            <Icon name="volume" size={14} /> {accent === 'en-GB' ? 'UK' : 'US'}
          </button>

          {variant === 'reading' ? (
            <>
              <div className="pill-group">
                <button type="button" className="pill-opt" title="Giảm cỡ chữ" onClick={onFontDec}>A-</button>
                <button type="button" className="pill-opt" title="Tăng cỡ chữ" onClick={onFontInc}>A+</button>
              </div>
              <button
                type="button"
                className={`btn ${showVi ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
                onClick={onToggleVi}
              >
                {showVi ? 'Ẩn dịch VI' : 'Hiện dịch VI'}
              </button>
            </>
          ) : (
            <button
              type="button"
              className={`btn ${showTranscript ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              disabled={transcriptLocked}
              title={transcriptLocked ? 'Chế độ Làm đề khóa lời thoại đến khi nộp bài' : undefined}
              onClick={onToggleTranscript}
            >
              <Icon name="fileText" size={14} />{' '}
              {transcriptLocked ? 'Khóa lời thoại' : showTranscript ? 'Ẩn lời thoại' : 'Xem lời thoại'}
            </button>
          )}
        </div>
      </div>

      {variant === 'listening' ? (
        showTranscript && !transcriptLocked ? (
          <div className="lg-player-caption">
            {activeSeg ? (
              <>
                <div className="cap-en">
                  {activeSeg.speaker && (
                    <span className="badge primary" style={{ marginRight: 6 }}>{activeSeg.speaker}</span>
                  )}
                  {activeSeg.en}
                </div>
                {activeSeg.vi && <div className="cap-vi">{activeSeg.vi}</div>}
              </>
            ) : (
              <div className="col" style={{ gap: 6, textAlign: 'left' }}>
                {segments.map((sg, i) => (
                  <div
                    key={i}
                    style={{ fontSize: '0.86rem', cursor: 'pointer', padding: '4px 8px', borderRadius: 8, background: 'var(--color-bg-subtle)' }}
                    onClick={() => onSelectSeg(i)}
                  >
                    <strong>{sg.speaker ? `${sg.speaker}: ` : `Đoạn ${i + 1}: `}</strong>
                    {sg.en}
                    {sg.vi && <div className="muted" style={{ fontSize: '0.8rem' }}>{sg.vi}</div>}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="muted" style={{ fontSize: '0.8rem', textAlign: 'center' }}>
            {transcriptLocked
              ? '🔒 Đang ở chế độ Làm đề — Lời thoại sẽ mở sau khi bạn bấm Nộp bài.'
              : '🎧 Lời thoại mặc định ẩn để rèn phản xạ nghe thực tế. Bấm "Xem lời thoại" khi cần đối chiếu.'}
          </div>
        )
      ) : activeSeg ? (
        <div className="lg-player-caption">
          <div className="cap-en">{activeSeg.en}</div>
          {showVi && activeSeg.vi && <div className="cap-vi">{activeSeg.vi}</div>}
        </div>
      ) : null}
    </div>
  );
}
