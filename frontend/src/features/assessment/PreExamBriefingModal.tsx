import { useEffect, useState } from 'react';
import { Icon } from '@/components/common/Icons';
import { cefrPillClass, type ExamBriefingTarget } from './assessmentTypes';

interface PreExamBriefingModalProps {
  target: ExamBriefingTarget | null;
  onClose: () => void;
  onStart: (mode: 'exam' | 'practice') => void;
}

export function PreExamBriefingModal({ target, onClose, onStart }: PreExamBriefingModalProps) {
  const [mode, setMode] = useState<'exam' | 'practice'>('exam');

  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [target, onClose]);

  if (!target) return null;

  return (
    <div className="as-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="as-modal-card" onClick={e => e.stopPropagation()}>
        <div className="row between" style={{ alignItems: 'flex-start', gap: 12 }}>
          <div className="col" style={{ gap: 6 }}>
            <div className="row" style={{ gap: 8 }}>
              <span className={cefrPillClass(target.level)}>CEFR {target.level}</span>
              <span className="badge neutral">{target.categoryLabel}</span>
            </div>
            <h2 style={{ fontSize: '1.28rem', margin: 0 }}>{target.title}</h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ minWidth: 36, minHeight: 36, padding: 0 }}
            aria-label="Đóng"
            onClick={onClose}
          >
            <Icon name="x" size={18} />
          </button>
        </div>

        {/* 3 Key Exam Stats */}
        <div className="as-brief-stats">
          <div className="as-brief-stat">
            <span className="as-brief-icon sky"><Icon name="clipboard" size={18} /></span>
            <div>
              <strong>{target.questionCount} câu hỏi</strong>
              <div className="muted">Trắc nghiệm 4 lựa chọn</div>
            </div>
          </div>
          <div className="as-brief-stat">
            <span className="as-brief-icon amber"><Icon name="clock" size={18} /></span>
            <div>
              <strong>{mode === 'exam' ? `${target.durationMins} phút` : 'Không giới hạn'}</strong>
              <div className="muted">{mode === 'exam' ? 'Đồng hồ đếm ngược' : 'Tự do suy nghĩ'}</div>
            </div>
          </div>
          <div className="as-brief-stat">
            <span className="as-brief-icon emerald"><Icon name="trophy" size={18} /></span>
            <div>
              <strong>Mốc đạt ≥ {target.passScore}/10</strong>
              <div className="muted">Chấm điểm &amp; giải thích</div>
            </div>
          </div>
        </div>

        {/* Mode Selector: Exam vs Practice */}
        <div className="col" style={{ gap: 8 }}>
          <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
            Chọn chế độ làm bài
          </div>
          <div className="as-mode-grid">
            <button
              type="button"
              className={`as-mode-opt ${mode === 'exam' ? 'active' : ''}`}
              onClick={() => setMode('exam')}
            >
              <div className="row between">
                <strong>Thi thử chuẩn giờ</strong>
                <span className="badge primary">Mặc định</span>
              </div>
              <span className="muted">
                Mở phòng thi toàn màn hình có đồng hồ đếm ngược, ẩn đáp án cho đến khi nộp bài và ghi nhận vào bảng điểm.
              </span>
            </button>

            <button
              type="button"
              className={`as-mode-opt ${mode === 'practice' ? 'active' : ''}`}
              onClick={() => setMode('practice')}
            >
              <div className="row between">
                <strong>Luyện tập giải thích ngay</strong>
                <span className="badge success">Không áp lực</span>
              </div>
              <span className="muted">
                Không giới hạn thời gian; xem đáp án đúng và lời giải chi tiết ngay sau khi chọn từng câu.
              </span>
            </button>
          </div>
        </div>

        <div className="as-modal-foot">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Để sau
          </button>
          <button type="button" className="btn btn-primary" onClick={() => onStart(mode)}>
            <Icon name="play" size={15} /> Vào phòng thi toàn màn hình →
          </button>
        </div>
      </div>
    </div>
  );
}
