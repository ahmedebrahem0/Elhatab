import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { buildBreadcrumbJsonLd } from "@/src/lib/seo/jsonld";
import { buildMetadata } from "@/src/lib/seo/metadata";
import {
  categories,
  getCategoryBySlug,
  getProductsByCategory,
} from "@/src/lib/storefront-data";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata(
  props: PageProps<"/categories/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return buildMetadata({
      title: "تصنيف غير موجود",
      description: "هذا التصنيف غير متاح داخل العرض الحالي.",
      path: `/categories/${slug}`,
    });
  }

  return buildMetadata({
    title: category.title,
    description: category.description,
    path: `/categories/${category.slug}`,
  });
}

export default async function CategoryDetailsPage(
  props: PageProps<"/categories/[slug]">,
) {
  const { slug } = await props.params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(category.slug);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "الرئيسية", path: "/" },
    { name: "التصنيفات", path: "/categories" },
    { name: category.title, path: `/categories/${category.slug}` },
  ]);

  return (
    <main className="page-shell">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="surface-card overflow-hidden p-3">
            <div className="relative min-h-[520px] overflow-hidden rounded-[1.8rem]">
              <Image
                src={category.image}
                alt={category.title}
                fill
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="section-shell rounded-[2.2rem] p-6 md:p-8">
            <div className="eyebrow-chip">{category.accent}</div>
            <h1 className="mt-5 text-4xl font-semibold text-[var(--color-ink)]">
              {category.title}
            </h1>
            <p className="mt-4 text-base leading-8 text-[var(--color-ink-soft)]">
              {category.description}
            </p>

            <div className="info-grid mt-8 md:grid-cols-2">
              <div className="info-tile">
                <p>عدد المنتجات</p>
                <p>{categoryProducts.length} عناصر</p>
              </div>
              <div className="info-tile">
                <p>نوع العرض</p>
                <p>Static storefront preview</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="primary-cta">
                استعراض المنتجات
              </Link>
              <Link href="/categories" className="tag-chip">
                كل التصنيفات
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categoryProducts.map((product) => (
            <article
              key={product.slug}
              className="surface-card card-lift overflow-hidden p-3"
            >
              <div className="relative min-h-[250px] overflow-hidden rounded-[1.55rem]">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(min-width: 1280px) 26vw, (min-width: 768px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h2 className="text-2xl font-semibold text-[var(--color-ink)]">
                  {product.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--color-ink-soft)]">
                  {product.shortDescription}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="font-semibold text-[var(--color-accent-strong)]">
                    {product.price}
                  </span>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-strong)]"
                  >
                    التفاصيل
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />
    </main>
  );
}
