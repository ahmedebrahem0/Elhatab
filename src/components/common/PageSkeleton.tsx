type PageSkeletonProps = {
  title?: string;
  blocks?: number;
};

export default function PageSkeleton({
  title = "جاري تجهيز الواجهة",
  blocks = 6,
}: PageSkeletonProps) {
  return (
    <main className="page-shell">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell rounded-[2.2rem] p-6 md:p-8">
          <div className="h-4 w-32 rounded-full bg-[rgba(159,118,87,0.12)]" />
          <div className="mt-5 h-12 w-full max-w-xl rounded-full bg-[rgba(47,34,27,0.08)]" />
          <div className="mt-3 h-4 w-full max-w-2xl rounded-full bg-[rgba(47,34,27,0.08)]" />
          <div className="mt-2 h-4 w-full max-w-lg rounded-full bg-[rgba(47,34,27,0.06)]" />
          <p className="mt-6 text-sm text-[var(--color-ink-soft)]">{title}</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: blocks }).map((_, index) => (
            <div
              key={index}
              className="skeleton-card overflow-hidden rounded-[2rem]"
            >
              <div className="skeleton-shine h-72 w-full" />
              <div className="space-y-4 p-6">
                <div className="skeleton-shine h-4 w-24 rounded-full" />
                <div className="skeleton-shine h-8 w-3/4 rounded-full" />
                <div className="skeleton-shine h-4 w-full rounded-full" />
                <div className="skeleton-shine h-4 w-2/3 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
