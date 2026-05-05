'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type NavItem = {
  href: string;
  label: string;
};

const navItems: NavItem[] = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/categories", label: "التصنيفات" },
  { href: "/wishlist", label: "المفضلة" },
  { href: "/profile", label: "الحساب" },
];

function getInitialIndex(pathname: string) {
  const activeIndex = navItems.findIndex((item) =>
    item.href === "/"
      ? pathname === "/"
      : pathname === item.href || pathname.startsWith(`${item.href}/`),
  );

  return activeIndex === -1 ? 0 : activeIndex;
}

export default function NavPillMenu() {
  const pathname = usePathname();
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(() => getInitialIndex(pathname));
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({
    width: 0,
    x: 0,
    opacity: 0,
  });

  useEffect(() => {
    setActiveIndex(getInitialIndex(pathname));
  }, [pathname]);

  useEffect(() => {
    const targetIndex = hoveredIndex ?? activeIndex;
    const targetElement = itemRefs.current[targetIndex];

    if (!targetElement) {
      return;
    }

    setIndicatorStyle({
      width: targetElement.offsetWidth,
      x: targetElement.offsetLeft,
      opacity: 1,
    });
  }, [activeIndex, hoveredIndex]);

  useEffect(() => {
    const updateIndicator = () => {
      const targetIndex = hoveredIndex ?? activeIndex;
      const targetElement = itemRefs.current[targetIndex];

      if (!targetElement) {
        return;
      }

      setIndicatorStyle({
        width: targetElement.offsetWidth,
        x: targetElement.offsetLeft,
        opacity: 1,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);

    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeIndex, hoveredIndex]);

  return (
    <nav
      aria-label="روابط أساسية"
      className="nav-pill-menu hidden md:flex"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      <span
        aria-hidden="true"
        className="nav-pill-indicator"
        style={{
          width: `${indicatorStyle.width}px`,
          transform: `translateX(${indicatorStyle.x}px)`,
          opacity: indicatorStyle.opacity,
        }}
      />

      {navItems.map((item, index) => {
        const isCurrent = (hoveredIndex ?? activeIndex) === index;

        return (
          <Link
            key={item.href}
            href={item.href}
            ref={(element) => {
              itemRefs.current[index] = element;
            }}
            className={`nav-link nav-link-light ${isCurrent ? "nav-link-current" : ""}`}
            onMouseEnter={() => setHoveredIndex(index)}
            onFocus={() => setHoveredIndex(index)}
            onBlur={() => setHoveredIndex(null)}
            onClick={() => setActiveIndex(index)}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
