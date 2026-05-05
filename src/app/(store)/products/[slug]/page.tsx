import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Star } from "lucide-react";

import {
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
} from "@/src/lib/seo/jsonld";
import { buildMetadata } from "@/src/lib/seo/metadata";
import {
  getProductBySlug,
  products,
} from "@/src/lib/storefront-data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(
  props: PageProps<"/products/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);

  if (!product) {
    return buildMetadata({
      title: "منتج غير موجود",
      description: "هذا المنتج غير متاح داخل العرض الحالي.",
      path: `/products/${slug}`,
    });
  }

  return buildMetadata({
    title: product.title,
    description: product.description,
    path: `/products/${product.slug}`,
    keywords: [product.categoryLabel, product.title],
  });
}

export default async function ProductDetailsPage(
  props: PageProps<"/products/[slug]">,
) {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "الرئيسية", path: "/" },
    { name: "المنتجات", path: "/products" },
    { name: product.title, path: `/products/${product.slug}` },
  ]);

  const productJsonLd = buildProductJsonLd({
    name: product.title,
    description: product.description,
    image: product.image,
    price: product.price,
    category: product.categoryLabel,
    path: `/products/${product.slug}`,
  });

  return (
    <main className="page-shell">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-5">
            <div className="surface-card overflow-hidden p-3">
              <div className="relative min-h-[500px] overflow-hidden rounded-[1.6rem]">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {product.gallery.map((image) => (
                <div key={image} className="surface-card overflow-hidden p-2">
                  <div className="relative min-h-[160px] overflow-hidden rounded-[1.35rem]">
                    <Image
                      src={image}
                      alt={product.title}
                      fill
                      sizes="(min-width: 768px) 22vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card p-6 md:p-8">
            <div className="eyebrow-chip">{product.categoryLabel}</div>
            <h1 className="mt-5 text-4xl font-semibold text-[var(--color-ink)]">
              {product.title}
            </h1>
            <p className="mt-4 text-base leading-8 text-[var(--color-ink-soft)]">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-2 text-[var(--color-gold)]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" />
              ))}
              <span className="text-sm text-[var(--color-ink-soft)]">
                تقييم بصري ثابت مؤقتًا
              </span>
            </div>

            <p className="mt-6 text-3xl font-semibold text-[var(--color-accent-strong)]">
              {product.price}
            </p>

            <div className="info-grid mt-8 md:grid-cols-2">
              <div className="info-tile">
                <p>الخامة</p>
                <p>{product.material}</p>
              </div>
              <div className="info-tile">
                <p>الأبعاد</p>
                <p>{product.dimensions}</p>
              </div>
            </div>

            <div className="mt-8 space-y-3 rounded-[1.8rem] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
              {[
                "صور حقيقية من مجلد المشروع",
                "تفاصيل قابلة للاستبدال ببيانات الـ API",
                "روابط جاهزة للتصفح بين الصفحات العامة",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)]/12 text-[var(--color-accent-strong)]">
                    <Check className="h-4 w-4" />
                  </span>
                  <p className="text-sm text-[var(--color-ink-soft)]">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cart" className="primary-cta">
                أضف للسلة
              </Link>
              <Link href="/products" className="tag-chip">
                رجوع للمنتجات
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd),
        }}
      />
    </main>
  );
}
