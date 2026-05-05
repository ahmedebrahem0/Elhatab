"use client";

import { useEffect } from "react";

type ProductDetailsErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ProductDetailsError({
  error,
  reset,
}: ProductDetailsErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] items-center justify-center px-6 py-16">
      <div className="max-w-lg rounded-[2rem] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 text-center shadow-[var(--shadow-soft)]">
        <h2 className="text-3xl font-semibold text-[var(--color-ink)]">
          تعذر تحميل تفاصيل المنتج
        </h2>
        <p className="mt-4 text-base leading-8 text-[var(--color-ink-soft)]">
          يمكن إعادة المحاولة الآن، أو الرجوع للمنتجات لاختيار عنصر آخر.
        </p>
        <button type="button" onClick={reset} className="primary-cta mt-8">
          حاول مرة أخرى
        </button>
      </div>
    </div>
  );
}
