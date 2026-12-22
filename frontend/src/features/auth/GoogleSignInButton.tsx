import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { linguagoApi } from '@/services/linguagoApi';

interface GoogleSignInButtonProps {
  onError: (msg: string) => void;
  onBusyChange?: (busy: boolean) => void;
}

export function GoogleSignInButton({ onError, onBusyChange }: GoogleSignInButtonProps) {
  const { setState, showToast } = useApp();
  const navigate = useNavigate();
  const [googleClientId, setGoogleClientId] = useState<string | null>(null);
  const btnWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    linguagoApi
      .getAuthConfig()
      .then((cfg) => {
        if (active && cfg.googleEnabled && cfg.googleClientId) {
          setGoogleClientId(cfg.googleClientId);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!googleClientId || !btnWrapRef.current) return;

    const renderBtn = () => {
      const g = (window as any).google;
      if (!g?.accounts?.id || !btnWrapRef.current) return;
      g.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response: { credential?: string }) => {
          if (!response.credential) return;
          onError('');
          onBusyChange?.(true);
          try {
            const res = await linguagoApi.loginWithGoogle({ idToken: response.credential });
            setState(res.state);
            showToast(`Chào mừng ${res.user.name} đến với LinguaGo!`);
            navigate('/app');
          } catch (e: any) {
            onError(e?.response?.data?.error || 'Đăng nhập Google thất bại.');
          } finally {
            onBusyChange?.(false);
          }
        },
      });
      const containerWidth = Math.max(
        260,
        Math.min(400, Math.floor(btnWrapRef.current.clientWidth || 380))
      );
      btnWrapRef.current.innerHTML = '';
      g.accounts.id.renderButton(btnWrapRef.current, {
        theme: 'outline',
        size: 'large',
        width: containerWidth,
        text: 'continue_with',
        shape: 'rectangular',
        locale: 'vi',
      });
    };

    if ((window as any).google?.accounts?.id) {
      renderBtn();
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]'
    );
    if (existingScript) {
      existingScript.addEventListener('load', renderBtn);
      return () => existingScript.removeEventListener('load', renderBtn);
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = renderBtn;
    document.body.appendChild(script);
  }, [googleClientId, navigate, onBusyChange, onError, setState, showToast]);

  if (!googleClientId) return null;

  return (
    <div className="auth-social-section">
      <div ref={btnWrapRef} className="auth-google-slot" />
      <div className="auth-divider" role="separator">
        <span>hoặc dùng email</span>
      </div>
    </div>
  );
}
