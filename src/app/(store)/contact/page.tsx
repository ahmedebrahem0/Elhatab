import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowLeft,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { buildMetadata } from "@/src/lib/seo/metadata";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.7-1.6H17V4.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.5v3h2.8v8h3.2Z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export const metadata: Metadata = buildMetadata({
  title: "تواصل معنا",
  description:
    "صفحة تواصل EL Hatab لطلبات الاستفسار، تنسيق المشاريع، ومواعيد المعاينة الخاصة بالأثاث الخارجي.",
  path: "/contact",
});

const contactCards = [
  {
    title: "اتصل بنا",
    value: "+20 100 000 0000",
    note: "للإستفسارات السريعة وتأكيد المواعيد.",
    icon: Phone,
  },
  {
    title: "راسلنا",
    value: "hello@elhatab.com",
    note: "لطلبات التسعير والمشاريع الخاصة.",
    icon: Mail,
  },
  {
    title: "زورنا",
    value: "القاهرة الجديدة - مصر",
    note: "معاينات واختيار خامات بتنسيق مسبق.",
    icon: MapPin,
  },
];

const workHours = [
  "السبت إلى الأربعاء: 10 ص - 8 م",
  "الخميس: 11 ص - 7 م",
  "الجمعة: بالموعد المسبق فقط",
];

const faqs = [
  {
    question: "هل يمكن طلب مقاسات خاصة؟",
    answer: "نعم، يمكن تنسيق بعض القطع والمشاريع حسب المساحة والمتطلبات.",
  },
  {
    question: "هل يوجد معاينة قبل التنفيذ؟",
    answer: "نوفر تنسيقًا مبدئيًا ومراجعة للاحتياج قبل تأكيد الطلب.",
  },
  {
    question: "هل الشحن متاح خارج القاهرة؟",
    answer: "نعم، ويتم تحديد المدة والتكلفة حسب المحافظة وطبيعة الطلب.",
  },
];

const socialLinks = [
  { href: "https://facebook.com", label: "Facebook", icon: FacebookIcon },
  { href: "https://instagram.com", label: "Instagram", icon: InstagramIcon },
  { href: "https://wa.me/201000000000", label: "WhatsApp", icon: MessageCircle },
];

export default function ContactPage() {
  return (
    <main className="page-shell">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell rounded-[2.7rem] p-6 md:p-8" data-reveal="right">
          <p className="section-kicker">Contact EL Hatab</p>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.15] text-[var(--color-ink)] sm:text-5xl">
                خلّينا نساعدك تختار القطعة المناسبة لمساحتك.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-ink-soft)]">
                سواء كنت تبحث عن جلسة خارجية كاملة، قطعة مميزة للتراس، أو
                استشارة سريعة قبل الشراء، فريق EL Hatab جاهز يساعدك بخيارات
                واضحة وتفاصيل دقيقة تناسب ذوقك ومساحتك.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/products" className="primary-cta">
                  استعرض المنتجات
                  <ArrowLeft className="h-4 w-4" />
                </Link>
                <Link href="/wishlist" className="pill-action">
                  راجع المفضلة
                </Link>
              </div>
            </div>

            <article
              className="newsletter-panel overflow-hidden rounded-[2.4rem] px-6 py-7 md:px-8 md:py-8"
              data-reveal="left"
            >
              <p className="section-kicker text-white/68">Quick Reach</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">
                تواصل مباشر وبسيط
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/78">
                نرد على الاستفسارات الخاصة بالمنتجات، تنسيق المساحات، وطلبات
                التسعير في أسرع وقت ممكن.
              </p>

              <div className="mt-7 grid gap-3">
                {socialLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-social-link"
                    >
                      <span className="contact-social-icon">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-semibold">{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </article>
          </div>
        </div>

        <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3" data-reveal-group>
          {contactCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="benefit-card card-lift rounded-[2rem] p-6"
                style={{ "--reveal-step": index } as CSSProperties}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-accent)]/12 text-[var(--color-accent-deep)]">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-6 text-2xl font-semibold text-[var(--color-ink)]">
                  {item.title}
                </h2>
                <p className="mt-3 text-lg font-semibold text-[var(--color-accent-strong)]">
                  {item.value}
                </p>
                <p className="mt-3 text-sm leading-7 text-[var(--color-ink-soft)]">
                  {item.note}
                </p>
              </article>
            );
          })}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="surface-card rounded-[2.4rem] p-6 md:p-8" data-reveal="up">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent)]/12 text-[var(--color-accent-deep)]">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="section-kicker">Send a Message</p>
                <h2 className="mt-1 text-3xl font-semibold text-[var(--color-ink)]">
                  اترك لنا تفاصيلك
                </h2>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="contact-field">
                <span className="contact-field-label">الاسم</span>
                <span className="contact-field-value">اكتب اسمك الكامل</span>
              </div>
              <div className="contact-field">
                <span className="contact-field-label">رقم الهاتف</span>
                <span className="contact-field-value">مثال: +20 100 000 0000</span>
              </div>
              <div className="contact-field md:col-span-2">
                <span className="contact-field-label">البريد الإلكتروني</span>
                <span className="contact-field-value">hello@example.com</span>
              </div>
              <div className="contact-field md:col-span-2">
                <span className="contact-field-label">تفاصيل الطلب أو الاستفسار</span>
                <span className="contact-field-value">
                  اكتب نوع المساحة، القطع المطلوبة، أو أي ملاحظات تساعدنا نخدمك بشكل أدق.
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className="primary-cta">
                إرسال الطلب
              </button>
              <button type="button" className="pill-action">
                حجز معاينة
              </button>
            </div>
          </article>

          <div className="grid gap-6">
            <article className="section-shell rounded-[2.3rem] p-6 md:p-8" data-reveal="left">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent)]/12 text-[var(--color-accent-deep)]">
                  <Clock3 className="h-5 w-5" />
                </span>
                <div>
                  <p className="section-kicker">Working Hours</p>
                  <h2 className="mt-1 text-3xl font-semibold text-[var(--color-ink)]">
                    مواعيد التواصل
                  </h2>
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                {workHours.map((item) => (
                  <div key={item} className="contact-meta-card">
                    {item}
                  </div>
                ))}
              </div>
            </article>

            <article className="surface-card rounded-[2.3rem] p-6 md:p-8" data-reveal="left">
              <p className="section-kicker">FAQ</p>
              <h2 className="mt-4 text-3xl font-semibold text-[var(--color-ink)]">
                أسئلة متكررة
              </h2>
              <div className="mt-6 grid gap-4">
                {faqs.map((item) => (
                  <div key={item.question} className="contact-faq-card">
                    <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                      {item.question}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[var(--color-ink-soft)]">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>
      </section>
    </main>
  );
}
