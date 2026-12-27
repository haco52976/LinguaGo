import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { linguagoApi } from '@/services/linguagoApi';
import type { AppState, AvatarOption, LanguageSpaceMeta } from '@/types/linguago';

interface ToastItem {
  id: string;
  message: string;
  undoFn?: () => void;
  onCommit?: () => void;
  secondsLeft?: number;
}

interface ModalState {
  type: 'modal' | 'sheet' | null;
  content: React.ReactNode;
}

interface AppContextValue {
  state: AppState | null;
  loading: boolean;
  error: string | null;
  avatars: AvatarOption[];
  interestTopics: string[];
  languageSpaces: LanguageSpaceMeta[];
  setState: React.Dispatch<React.SetStateAction<AppState | null>>;
  refresh: () => Promise<void>;
  showToast: (
    message: string,
    opts?: { duration?: number; seconds?: number; undoFn?: () => void; onCommit?: () => void }
  ) => void;
  openModal: (content: React.ReactNode) => void;
  openSheet: (content: React.ReactNode) => void;
  closeModal: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState | null>(null);
  const [avatars, setAvatars] = useState<AvatarOption[]>([]);
  const [interestTopics, setInterestTopics] = useState<string[]>([]);
  const [languageSpaces, setLanguageSpaces] = useState<LanguageSpaceMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [modal, setModal] = useState<ModalState>({ type: null, content: null });

  const refresh = useCallback(async () => {
    try {
      // Silently restore JWT session from HttpOnly cookie if present (survives F5 reload)
      await linguagoApi.refreshAuth();
      const res = await linguagoApi.bootstrap();
      setState(res.state);
      setAvatars(res.meta.avatars);
      setInterestTopics(res.meta.interestTopics);
      setLanguageSpaces(res.meta.languageSpaces);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể kết nối máy chủ — vui lòng kiểm tra kết nối và thử lại.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (state?.settings?.theme) {
      document.documentElement.dataset.theme = state.settings.theme;
    }
  }, [state?.settings?.theme]);

  const showToast = useCallback(
    (
      message: string,
      opts?: { duration?: number; seconds?: number; undoFn?: () => void; onCommit?: () => void }
    ) => {
      const id = 't-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
      if (opts?.undoFn) {
        const totalSec = opts.seconds || 6;
        setToasts(prev => [
          ...prev,
          { id, message, undoFn: opts.undoFn, onCommit: opts.onCommit, secondsLeft: totalSec },
        ]);
        let rem = totalSec;
        const iv = window.setInterval(() => {
          rem -= 1;
          if (rem <= 0) {
            window.clearInterval(iv);
            setToasts(prev => {
              const found = prev.find(t => t.id === id);
              if (found) opts.onCommit?.();
              return prev.filter(t => t.id !== id);
            });
          } else {
            setToasts(prev => prev.map(t => (t.id === id ? { ...t, secondsLeft: rem } : t)));
          }
        }, 1000);
        return;
      }

      setToasts(prev => [...prev, { id, message }]);
      window.setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, opts?.duration || 2800);
    },
    []
  );

  const openModal = useCallback((content: React.ReactNode) => {
    setModal({ type: 'modal', content });
  }, []);

  const openSheet = useCallback((content: React.ReactNode) => {
    setModal({ type: 'sheet', content });
  }, []);

  const closeModal = useCallback(() => {
    setModal({ type: null, content: null });
  }, []);

  // A11y: Escape đóng modal/bottom sheet và đưa tiêu điểm vào hộp thoại khi mở
  useEffect(() => {
    if (!modal.type) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', onKey);
    const box = document.querySelector<HTMLElement>('#modal-root .modal-box, #modal-root .sheet-box');
    box?.focus({ preventScroll: true });
    return () => document.removeEventListener('keydown', onKey);
  }, [modal.type, closeModal]);

  return (
    <AppContext.Provider
      value={{
        state,
        loading,
        error,
        avatars,
        interestTopics,
        languageSpaces,
        setState,
        refresh,
        showToast,
        openModal,
        openSheet,
        closeModal,
      }}
    >
      {children}

      {/* Modal / Bottom Sheet Portal */}
      <div id="modal-root">
        {modal.type === 'modal' && (
          <div
            className="modal-backdrop"
            role="presentation"
            onClick={e => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div className="modal-box" role="dialog" aria-modal="true" tabIndex={-1}>{modal.content}</div>
          </div>
        )}
        {modal.type === 'sheet' && (
          <div
            className="sheet-backdrop"
            role="presentation"
            onClick={e => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <div className="sheet-box" role="dialog" aria-modal="true" tabIndex={-1}>
              <div className="sheet-handle" />
              {modal.content}
            </div>
          </div>
        )}
      </div>

      {/* Toast Portal */}
      <div id="toast-root" role="status" aria-live="polite" aria-atomic="false">
        {toasts.map(t => (
          <div key={t.id} className="toast">
            <span>{t.undoFn ? `${t.message} (còn ${t.secondsLeft ?? 6}s)` : t.message}</span>
            {t.undoFn && (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setToasts(prev => prev.filter(x => x.id !== t.id));
                  t.undoFn?.();
                }}
              >
                Hoàn tác
              </button>
            )}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
