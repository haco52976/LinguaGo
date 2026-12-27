import { useEffect, useState } from 'react';
import { useApp } from '@/app/AppContext';

/** Cảnh báo mềm khi mất mạng; tự ẩn kèm toast khi có mạng trở lại. */
export function NetworkBanner() {
  const { showToast } = useApp();
  const [offline, setOffline] = useState(() => typeof navigator !== 'undefined' && navigator.onLine === false);

  useEffect(() => {
    const goOffline = () => setOffline(true);
    const goOnline = () => {
      setOffline(false);
      showToast('Đã kết nối lại mạng!');
    };
    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, [showToast]);

  if (!offline) return null;
  return (
    <div className="network-banner" role="status" aria-live="polite">
      <span aria-hidden="true">📡</span> Mất kết nối mạng — một số thao tác lưu tiến độ sẽ tạm hoãn
    </div>
  );
}
