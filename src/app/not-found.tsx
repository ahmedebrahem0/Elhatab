import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell">
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="section-shell rounded-[2.4rem] px-6 py-10 text-center md:px-10">
          <p className="section-kicker">404</p>
          <h1 className="mt-4 text-4xl font-semibold text-[var(--color-ink)]">
            الصفحة المطلوبة غير موجودة
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[var(--color-ink-soft)]">
            يمكن الرجوع للواجهة الرئيسية أو تصفح المنتجات المتاحة حاليًا داخل
            العرض الـ static.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="primary-cta">
              العودة للرئيسية
            </Link>
            <Link href="/products" className="tag-chip">
              استعراض المنتجات
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
