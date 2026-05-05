'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type NavPillItem = {
  href: string;
  label: string;
};

type NavPillMenuProps = {
  items: readonly NavPillItem[];
  ariaLabel: string;
  variant?: "hero" | "default";
  className?: string;
};

function getInitialIndex(pathname: string, items: readonly NavPillItem[]) {
  const activeIndex = items.findIndex((item) =>
    item.href === "/"
      ? pathname === "/"
      : pathname === item.href || pathname.startsWith(`${item.href}/`),
  );

  return activeIndex === -1 ? 0 : activeIndex;
}

export default function NavPillMenu({
  items,
  ariaLabel,
  variant = "default",
  className = "",
}: NavPillMenuProps) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(() =>
    getInitialIndex(pathname, items),
  );
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({
    width: 0,
    x: 0,
    opacity: 0,
  });

  useEffect(() => {
    setActiveIndex(getInitialIndex(pathname, items));
  }, [pathname, items]);

  useEffect(() => {
    const updateIndicator = () => {
      const targetIndex = hoveredIndex ?? activeIndex;
      const navElement = navRef.current;
      const targetElement = itemRefs.current[targetIndex];

      if (!navElement || !targetElement) {
        return;
      }

      const navRect = navElement.getBoundingClientRect();
      const targetRect = targetElement.getBoundingClientRect();

      setIndicatorStyle({
        width: targetRect.width,
        x: targetRect.left - navRect.left,
        opacity: 1,
      });
    };

    updateIndicator();
    const resizeObserver = new ResizeObserver(updateIndicator);

    if (navRef.current) {
      resizeObserver.observe(navRef.current);
    }

    itemRefs.current.forEach((element) => {
      if (element) {
        resizeObserver.observe(element);
      }
    });

    window.addEventListener("resize", updateIndicator);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeIndex, hoveredIndex]);

  const navClasses = [
    "nav-pill-menu",
    variant === "hero" ? "nav-pill-menu-hero" : "nav-pill-menu-default",
    "hidden",
    "md:flex",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      className={navClasses}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      <span
        aria-hidden="true"
        className={`nav-pill-indicator ${
          variant === "hero" ? "nav-pill-indicator-hero" : "nav-pill-indicator-default"
        }`}
        style={{
          width: `${indicatorStyle.width}px`,
          left: `${indicatorStyle.x}px`,
          opacity: indicatorStyle.opacity,
        }}
      />

      {items.map((item, index) => {
        const isCurrent = (hoveredIndex ?? activeIndex) === index;

        return (
          <Link
            key={item.href}
            href={item.href}
            ref={(element) => {
              itemRefs.current[index] = element;
            }}
            className={`nav-link ${
              variant === "hero" ? "nav-link-hero" : "nav-link-default"
            } ${isCurrent ? "nav-link-current" : ""}`}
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
