import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/src/config/site";

const quickNotes = [
  "تصميمات تناسب الحدائق والتراس والمساحات المفتوحة",
  "خامات مختارة بعناية لتدوم وتمنح راحة يومية",
  "تفاصيل تجمع الأناقة والعملية في كل قطعة",
];

const footerLinks = [
  { href: "/cart", label: "السلة" },
  { href: "/wishlist", label: "المفضلة" },
  { href: "/contact", label: "تواصل معنا" },
];

const contactItems = [
  { icon: MapPin, label: "القاهرة", value: "مساحات خارجية بطابع هادئ" },
  { icon: Phone, label: "اتصل بنا", value: "+20 100 000 0000" },
  { icon: Mail, label: "راسلنا", value: "hello@elhatab.com" },
];

export default function Footer() {
  return (
    <footer
      className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8"
      data-reveal="up"
    >
      <div className="footer-cta footer-shell rounded-[2.8rem] px-6 py-8 md:px-10 md:py-10">
        <div className="footer-main-grid">
          <div className="footer-brand-stack">
            <Link href="/" className="flex items-center gap-3">
              <div className="hero-brand-badge">
                <Image
                  src="/furniture_image/logo-removebg-preview.png"
                  alt="EL Hatab logo"
                  fill
                  sizes="44px"
                  className="object-contain p-1"
                />
              </div>
              <div className="relative h-12 w-[150px] sm:w-[180px]">
                <Image
                  src="/furniture_image/shear.jpeg"
                  alt={`${siteConfig.name} wordmark`}
                  fill
                  sizes="(min-width: 640px) 180px, 150px"
                  className="object-contain object-right"
                />
              </div>
            </Link>

            <div>
              <p className="section-kicker">Public Storefront</p>
              <h2 className="mt-4 text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl">
                EL Hatab يقدم أثاثًا خارجيًا يضيف للمكان راحة وحضورًا يدومان.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--color-ink-soft)]">
                نعمل على تقديم جلسات خارجية وقطع مميزة بخامات موثوقة ولمسات
                هادئة تناسب أسلوب الحياة العصري والمساحات الراقية.
              </p>
            </div>
          </div>

          <div className="footer-links-wrap">
            <div className="footer-link-column">
              <p className="footer-column-title">تصفح سريع</p>
              <div className="grid gap-3">
                {siteConfig.navigation.slice(0, 3).map((item) => (
                  <Link key={item.href} href={item.href} className="footer-link-card">
                    <span>{item.label}</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="footer-link-column">
              <p className="footer-column-title">روابط إضافية</p>
              <div className="grid gap-3">
                {footerLinks.slice(0, 3).map((item) => (
                  <Link key={item.href} href={item.href} className="footer-mini-link">
                    <span>{item.label}</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-notes-row">
          {quickNotes.map((note) => (
            <span key={note} className="footer-note-chip">
              {note}
            </span>
          ))}
        </div>

        <div className="footer-bottom-grid">
          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="footer-contact-card">
                <div className="footer-contact-icon">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-ink)]">
                    {item.label}
                  </p>
                  <p className="text-sm text-[var(--color-ink-soft)]">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
