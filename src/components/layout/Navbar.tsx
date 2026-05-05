import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";

import NavPillMenu from "@/src/app/components/nav-pill-menu";
import { siteConfig } from "@/src/config/site";

export default function Navbar() {
  return (
    <div
      className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8"
      data-reveal="down"
    >
      <div className="glass-nav rounded-full px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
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

          <NavPillMenu
            items={siteConfig.navigation}
            ariaLabel="روابط المتجر"
            variant="default"
          />

          <div className="flex items-center gap-3">
            <Link
              href="/wishlist"
              className="icon-button icon-button-primary-hover"
              aria-label="المفضلة"
            >
              <Heart className="h-4 w-4 " />
            </Link>
            <Link
              href="/cart"
              className="icon-button icon-button-primary-hover"
              aria-label="السلة"
            >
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
