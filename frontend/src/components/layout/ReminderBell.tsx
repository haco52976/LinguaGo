import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi, type SyncReminders } from '@/services/linguagoApi';

function getCurrentHHMM(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

/**
 * UC-25 Study Reminder Timer & Global Bell Popover (Topbar)
 * - Runs a 60s interval checking configured `reminderTime` vs daily goal progress
 * - Fires Browser Notification API when permitted + highlights unread red dot on Bell
 * - Provides 1-click "Thử thông báo ngay", "Hoãn 15 phút", and "Học ngay"
 */
export function ReminderBell() {
  const { state, setState, showToast } = useApp();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(false);
  const [notifPerm, setNotifPerm] = useState<string>(() =>
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported'
  );
  const lastFiredKeyRef = useRef<string>('');

  // Cấu hình và tiến độ lấy từ PostgreSQL; chưa tải xong thì dùng tạm giá trị trong state
  const [rem, setRem] = useState<SyncReminders | null>(null);
  const reloadRem = () => {
    linguagoApi.getSyncReminders().then(setRem).catch(() => undefined);
  };
  useEffect(reloadRem, [open, state?.settings.reminderTime, state?.settings.reminderEnabled, state?.settings.dailyGoalMin]);

  const reminderEnabled = rem?.enabled ?? state?.settings.reminderEnabled ?? true;
  const reminderTime = rem?.reminderTime || state?.settings.reminderTime || '20:00';
  const dailyGoal = rem?.dailyGoalMin || state?.settings.dailyGoalMin || 15;
  const streak = rem?.streak ?? state?.settings.streak ?? 0;
  const todayMins = rem?.learnedMinToday ?? state?.settings.learnedMinToday ?? 0;
  const goalMet = todayMins >= dailyGoal;

  const fireBrowserNotification = (title: string, body: string) => {
    setUnread(true);
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        const n = new Notification(title, { body });
        n.onclick = () => {
          window.focus();
          navigate('/app/listen-speak');
          n.close();
        };
      } catch {
        // ignore notification errors in restricted contexts
      }
    }
  };

  // Global 60s Reminder Timer (UC-25)
  useEffect(() => {
    if (!state || !reminderEnabled || goalMet) return;

    const checkReminder = () => {
      const hhmm = getCurrentHHMM();
      const todayKey = `${new Date().toDateString()}-${hhmm}`;
      const snoozeUntil = state.settings.reminderSnoozeUntil || 0;
      if (Date.now() < snoozeUntil) return;
      if (hhmm === reminderTime && lastFiredKeyRef.current !== todayKey) {
        lastFiredKeyRef.current = todayKey;
        fireBrowserNotification(
          'LinguaGo — Đến giờ luyện tiếng Anh!',
          `Bạn mới học ${todayMins}/${dailyGoal} phút hôm nay. Vào ôn 5 phút để giữ chuỗi ${streak} ngày nhé!`
        );
      }
    };

    checkReminder();
    const iv = window.setInterval(checkReminder, 60000);
    return () => window.clearInterval(iv);
  }, [state, reminderEnabled, reminderTime, goalMet, todayMins, dailyGoal]);

  if (!state) return null;

  const handleRequestPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      showToast('Trình duyệt hiện tại không hỗ trợ Notification API.');
      return;
    }
    const perm = await Notification.requestPermission();
    setNotifPerm(perm);
    if (perm === 'granted') {
      showToast('Đã bật thông báo trình duyệt cho nhắc nhở học tập!');
    } else {
      showToast('Thông báo trình duyệt chưa được cấp quyền.');
    }
  };

  const handleDemoTrigger = async () => {
    try {
      const res = await linguagoApi.triggerReminderDemo();
      setState(res.state);
      fireBrowserNotification(
        'LinguaGo — Nhắc nhở học tập (UC-25)',
        `Mục tiêu hôm nay: ${todayMins}/${dailyGoal} phút · Chuỗi ${streak} ngày đang chờ bạn!`
      );
      showToast('Đã kích hoạt thông báo nhắc học (UC-25)!');
    } catch {
      showToast('Không thể kích hoạt nhắc học lúc này.');
    }
  };

  const handleSnooze = async () => {
    try {
      await linguagoApi.snoozeSyncReminder(15);
      const res = await linguagoApi.snoozeReminder();
      setState(res.state);
      reloadRem();
      setUnread(false);
      setOpen(false);
      showToast('Đã hoãn nhắc nhở thêm 15 phút.');
    } catch {
      showToast('Không thể hoãn nhắc nhở.');
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <button
        type="button"
        className="btn btn-ghost btn-icon reminder-bell-btn"
        title={`Nhắc học hàng ngày (${reminderTime})`}
        aria-label="Nhắc nhở học tập"
        onClick={() => {
          setOpen(v => !v);
          setUnread(false);
        }}
      >
        <Icon name="bell" size={18} />
        {(unread || (!goalMet && reminderEnabled)) && <span className="reminder-bell-dot" />}
      </button>

      {open && (
        <div className="reminder-pop">
          <div className="row between" style={{ alignItems: 'center' }}>
            <strong style={{ fontSize: '0.94rem' }}>Nhắc nhở học tập</strong>
            <span className={`badge ${reminderEnabled ? 'success' : 'neutral'}`}>
              {reminderEnabled ? `Bật · ${reminderTime}` : 'Đang tắt'}
            </span>
          </div>

          <div className="card subtle col" style={{ padding: '10px 12px', gap: 4, fontSize: '0.84rem' }}>
            <div className="row between">
              <span>Tiến độ hôm nay</span>
              <strong>{todayMins} / {dailyGoal} phút</strong>
            </div>
            <div className="as-mini-progress">
              <div style={{ width: `${Math.min(100, Math.round((todayMins / Math.max(1, dailyGoal)) * 100))}%` }} />
            </div>
            <span className="muted" style={{ fontSize: '0.78rem', marginTop: 2 }}>
              {goalMet
                ? '✅ Bạn đã hoàn thành mục tiêu hôm nay!'
                : `Bộ đếm Timer tự động nhắc lúc ${reminderTime} nếu chưa đủ mục tiêu.`}
            </span>
          </div>

          {notifPerm !== 'granted' && notifPerm !== 'unsupported' && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => void handleRequestPermission()}>
              <Icon name="bell" size={14} /> Bật thông báo trình duyệt
            </button>
          )}

          <div className="row" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ flex: 1 }}
              onClick={() => {
                setOpen(false);
                navigate('/app/listen-speak');
              }}
            >
              Học ngay →
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => void handleSnooze()}>
              Hoãn 15p
            </button>
          </div>

          <div className="row between" style={{ paddingTop: 6, borderTop: '1px solid var(--color-border-default)' }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ fontSize: '0.78rem', padding: '4px 8px' }}
              onClick={() => void handleDemoTrigger()}
            >
              ⚡ Thử thông báo ngay
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ fontSize: '0.78rem', padding: '4px 8px' }}
              onClick={() => {
                setOpen(false);
                navigate('/app/profile');
              }}
            >
              Đổi giờ nhắc →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
