import Link from "next/link";

import { siteConfig } from "@/src/config/site";

const quickNotes = [
  "واجهة static جاهزة للربط لاحقًا",
  "صور حقيقية مستخدمة من مكتبة المشروع",
  "تصميم مهيأ للعربي أولًا",
];

export default function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8">
      <div className="footer-cta rounded-[2.8rem] px-6 py-8 md:px-10 md:py-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="section-kicker">Public Storefront</p>
            <h2 className="mt-4 text-3xl font-semibold text-[var(--color-ink)] sm:text-4xl">
              الجزء الأساسي من المتجر جاهز للعرض لأي زائر.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--color-ink-soft)]">
              ربط الصفحات العامة بنفس اللغة البصرية للـ home، مع استعداد كامل
              لاستبدال الـ mock data ببيانات المنتجات الفعلية لاحقًا.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {siteConfig.navigation.map((item) => (
              <Link key={item.href} href={item.href} className="tag-chip">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-3 border-t border-[var(--color-line)] pt-6 text-sm text-[var(--color-ink-soft)] md:grid-cols-3">
          {quickNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      </div>
    </footer>
  );
}
