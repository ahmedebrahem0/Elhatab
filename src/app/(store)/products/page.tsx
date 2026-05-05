import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Heart, Star } from "lucide-react";

import { buildMetadata } from "@/src/lib/seo/metadata";
import { products } from "@/src/lib/storefront-data";

export const metadata: Metadata = buildMetadata({
  title: "المنتجات",
  description:
    "استعراض static لمنتجات EL Hatab بتصميم هادئ وبطاقات جاهزة لربط البيانات الحقيقية.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <main className="page-shell">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell rounded-[2.5rem] p-6 md:p-8" data-reveal="right">
          <p className="section-kicker">Product Library</p>
          <h1 className="mt-4 text-4xl font-semibold text-[var(--color-ink)] sm:text-5xl">
            تشكيلة جاهزة للعرض الآن
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--color-ink-soft)]">
            نفس بطاقات العرض الموجودة في الـ home لكن في صفحة مخصصة للتصفح، مع
            تفاصيل أكثر وروابط مباشرة لكل منتج.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3" data-reveal-group>
          {products.map((product, index) => (
            <article
              key={product.slug}
              className="product-card card-lift group overflow-hidden rounded-[2rem]"
              style={{ "--reveal-step": index } as CSSProperties}
            >
              <div className="relative min-h-[320px] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
                  <span className="rounded-full bg-[var(--color-surface-strong)] px-3 py-2 text-xs font-semibold text-[var(--color-ink)] backdrop-blur-sm">
                    {product.badge}
                  </span>
                  <button
                    type="button"
                    className="icon-button bg-[var(--color-surface)] text-[var(--color-ink)]"
                    aria-label={`أضف ${product.title} إلى المفضلة`}
                  >
                    <Heart className="h-4 w-4" />
                  </button>
                </div>
                <div className="product-card-actions absolute inset-x-0 bottom-0 flex gap-3 p-5">
                  <Link href={`/products/${product.slug}`} className="pill-action flex-1">
                    التفاصيل
                  </Link>
                  <Link href="/cart" className="pill-action flex-1">
                    أضف للسلة
                  </Link>
                </div>
              </div>

              <div className="bg-[var(--color-surface-strong)] p-6">
                <p className="text-xs font-semibold tracking-[0.22em] text-[var(--color-ink-muted)] uppercase">
                  {product.categoryLabel}
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-[var(--color-ink)]">
                  {product.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--color-ink-soft)]">
                  {product.shortDescription}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <p className="text-lg font-semibold text-[var(--color-accent-strong)]">
                    {product.price}
                  </p>
                  <div className="flex items-center gap-1 text-[var(--color-gold)]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <Link
                  href={`/products/${product.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-strong)]"
                >
                  عرض التفاصيل
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
