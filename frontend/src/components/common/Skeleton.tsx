export function SkeletonLine({
  width = '100%',
  height = 14,
}: {
  width?: string | number;
  height?: number;
}) {
  return <div className="lg-skeleton" style={{ width, height }} aria-hidden="true" />;
}

export function SkeletonCard({ rows = 3 }: { rows?: number }) {
  return (
    <div className="card col" style={{ gap: 10, padding: 18 }} aria-hidden="true">
      <SkeletonLine width="42%" height={12} />
      <SkeletonLine width="78%" height={18} />
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonLine key={i} width={i === rows - 1 ? '62%' : '96%'} height={13} />
      ))}
    </div>
  );
}

export function SkeletonGrid({
  count = 4,
  columns = 2,
}: {
  count?: number;
  columns?: 2 | 3 | 4;
}) {
  const cls = columns === 4 ? 'grid-4' : columns === 3 ? 'grid-3' : 'grid-2';
  return (
    <div className={cls} aria-label="Đang tải nội dung">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} rows={2} />
      ))}
    </div>
  );
}

export function AppBootSkeleton() {
  return (
    <div style={{ maxWidth: 1040, margin: '36px auto', padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="card col" style={{ padding: 24, gap: 14 }}>
        <div className="row" style={{ gap: 12 }}>
          <div className="logo-mark">L</div>
          <div className="col" style={{ gap: 6, flex: 1 }}>
            <SkeletonLine width="240px" height={18} />
            <SkeletonLine width="340px" height={13} />
          </div>
        </div>
      </div>
      <SkeletonGrid count={4} columns={2} />
    </div>
  );
}
