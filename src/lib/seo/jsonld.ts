import { siteConfig } from "@/src/config/site";

type BreadcrumbItem = {
  name: string;
  path: string;
};

type ProductJsonLdInput = {
  name: string;
  description: string;
  image: string;
  price: string;
  category: string;
  path: string;
};

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteConfig.url).toString(),
    })),
  };
}

export function buildProductJsonLd(input: ProductJsonLdInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    image: [new URL(input.image, siteConfig.url).toString()],
    category: input.category,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "EGP",
      price: input.price.replace(/[^\d.]/g, ""),
      availability: "https://schema.org/InStock",
      url: new URL(input.path, siteConfig.url).toString(),
    },
  };
}
