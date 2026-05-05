import Image from "next/image";
import Link from "next/link";
import NavPillMenu from "./components/nav-pill-menu";
import {
  ArrowLeft,
  ArrowUpLeft,
  BadgeCheck,
  Heart,
  Headphones,
  Leaf,
  MoveLeft,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";

const heroNavItems = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/categories", label: "التصنيفات" },
  { href: "/wishlist", label: "المفضلة" },
  { href: "/profile", label: "الحساب" },
] as const;

const heroSlides = [
  {
    id: "01",
    eyebrow: "EL Hatab Signature",
    title: "الحطاب يصنع حضورًا يملأ المكان من أول نظرة.",
    description:
      "فيديو مستمر يملأ الشاشة بالكامل مع حضور هادئ للهوية ونصوص متبدلة تخطف الانتباه بدون زحام.",
    cta: "ابدأ الجولة",
    accent: "هوية مصرية بتفاصيل معاصرة",
    note: "جلسات خارجية بملمس دافئ وألوان متزنة للمساحات الراقية.",
  },
  {
    id: "02",
    eyebrow: "Dining Collection",
    title: "كل تغيير في الكلام يقدّم مشهدًا جديدًا فوق نفس الحركة.",
    description:
      "النص يدخل من الجنب ويثبت لحظات قصيرة ثم يفسح المجال لرسالة جديدة فوق الفيديو نفسه.",
    cta: "اكتشف التفاصيل",
    accent: "انتقال بصري ناعم بين كل مشهد",
    note: "رسائل بيع مختلفة لكل لقطة تساعدك تعرض أكثر من إحساس داخل نفس الهوم.",
  },
  {
    id: "03",
    eyebrow: "Crafted Comfort",
    title: "الفيديو يفضل شغال دائمًا والرسائل تتجدد بإيقاع محسوب.",
    description:
      "الهيرو أصبح أخف بصريًا: مشهد واحد حي، طبقات لونية من البراند، وكلمات تتحرك بسلاسة من الطرف.",
    cta: "شاهد الأسلوب",
    accent: "ألوان البراند تقود المشهد",
    note: "الأسود للثقة، الذهبي للدفء، والأخضر للهوية الطبيعية الهادئة.",
  },
];

const heroCycleDuration = heroSlides.length * 3;

const categories = [
  {
    title: "جلسات خارجية",
    description: "ركنيات، كنب واسع، ومقاعد تبني مساحة استقبال مريحة.",
    image:
      "/furniture_image/westport-outdoor-3-piece-l-shaped-sectional-108-c.jpg",
  },
  {
    title: "ركن القهوة",
    description: "طاولات جانبية ولمسات صغيرة ترفع إحساس المكان بالكامل.",
    image:
      "/furniture_image/fluted-ceramic-indoor-outdoor-side-table-13-16-c.jpg",
  },
  {
    title: "سفرة هادئة",
    description: "ترتيبات dining بسيطة وراقية للحدائق والتراس.",
    image:
      "/furniture_image/portside-outdoor-concrete-dining-table-72-86-c.jpg",
  },
  {
    title: "تفاصيل طبيعية",
    description: "خامات منسوجة، قماش فاتح، وتدرجات تنفع مع أي هوية.",
    image: "/furniture_image/telluride-outdoor-sofa-72-92-1-c.jpg",
  },
];

