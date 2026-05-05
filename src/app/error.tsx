"use client";

import { useEffect } from "react";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--background)] px-6">
      <div className="max-w-xl rounded-[2rem] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 text-center shadow-[var(--shadow-soft)] backdrop-blur-sm">
        <p className="text-sm font-semibold tracking-[0.22em] text-[var(--color-ink-muted)] uppercase">
          Unexpected Error
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-[var(--color-ink)]">
          حصل خطأ غير متوقع
        </h1>
        <p className="mt-4 text-base leading-8 text-[var(--color-ink-soft)]">
          الصفحة واجهت مشكلة مؤقتة. جرّب إعادة المحاولة، ولو استمرت المشكلة
          نقدر نراجع الجزء المرتبط بها.
        </p>
        <button type="button" onClick={reset} className="primary-cta mt-8">
          حاول مرة أخرى
        </button>
      </div>
    </div>
  );
}
