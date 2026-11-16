export function RequestsChart30d({
  data,
}: {
  data: { date: string; count: number }[];
}) {
  const max = Math.max(1, ...data.map((d) => d.count));
  const total = data.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="rounded-[20px] border border-sage bg-surface-card p-6 shadow-[var(--shadow-sanctuary)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h2 className="font-serif text-[22px] text-forest-deep font-normal">
            Appointment Requests (Last 30 Days)
          </h2>
          <p className="text-[13px] text-ink-muted">
            Daily intake volume across in-person and online requests.
          </p>
        </div>
        <div className="text-[13px] font-medium text-forest-deep bg-sage px-3.5 py-1.5 rounded-full w-fit">
          {total} total in 30 days
        </div>
      </div>

      <div
        role="img"
        aria-label={`Bar chart showing ${total} appointment requests over the last 30 days`}
        className="h-44 flex items-end gap-1 sm:gap-1.5 pt-4 border-b border-sage-border pb-2"
      >
        {data.map((point) => {
          const heightPct = Math.round((point.count / max) * 100);
          return (
            <div
              key={point.date}
              title={`${point.date}: ${point.count} request(s)`}
              className="flex-1 flex flex-col items-center justify-end h-full group"
            >
              <div
                style={{ height: `${Math.max(point.count > 0 ? 10 : 3, heightPct)}%` }}
                className={
                  point.count > 0
                    ? "w-full rounded-t-sm bg-forest group-hover:bg-gold transition-colors"
                    : "w-full rounded-t-sm bg-sage"
                }
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-between text-[11px] text-ink-muted mt-2">
        <span>{data[0]?.date}</span>
        <span>{data[data.length - 1]?.date}</span>
      </div>
    </div>
  );
}