const featuredProducts = [
  {
    title: "كنبة Porto Lounge",
    category: "جلسات خارجية",
    price: "14,800 ج.م",
    badge: "الأكثر طلبًا",
    image:
      "/furniture_image/porto-outdoor-sofa-swivel-chair-coffee-table-set-q.jpg",
  },
  {
    title: "طاولة Fluted Side",
    category: "قطع جانبية",
    price: "3,950 ج.م",
    badge: "قطعة مميزة",
    image:
      "/furniture_image/fluted-ceramic-indoor-outdoor-side-table-13-16-c.jpg",
  },
  {
    title: "كرسي Portside",
    category: "مقاعد منفردة",
    price: "6,500 ج.م",
    badge: "New Drop",
    image: "/furniture_image/portside-outdoor-lounge-chair-c.jpg",
  },
  {
    title: "كنبة Telluride",
    category: "Modern Comfort",
    price: "12,900 ج.م",
    badge: "Limited",
    image: "/furniture_image/telluride-outdoor-sofa-72-92-c.jpg",
  },
  {
    title: "Dining Concrete",
    category: "Outdoor Dining",
    price: "17,400 ج.م",
    badge: "ستايل هادئ",
    image:
      "/furniture_image/portside-outdoor-concrete-dining-table-72-86-1-c.jpg",
  },
  {
    title: "Westport Sectional",
    category: "Large Spaces",
    price: "19,600 ج.م",
    badge: "Ready Look",
    image:
      "/furniture_image/westport-outdoor-6-piece-u-shaped-sectional-139-c.jpg",
  },
];

const inspirations = [
  {
    title: "زاوية صباحية",
    description: "ألوان فاتحة وخامات طبيعية مع حركة بسيطة في العناصر.",
    image:
      "/furniture_image/porto-outdoor-sofa-76-swivel-chair-coffee-table-set-q.jpg",
  },
  {
    title: "جلسة استقبال",
    description: "تكوين بصري واسع يليق بالـ hero أو قسم featured.",
    image:
      "/furniture_image/westport-outdoor-6-piece-u-shaped-sectional-139-1-c.jpg",
  },
  {
    title: "تفاصيل dining",
    description: "توازن بين الخطوط المستقيمة والفراغ الأبيض المريح.",
    image:
      "/furniture_image/portside-outdoor-dining-table-765-96-porto-side-dining-cha-c.jpg",
  },
];

const benefits = [
  {
    title: "شحن منظم",
    description: "جدولة واضحة وتجربة توصيل مرتبة للمساحات الكبيرة.",
    icon: Truck,
  },
  {
    title: "خامات موثوقة",
    description: "تركيز على الراحة والملمس قبل كثرة الزخرفة.",
    icon: ShieldCheck,
  },
  {
    title: "دعم سريع",
    description: "ردود واضحة وتجربة شراء مطمئنة من أول اختيار.",
    icon: Headphones,
  },
  {
    title: "تصميم مرن",
    description: "ألوان وصور وخطوط قابلة للتبديل السريع مع البراند.",
    icon: Leaf,
  },
];

const testimonials = [
  {
    name: "سارة حمدي",
    role: "Interior Stylist",
    quote:
      "الستايل هادئ لكن فيه حركة كفاية تخلي الصفحة معاصرة ومريحة جدًا للعين.",
  },
  {
    name: "عمر خليل",
    role: "Project Owner",
    quote:
      "الـ sections متقسمة بذكاء، وكل جزء واضح له هدف بصري وتجاري حتى قبل وصول الداتا.",
  },
  {
    name: "مها علي",
    role: "Brand Lead",
    quote:
      "أكتر حاجة عجبتني إن الهوفر والأنيميشن واضحين لكن خفاف، فالإحساس premium فعلًا.",
  },
];

const stats = [
  { value: "12+", label: "Static Sections جاهزة" },
  { value: "100%", label: "هوفر وتفاعل بصري" },
  { value: "RTL", label: "مهيأة للعربي الآن" },
  { value: "Fast", label: "قابلة لتبديل الألوان بسرعة" },
];

