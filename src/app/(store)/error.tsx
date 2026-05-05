"use client";

import { useEffect } from "react";

type StoreErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function StoreError({ error, reset }: StoreErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-6 py-16">
      <div className="max-w-lg rounded-[2rem] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 text-center shadow-[var(--shadow-soft)]">
        <p className="text-sm font-semibold tracking-[0.22em] text-[var(--color-ink-muted)] uppercase">
          Store Error
        </p>
        <h2 className="mt-4 text-3xl font-semibold text-[var(--color-ink)]">
          حصلت مشكلة أثناء تحميل المتجر
        </h2>
        <p className="mt-4 text-base leading-8 text-[var(--color-ink-soft)]">
          يمكنك إعادة المحاولة الآن، أو الرجوع للصفحة الرئيسية ومتابعة التصفح.
        </p>
        <button type="button" onClick={reset} className="primary-cta mt-8">
          إعادة المحاولة
        </button>
      </div>
    </div>
  );
}
