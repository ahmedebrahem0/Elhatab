export const siteConfig = {
  name: "EL Hatab",
  shortName: "Hatab",
  websiteKey: "hatab",
  url: "https://hatab.example.com",
  description:
    "واجهة عرض static أنيقة لمنتجات الأثاث الخارجي مع أقسام حيوية، صور هادئة، وتجربة جاهزة لاستقبال بيانات المنتجات لاحقًا.",
  ogImage: "/opengraph-image",
  keywords: [
    "EL Hatab",
    "Outdoor Furniture",
    "Garden Furniture",
    "أثاث خارجي",
    "جلسات خارجية",
  ],
  navigation: [
    { href: "/", label: "الرئيسية" },
    { href: "/products", label: "المنتجات" },
    { href: "/categories", label: "التصنيفات" },
    { href: "/wishlist", label: "المفضلة" },
    { href: "/contact", label: "تواصل معنا" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
