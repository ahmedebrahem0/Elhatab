export default async function OrderDetailsPage(props: PageProps<"/orders/[id]">) {
  const { id } = await props.params;

  return (
    <main className="page-shell">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell rounded-[2.5rem] p-6 md:p-8">
          <p className="section-kicker">Order Details</p>
          <h1 className="mt-4 text-4xl font-semibold text-[var(--color-ink)]">تفاصيل الطلب #{id}</h1>
        </div>
      </section>
    </main>
  );
}
