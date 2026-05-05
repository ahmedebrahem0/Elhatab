"use client";

import { useEffect } from "react";

type ProductsErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ProductsError({ error, reset }: ProductsErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] items-center justify-center px-6 py-16">
      <div className="max-w-lg rounded-[2rem] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 text-center shadow-[var(--shadow-soft)]">
        <h2 className="text-3xl font-semibold text-[var(--color-ink)]">
          تعذر تحميل المنتجات
        </h2>
        <p className="mt-4 text-base leading-8 text-[var(--color-ink-soft)]">
          قد تكون هناك مشكلة مؤقتة في البيانات أو الاتصال. جرّب مرة أخرى.
        </p>
        <button type="button" onClick={reset} className="primary-cta mt-8">
          تحديث القائمة
        </button>
      </div>
    </div>
  );
}
