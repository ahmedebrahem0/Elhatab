export type StoreCategory = {
  slug: string;
  title: string;
  description: string;
  image: string;
  accent: string;
};

export type StoreProduct = {
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  categorySlug: string;
  categoryLabel: string;
  image: string;
  gallery: string[];
  price: string;
  badge: string;
  dimensions: string;
  material: string;
};

export const categories: StoreCategory[] = [
  {
    slug: "outdoor-lounges",
    title: "جلسات خارجية",
    description: "ركنيات وكنب واسع يبني مساحة استقبال مريحة وراقية.",
    image:
      "/furniture_image/westport-outdoor-3-piece-l-shaped-sectional-108-c.jpg",
    accent: "Comfort First",
  },
  {
    slug: "coffee-corners",
    title: "ركن القهوة",
    description: "طاولات جانبية ولمسات صغيرة ترفع إحساس المكان بالكامل.",
    image:
      "/furniture_image/fluted-ceramic-indoor-outdoor-side-table-13-16-c.jpg",
    accent: "Quiet Details",
  },
  {
    slug: "outdoor-dining",
    title: "سفرة خارجية",
    description: "حلول dining بسيطة وراقية للحدائق والتراس.",
    image:
      "/furniture_image/portside-outdoor-concrete-dining-table-72-86-c.jpg",
    accent: "Open Air Dining",
  },
  {
    slug: "signature-pieces",
    title: "قطع مميزة",
    description: "منتجات statement تضيف هوية واضحة للمشهد الكامل.",
    image: "/furniture_image/telluride-outdoor-sofa-72-92-1-c.jpg",
    accent: "Curated Picks",
  },
];

export const products: StoreProduct[] = [
  {
    slug: "porto-lounge-set",
    title: "طقم Porto Lounge",
    description:
      "تكوين هادئ لمساحة خارجية راقية مع sofa واسع وكرسي swivel وطاولة قهوة بتفاصيل ناعمة.",
    shortDescription: "جلسة كاملة تبني مشهد خارجي مريح وpremium.",
    categorySlug: "outdoor-lounges",
    categoryLabel: "جلسات خارجية",
    image:
      "/furniture_image/porto-outdoor-sofa-swivel-chair-coffee-table-set-q.jpg",
    gallery: [
      "/furniture_image/porto-outdoor-sofa-swivel-chair-coffee-table-set-q.jpg",
      "/furniture_image/porto-outdoor-sofa-76-swivel-chair-coffee-table-set-1-q.jpg",
      "/furniture_image/porto-outdoor-sofa-76-swivel-chair-coffee-table-set-3-q.jpg",
    ],
    price: "14,800 ج.م",
    badge: "الأكثر طلبًا",
    dimensions: "320 × 185 سم",
    material: "ألمنيوم مطلي وقماش خارجي مقاوم",
  },
  {
    slug: "fluted-side-table",
    title: "طاولة Fluted Side",
    description:
      "قطعة جانبية بخطوط fluted ناعمة تناسب جلسات التراس والحدائق الصغيرة.",
    shortDescription: "قطعة صغيرة بتأثير بصري واضح وسهل الدمج.",
    categorySlug: "coffee-corners",
    categoryLabel: "ركن القهوة",
    image:
      "/furniture_image/fluted-ceramic-indoor-outdoor-side-table-13-16-c.jpg",
    gallery: [
      "/furniture_image/fluted-ceramic-indoor-outdoor-side-table-13-16-c.jpg",
      "/furniture_image/fluted-ceramic-indoor-outdoor-side-table-13-16-c (1).jpg",
    ],
    price: "3,950 ج.م",
    badge: "قطعة مميزة",
    dimensions: "قطر 46 سم",
    material: "Ceramic Finish",
  },
  {
    slug: "portside-chair",
    title: "كرسي Portside",
    description:
      "مقعد منفرد مريح بخطوط نظيفة وخامة هادئة يليق بالمشاهد المفتوحة.",
    shortDescription: "مقعد accent يضيف توازن للمساحات الواسعة.",
    categorySlug: "signature-pieces",
    categoryLabel: "قطع مميزة",
    image: "/furniture_image/portside-outdoor-lounge-chair-c.jpg",
    gallery: [
      "/furniture_image/portside-outdoor-lounge-chair-c.jpg",
      "/furniture_image/portside-outdoor-lounge-chair-1-c.jpg",
    ],
    price: "6,500 ج.م",
    badge: "New Drop",
    dimensions: "82 × 78 سم",
    material: "خشب مع نسيج خارجي",
  },
  {
    slug: "telluride-sofa",
    title: "كنبة Telluride",
    description:
      "كنبة خارجية بطابع هادئ وتفاصيل قماش فاتح تناسب الحدائق الواسعة.",
    shortDescription: "راحة واضحة ومظهر هادئ للمساحات المفتوحة.",
    categorySlug: "outdoor-lounges",
    categoryLabel: "جلسات خارجية",
    image: "/furniture_image/telluride-outdoor-sofa-72-92-c.jpg",
    gallery: [
      "/furniture_image/telluride-outdoor-sofa-72-92-c.jpg",
      "/furniture_image/telluride-outdoor-sofa-72-92-1-c.jpg",
    ],
    price: "12,900 ج.م",
    badge: "Limited",
    dimensions: "280 × 92 سم",
    material: "هيكل معدني وقماش outdoor",
  },
  {
    slug: "concrete-dining-table",
    title: "طاولة Concrete Dining",
    description:
      "طاولة dining خارجية بتوازن بين الخامة القوية والمشهد الهادئ.",
    shortDescription: "طاولة رئيسية للمساحات التي تحتاج حضورًا بسيطًا.",
    categorySlug: "outdoor-dining",
    categoryLabel: "سفرة خارجية",
    image:
      "/furniture_image/portside-outdoor-concrete-dining-table-72-86-1-c.jpg",
    gallery: [
      "/furniture_image/portside-outdoor-concrete-dining-table-72-86-1-c.jpg",
      "/furniture_image/portside-outdoor-concrete-dining-table-72-86-c.jpg",
    ],
    price: "17,400 ج.م",
    badge: "ستايل هادئ",
    dimensions: "220 × 98 سم",
    material: "Concrete top",
  },
  {
    slug: "westport-sectional",
    title: "Westport Sectional",
    description:
      "ركنية كبيرة للمساحات الواسعة بتكوين بصري متوازن وخامات مريحة.",
    shortDescription: "حل مثالي للحدائق الكبيرة وجلسات الاستقبال.",
    categorySlug: "outdoor-lounges",
    categoryLabel: "جلسات خارجية",
    image:
      "/furniture_image/westport-outdoor-6-piece-u-shaped-sectional-139-c.jpg",
    gallery: [
      "/furniture_image/westport-outdoor-6-piece-u-shaped-sectional-139-c.jpg",
      "/furniture_image/westport-outdoor-6-piece-u-shaped-sectional-139-1-c.jpg",
      "/furniture_image/westport-outdoor-2-piece-chaise-sectional-105-c.jpg",
    ],
    price: "19,600 ج.م",
    badge: "Ready Look",
    dimensions: "420 × 310 سم",
    material: "نسيج خارجي وهيكل مقاوم",
  },
];

export const cartItems = [
  {
    productSlug: "porto-lounge-set",
    quantity: 1,
  },
  {
    productSlug: "fluted-side-table",
    quantity: 2,
  },
];

export const wishlistProductSlugs = [
  "westport-sectional",
  "porto-lounge-set",
  "concrete-dining-table",
  "telluride-sofa",
] as const;

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(slug: string) {
  return products.filter((product) => product.categorySlug === slug);
}
