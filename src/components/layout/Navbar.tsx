import Link from "next/link";
import { Heart, ShoppingBag, Sparkles } from "lucide-react";

import { siteConfig } from "@/src/config/site";

export default function Navbar() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
      <div className="glass-nav rounded-full px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent-strong)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-[var(--color-ink-muted)]">
                Hatab Outdoor
              </p>
              <p className="text-lg font-semibold tracking-[0.18em] text-[var(--color-ink)] uppercase">
                {siteConfig.name}
              </p>
            </div>
          </Link>

          <nav
            aria-label="روابط المتجر"
            className="hidden items-center gap-7 text-sm font-medium text-[var(--color-ink-muted)] md:flex"
          >
            {siteConfig.navigation.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button type="button" className="icon-button" aria-label="المفضلة">
              <Heart className="h-4 w-4" />
            </button>
            <Link href="/cart" className="icon-button" aria-label="السلة">
              <ShoppingBag className="h-4 w-4" />
            </Link>
            <Link href="/products" className="primary-cta hidden sm:inline-flex">
              تسوق الآن
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
