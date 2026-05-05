import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { buildMetadata } from "@/src/lib/seo/metadata";
import { cartItems, getProductBySlug } from "@/src/lib/storefront-data";

export const metadata: Metadata = buildMetadata({
  title: "السلة",
  description:
    "عرض static لسلة التسوق داخل EL Hatab، جاهز للتحول لاحقًا إلى بيانات حقيقية.",
  path: "/cart",
});


export default function CartPage() {
  const items = cartItems
    .map((item) => {
      const product = getProductBySlug(item.productSlug);

      if (!product) {
        return null;
      }

      return { ...item, product };
    })
    .filter(Boolean);

  return (
    <main className="page-shell">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell rounded-[2.5rem] p-6 md:p-8" data-reveal="right">
          <p className="section-kicker">Cart Preview</p>
          <h1 className="mt-4 text-4xl font-semibold text-[var(--color-ink)] sm:text-5xl">
            سلة بسيطة وواضحة
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--color-ink-soft)]">
            صفحة عامة جاهزة بصريًا لحد ما منطق السلة الحقيقي وربط الكميات يبقى
            متاح.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5" data-reveal-group>
            {items.map((item, index) => (
              <article
                key={item.product.slug}
                className="surface-card grid gap-4 overflow-hidden p-4 md:grid-cols-[180px_1fr]"
                style={{ "--reveal-step": index } as CSSProperties}
              >
                <div className="relative min-h-[180px] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={item.product.image}
                    alt={item.product.title}
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between gap-4 p-2">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.22em] text-[var(--color-ink-muted)] uppercase">
                      {item.product.categoryLabel}
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold text-[var(--color-ink)]">
                      {item.product.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[var(--color-ink-soft)]">
                      {item.product.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm text-[var(--color-ink-soft)]">
                      الكمية: {item.quantity}
                    </span>
                    <span className="text-lg font-semibold text-[var(--color-accent-strong)]">
                      {item.product.price}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="surface-card p-6 md:p-8" data-reveal="left">
            <p className="section-kicker">Summary</p>
            <h2 className="mt-4 text-3xl font-semibold text-[var(--color-ink)]">
              ملخص سريع
            </h2>
            <div className="mt-6 space-y-4 text-sm text-[var(--color-ink-soft)]">
              <div className="flex items-center justify-between gap-4">
                <span>عدد العناصر</span>
                <span>{items.length}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>حالة السلة</span>
                <span>Static Preview</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>الخطوة التالية</span>
                <span>ربط checkout لاحقًا</span>
              </div>
            </div>
            <Link href="/products" className="primary-cta mt-8 w-full">
              أكمل التسوق
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
