export default function WishlistLoading() {
  return (
    <main className="page-shell">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell rounded-[2.5rem] p-6 md:p-8">
          <p className="section-kicker">Loading Wishlist</p>
          <div className="mt-4 h-10 w-56 animate-pulse rounded-full bg-[var(--color-surface-tint)]" />
          <div className="mt-4 h-4 w-full max-w-2xl animate-pulse rounded-full bg-[var(--color-surface-tint)]" />
        </div>
      </section>
    </main>
  );
}
