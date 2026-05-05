import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Heart, ShoppingBag, Star } from "lucide-react";
import type { CSSProperties } from "react";

import { buildMetadata } from "@/src/lib/seo/metadata";
import { getProductBySlug, wishlistProductSlugs } from "@/src/lib/storefront-data";

export const metadata: Metadata = buildMetadata({
  title: "المفضلة",
  description:
    "صفحة مفضلة static تعرض منتجات EL Hatab المختارة بتوزيع مختلف وجاهز للربط الحقيقي لاحقًا.",
  path: "/wishlist",
});

const wishlistProducts = wishlistProductSlugs
  .map((slug) => getProductBySlug(slug))
  .filter((product) => product !== undefined);

const [featuredProduct, ...savedProducts] = wishlistProducts;

export default function WishlistPage() {
  return (
    <main className="page-shell">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell rounded-[2.5rem] p-6 md:p-8" data-reveal="right">
          <p className="section-kicker">Saved Pieces</p>
          <h1 className="mt-4 text-4xl font-semibold text-[var(--color-ink)] sm:text-5xl">
            المفضلة عندك جاهزة للمراجعة
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--color-ink-soft)]">
            استخدمنا نفس الداتا الثابتة الموجودة في المتجر، لكن بترتيب أقرب
            لصفحة حفظ المنتجات: قطعة رئيسية كبيرة، ثم قائمة بالعناصر اللي تنفع
            ترجع لها بسرعة.
          </p>
        </div>

        {featuredProduct ? (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <article
              className="feature-card card-lift overflow-hidden rounded-[2.6rem]"
              data-reveal="up"
            >
              <div className="relative min-h-[420px]">
                <Image
                  src={featuredProduct.image}
                  alt={featuredProduct.title}
                  fill
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,20,16,0.74)] via-[rgba(26,20,16,0.18)] to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-9">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-white/16 bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur-sm">
                      القطعة الأبرز في المفضلة
                    </span>
                    <span className="rounded-full border border-white/16 bg-white/10 px-3 py-2 text-xs font-semibold backdrop-blur-sm">
                      {featuredProduct.badge}
                    </span>
                  </div>
                  <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
                    {featuredProduct.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/82 md:text-base">
                    {featuredProduct.description}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <span className="text-lg font-semibold text-[#ffd37d]">
                      {featuredProduct.price}
                    </span>
                    <div className="flex items-center gap-1 text-[#ffd37d]">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link href={`/products/${featuredProduct.slug}`} className="primary-cta">
                      عرض التفاصيل
                      <ArrowLeft className="h-4 w-4" />
                    </Link>
                    <Link href="/cart" className="secondary-cta">
                      انقلها للسلة
                      <ShoppingBag className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            <aside
              className="surface-card flex flex-col justify-between rounded-[2.4rem] p-6 md:p-8"
              data-reveal="left"
            >
              <div>
                <p className="section-kicker">Wishlist Notes</p>
                <h2 className="mt-4 text-3xl font-semibold text-[var(--color-ink)]">
                  نظرة سريعة قبل القرار
                </h2>
                <div className="mt-6 space-y-4 text-sm leading-7 text-[var(--color-ink-soft)]">
                  <div className="flex items-center justify-between gap-4 border-b border-[var(--color-line)] pb-4">
                    <span>عدد العناصر المحفوظة</span>
                    <span className="font-semibold text-[var(--color-ink)]">
                      {wishlistProducts.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-[var(--color-line)] pb-4">
                    <span>حالة الصفحة</span>
                    <span className="font-semibold text-[var(--color-ink)]">
                      Static Preview
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span>الخطوة التالية</span>
                    <span className="font-semibold text-[var(--color-ink)]">
                      ربط حفظ حقيقي لاحقًا
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-3">
                <Link href="/products" className="primary-cta w-full">
                  ارجع للمنتجات
                </Link>
                <Link href="/categories" className="pill-action w-full">
                  تصفح الأقسام
                </Link>
              </div>
            </aside>
          </section>
        ) : null}

        <section className="mt-8">
          <div className="section-heading" data-reveal="right">
            <div>
              <p className="section-kicker">Saved Collection</p>
              <h2 className="section-title">باقي العناصر المحفوظة عندك</h2>
            </div>
            <p className="section-copy">
              بطاقات أهدى من صفحة المنتجات، مع وصول سريع للتفاصيل أو السلة.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3" data-reveal-group>
            {savedProducts.map((product, index) => (
              <article
                key={product.slug}
                className="surface-card overflow-hidden rounded-[2rem]"
                style={{ "--reveal-step": index } as CSSProperties}
              >
                <div className="relative min-h-[260px] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                    <span className="rounded-full bg-[var(--color-surface-strong)] px-3 py-2 text-xs font-semibold text-[var(--color-ink)] backdrop-blur-sm">
                      {product.categoryLabel}
                    </span>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[rgba(255,169,0,0.14)] text-[var(--color-accent-deep)]">
                      <Heart className="h-4 w-4 fill-current" />
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-[var(--color-ink)]">
                    {product.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-ink-soft)]">
                    {product.shortDescription}
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-lg font-semibold text-[var(--color-accent-strong)]">
                      {product.price}
                    </span>
                    <span className="text-xs font-semibold tracking-[0.2em] text-[var(--color-ink-muted)] uppercase">
                      {product.badge}
                    </span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={`/products/${product.slug}`} className="pill-action flex-1">
                      التفاصيل
                    </Link>
                    <Link href="/cart" className="pill-action flex-1">
                      للسلة
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
