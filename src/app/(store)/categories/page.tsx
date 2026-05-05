import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { CSSProperties } from "react";

import { buildMetadata } from "@/src/lib/seo/metadata";
import { categories, getProductsByCategory } from "@/src/lib/storefront-data";

export const metadata: Metadata = buildMetadata({
  title: "التصنيفات",
  description:
    "تصنيفات المنتجات الأساسية داخل EL Hatab مع تقسيم بصري واضح وصور جاهزة للعرض العام.",
  path: "/categories",
});

export default function CategoriesPage() {
  return (
    <main className="page-shell">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell rounded-[2.5rem] p-6 md:p-8" data-reveal="right">
          <p className="section-kicker">Category Overview</p>
          <h1 className="mt-4 text-4xl font-semibold text-[var(--color-ink)] sm:text-5xl">
            مسارات واضحة للتصفح
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--color-ink-soft)]">
            تقسيم static يساعد أي زائر يفهم طبيعة التشكيلة بسرعة قبل ربط
            التصفية والبيانات الحقيقية.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2" data-reveal-group>
          {categories.map((category, index) => (
            <article
              key={category.slug}
              className="feature-card card-lift group overflow-hidden rounded-[2.15rem]"
              style={{ "--reveal-step": index } as CSSProperties}
            >
              <div className="grid min-h-[320px] gap-0 md:grid-cols-[0.9fr_1.1fr]">
                <div className="relative min-h-[320px] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(min-width: 768px) 32vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between bg-[var(--color-surface)] p-6">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.24em] text-[var(--color-ink-muted)] uppercase">
                      {category.accent}
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold text-[var(--color-ink)]">
                      {category.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[var(--color-ink-soft)]">
                      {category.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <span className="text-sm text-[var(--color-ink-soft)]">
                      {getProductsByCategory(category.slug).length} منتجات
                    </span>
                    <Link
                      href={`/categories/${category.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-strong)]"
                    >
                      استعراض التصنيف
                      <ArrowLeft className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
