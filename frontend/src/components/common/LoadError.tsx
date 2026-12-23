import { GogoMascot } from '@/components/common/Illustrations';

/** Trạng thái lỗi tải dữ liệu thống nhất: linh vật + thông báo + nút Thử lại (không để màn hình trắng). */
export function LoadError({
  title = 'Không tải được nội dung',
  message = 'Có thể mạng đang chập chờn hoặc máy chủ chưa phản hồi. Bạn thử lại nhé.',
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry: () => void;
}) {
  return (
    <div className="card col load-error" role="alert" style={{ padding: 28, gap: 10, alignItems: 'center', textAlign: 'center' }}>
      <GogoMascot variant="empty" size={84} alt="Linh vật Gogo báo lỗi tải dữ liệu" />
      <h3>{title}</h3>
      <p className="muted" style={{ margin: 0, fontSize: '0.9rem', maxWidth: 420 }}>{message}</p>
      <button type="button" className="btn btn-primary btn-sm" onClick={onRetry}>
        Thử lại
      </button>
    </div>
  );
}