export default function Home() {
  return (
    <main className="page-shell overflow-hidden">
      <div className="ambient-blob ambient-blob-one" aria-hidden="true" />
      <div className="ambient-blob ambient-blob-two" aria-hidden="true" />

      <section className="border-b border-[rgba(215,194,165,0.34)] bg-[rgba(245,241,232,0.82)] backdrop-blur-sm">
        <div className="marquee mx-auto flex max-w-7xl items-center gap-8 px-4 py-3 text-xs font-semibold tracking-[0.32em] text-[var(--color-ink-muted)] uppercase sm:px-6 lg:px-8">
          <div className="marquee-track">
            <span>جودة في التصنيع لا يوجد بديل</span>
            <span>خامات مختارة بعناية للمساحات الخارجية</span>
            <span>تصميمات مريحة تجمع الأناقة والعملية</span>
            <span>تشطيبات راقية بتفاصيل تعيش طويلًا</span>
            <span>تجهيزات تناسب الحدائق والتراس والمساحات المفتوحة</span>
            <span>جودة في التصنيع لا يوجد بديل</span>
            <span>خامات مختارة بعناية للمساحات الخارجية</span>
            <span>تصميمات مريحة تجمع الأناقة والعملية</span>
            <span>تشطيبات راقية بتفاصيل تعيش طويلًا</span>
            <span>تجهيزات تناسب الحدائق والتراس والمساحات المفتوحة</span>
          </div>
        </div>
      </section>

      <section className="relative">
        <section className="hero-stage hero-stage-full">
          <h1 className="sr-only">
            EL Hatab - واجهة رئيسية متحركة تعرض هوية الحطاب ومنتجات الأثاث الخارجي
          </h1>
          <div className="hero-media" aria-hidden="true">
            <video
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src="/furniture_image/vedio.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          <div className="hero-overlay" />
          <div className="hero-pattern" aria-hidden="true" />

          <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-10 pt-5 sm:px-6 lg:px-8">
            <div className="glass-nav rounded-full px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="hero-brand-badge">
                    <Image
                      src="/furniture_image/logo.jpeg"
                      alt="EL Hatab logo"
                      fill
                      sizes="44px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="relative h-12 w-[150px] sm:w-[180px]">
                    <Image
                      src="/furniture_image/shear.jpeg"
                      alt="شعار الحطاب"
                      fill
                      sizes="(min-width: 640px) 180px, 150px"
                      className="object-contain object-right"
                    />
                  </div>
                </div>

                <NavPillMenu
                  items={heroNavItems}
                  ariaLabel="روابط أساسية"
                  variant="hero"
                />
                <div className="flex items-center gap-3">
                  <Link
                    href="/wishlist"
                    className="icon-button icon-button-home icon-button-primary-hover"
                    aria-label="المفضلة"
                  >
                    <Heart className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/cart"
                    className="icon-button icon-button-home icon-button-primary-hover"
                    aria-label="السلة"
                  >
                    <ShoppingBag className="h-4 w-4" />
                  </Link>
                  <Link href="/products" className="primary-cta hidden sm:inline-flex">
                    تسوق الآن
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="hero-grid flex-1">
              <div className="hero-copy-column">
                {/* <div className="hero-wordmark">
                  <Image
                    src="/furniture_image/shear.jpeg"
                    alt="شعار الحطاب"
                    fill
                    sizes="(min-width: 768px) 240px, 180px"
                    className="object-contain"
                    priority
                  />
                </div> */}

                

                <div className="hero-copy-stack">
                  {heroSlides.map((slide, index) => (
                    <article
                      key={slide.id}
                      className="hero-copy-slide"
                      style={{
                        animationDelay: `${index * 3}s`,
                        animationDuration: `${heroCycleDuration}s`,
                      }}
                    >
                      <p className="hero-kicker">{slide.eyebrow}</p>
                      <h2 className="hero-main-title">{slide.title}</h2>
                      <p className="hero-description">
                        {slide.description}
                      </p>
                      <div className="hero-copy-meta">
                        <span className="hero-accent-chip">{slide.accent}</span>
                        <p className="hero-note">
                          {slide.note}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link href="/products" className="primary-cta">
                    استكشف التشكيلة
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                  <Link href="/categories" className="secondary-cta">
                    شاهد الأقسام
                    <MoveLeft className="h-4 w-4" />
                  </Link>
                </div>
  <div className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.22em] text-white uppercase backdrop-blur-sm">
                  <BadgeCheck className="h-4 w-4" />
                  Full screen brand experience
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <article key={stat.label} className="metric-card card-lift">
              <p className="text-3xl font-semibold text-[var(--color-ink)]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--color-ink-soft)]">
                {stat.label}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Featured Categories</p>
            <h2 className="section-title">أقسام متحركة بصريًا وتخدم البيع من أول نظرة</h2>
          </div>
          <p className="section-copy">
            توزيع مرن يصلح الآن كعرض static، وبعدها يتحول بسهولة لـ categories
            ديناميكية من غير تعديل جذري في الواجهة.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="feature-card card-lift group overflow-hidden rounded-[2.5rem]">
            <div className="relative min-h-[440px]">
              <Image
                src={categories[0].image}
                alt={categories[0].title}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(46,34,28,0.72)] via-[rgba(46,34,28,0.18)] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-9">
                <p className="text-xs font-semibold tracking-[0.24em] uppercase text-white/68">
                  Signature Scene
                </p>
                <h3 className="mt-3 text-3xl font-semibold">{categories[0].title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-white/78 md:text-base">
                  {categories[0].description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm">
                  استكشف المشهد
                  <ArrowUpLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
                </span>
              </div>
            </div>
          </article>

          <div className="grid gap-5">
            {categories.slice(1).map((category) => (
              <article
                key={category.title}
                className="feature-card card-lift group overflow-hidden rounded-[2.15rem]"
              >
                <div className="grid min-h-[205px] gap-0 md:grid-cols-[0.9fr_1.1fr]">
                  <div className="relative min-h-[205px] overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      sizes="(min-width: 768px) 22vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-between bg-[var(--color-surface)] p-6">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.24em] text-[var(--color-ink-muted)] uppercase">
                        Curated Pick
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold text-[var(--color-ink)]">
                        {category.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[var(--color-ink-soft)]">
                        {category.description}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent-strong)]">
                      اعرف أكثر
                      <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Featured Products</p>
            <h2 className="section-title">بطاقات منتجات جاهزة لاستقبال الداتا الحقيقية</h2>
          </div>
          <p className="section-copy">
            كل card معمول لها hover واضح: تكبير للصورة، شارة، سعر، وأزرار توحي
            بتجربة تسوق كاملة حتى وهي static.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <article
              key={product.title}
              className="product-card card-lift group overflow-hidden rounded-[2rem]"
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
                  <button type="button" className="pill-action flex-1">
                    أضف للسلة
                  </button>
                  <button type="button" className="pill-action flex-1">
                    نظرة سريعة
                  </button>
                </div>
              </div>

              <div className="bg-[var(--color-surface-strong)] p-6">
                <p className="text-xs font-semibold tracking-[0.22em] text-[var(--color-ink-muted)] uppercase">
                  {product.category}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-[var(--color-ink)]">
                  {product.title}
                </h3>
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
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <article className="editorial-banner card-lift overflow-hidden rounded-[2.6rem]">
          <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative min-h-[320px] lg:min-h-[440px]">
              <Image
                src="/furniture_image/portside-outdoor-concrete-dining-table-72-86-c.jpg"
                alt="طاولة خارجية راقية وسط مساحة هادئة"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center bg-[linear-gradient(135deg,rgba(252,248,242,0.96),rgba(239,229,214,0.92))] p-8 md:p-12">
              <p className="section-kicker">Editorial Block</p>
              <h2 className="mt-4 text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl">
                الواجهة دي معمولة لتتبدل بسرعة من غير ما تفقد روحها.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-[var(--color-ink-soft)]">
                اعتمدنا نظام ألوان هادئ، cards مستديرة، وطبقات شفافة خفيفة عشان
                تغييرات البراند بعدين تبقى سهلة جدًا: صور جديدة، نوع خط جديد،
                وحتى تحوّل من عربي لإنجليزي.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="tag-chip">Easy recolor</span>
                <span className="tag-chip">RTL first</span>
                <span className="tag-chip">English ready</span>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Inspiration Board</p>
            <h2 className="section-title">مشاهد تساعد العميل يتخيل المساحة كاملة</h2>
          </div>
          <p className="section-copy">
            بدل انتظار صور المنتجات فقط، هنا بنعرض مشاهد كاملة تعطي إحساس أقوى
            بالـ lifestyle وتملأ الصفحة بإيقاع بصري غني.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[0.78fr_1.22fr]">
          <article className="inspiration-quote card-lift rounded-[2.4rem] p-7 md:p-9">
            <p className="text-xs font-semibold tracking-[0.24em] text-[var(--color-ink-muted)] uppercase">
              Design Note
            </p>
            <blockquote className="mt-6 text-3xl leading-[1.35] font-semibold text-[var(--color-ink)]">
              “المكان المريح لا يحتاج ضجيجًا بصريًا، يحتاج حركة ناعمة وتفاصيل
              تشعر بها.”
            </blockquote>
            <p className="mt-6 max-w-sm text-sm leading-7 text-[var(--color-ink-soft)]">
              لذلك خليّنا التأثيرات سريعة لكن هادئة: صورة تكبر قليلًا، زر يتحرك
              نقطة بسيطة، وتدرج لوني يعطي عمق من غير ازدحام.
            </p>
          </article>

          <div className="grid gap-5 md:grid-cols-3">
            {inspirations.map((item) => (
              <article
                key={item.title}
                className="inspiration-card card-lift group overflow-hidden rounded-[2rem]"
              >
                <div className="relative min-h-[340px] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(46,34,28,0.72)] via-[rgba(46,34,28,0.18)] to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/76">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Why This Layout Works</p>
            <h2 className="section-title">مزايا تبني الثقة وتكمّل الإحساس الفاخر</h2>
          </div>
          <p className="section-copy">
            section ثابتة الآن لكنها تعطي معنى للمشروع: جودة، خدمة، سرعة تبديل،
            وإحساس إن كل شيء محسوب.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="benefit-card card-lift rounded-[2rem] p-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-accent)]/12 text-[var(--color-accent-strong)]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-[var(--color-ink)]">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--color-ink-soft)]">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <article className="newsletter-panel card-lift overflow-hidden rounded-[2.7rem] px-6 py-8 md:px-10 md:py-10">
          <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="section-kicker text-white/68">Testimonials</p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                حتى لو الصفحة static، الإحساس لازم يكون حي ومقنع.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-white/78">
                لذلك أضفنا اقتباسات، blocks مختلفة، وحركة مستمرة خفيفة تخلي
                المستخدم يكمل تصفح ويشعر إن فيه تجربة كاملة وليس placeholder فقط.
              </p>
            </div>

            <div className="grid gap-4">
              {testimonials.map((item) => (
                <article
                  key={item.name}
                  className="rounded-[1.8rem] border border-white/12 bg-white/10 p-5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-1 text-[var(--color-gold)]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white/82">
                    {item.quote}
                  </p>
                  <div className="mt-4">
                    <p className="font-semibold text-white">{item.name}</p>
                    <p className="text-sm text-white/62">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </article>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">
        <article className="footer-cta card-lift rounded-[2.8rem] px-6 py-8 md:px-10 md:py-10">
          <div className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="section-kicker">Next Step Ready</p>
              <h2 className="mt-4 text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl">
                الصفحة جاهزة تكمل عليها باقي الـ sections أو تتحول مباشرة لربط API.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--color-ink-soft)]">
                البنية اللي اتعملت هنا قابلة للتوسع جدًا: best sellers، new
                arrivals، sliders إضافية، أو ربط مباشر مع المنتجات الحقيقية أول
                ما البيانات تبقى جاهزة.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/products" className="primary-cta">
                اذهب للمنتجات
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link href="/categories" className="secondary-cta">
                الأقسام
                <MoveLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
