'use client'

import { ArrowUp, MessageCircle, Share2 } from "lucide-react";
import { useEffect, useState } from "react";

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

const socialLinks = [
  { href: "https://facebook.com", label: "Facebook", icon: FacebookIcon },
  { href: "https://wa.me/201000000000", label: "WhatsApp", icon: MessageCircle },
  { href: "https://instagram.com", label: "Instagram", icon: InstagramIcon },
];

function getScrollProgress() {
  const scrollTop = window.scrollY;
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  if (scrollableHeight <= 0) {
    return 0;
  }

  return Math.min(scrollTop / scrollableHeight, 1);
}

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      setProgress(getScrollProgress());
      setIsVisible(window.scrollY > window.innerHeight * 0.72);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="scroll-progress-shell">
      <div className="scroll-progress-track">
        <div className={`scroll-progress-stack ${isVisible ? "is-visible" : ""}`}>
          <div className="scroll-social-menu">
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="scroll-social-link"
                  aria-label={item.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>

          <button
            type="button"
            className="scroll-social-toggle"
            aria-label="إظهار روابط التواصل"
            aria-expanded="false"
          >
            <Share2 className="h-4 w-4" />
          </button>

          <div
            aria-hidden="true"
            className="scroll-progress-ring"
            style={{
              background: `conic-gradient(from 180deg, var(--color-accent-deep) 0deg, var(--color-accent-strong) ${progress * 360}deg, rgba(194, 160, 93, 0.14) ${progress * 360}deg 360deg)`,
            }}
          >
            <button
              type="button"
              className="scroll-progress-button"
              aria-label="العودة إلى أعلى الصفحة"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
