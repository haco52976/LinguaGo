import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { linguagoApi, type SyncOverview } from '@/services/linguagoApi';

// Nạp lại mỗi khi đổi trang hoặc đổi trình độ để số liệu luôn mới
export function useSyncOverview(level?: string) {
  const { pathname } = useLocation();
  const [data, setData] = useState<SyncOverview | null>(null);
  const [error, setError] = useState(false);

  const reload = useCallback(async () => {
    try {
      setData(await linguagoApi.getSyncOverview());
      setError(false);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload, pathname, level]);

  return { data, error, reload };
}
