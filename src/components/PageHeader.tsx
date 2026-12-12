"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

export function BackButton({ fallbackHref = "/" }: { fallbackHref?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      aria-label="Go back"
      onClick={() =>
        window.history.length > 1 ? router.back() : router.push(fallbackHref)
      }
      className="bg-card text-ink hover:bg-brand-50 grid size-10 place-items-center rounded-full shadow-sm"
    >
      <ChevronLeft className="size-5" />
    </button>
  );
}

export function PageHeader({
  title,
  fallbackHref,
  action,
}: {
  title?: string;
  fallbackHref?: string;
  action?: ReactNode;
}) {
  return (
    <header className="bg-surface/90 sticky top-0 z-20 flex items-center justify-between gap-3 px-5 pt-5 pb-3 backdrop-blur">
      <BackButton fallbackHref={fallbackHref} />
      {title && (
        <h1 className="text-ink flex-1 text-center text-base font-bold">
          {title}
        </h1>
      )}
      <div className="flex min-w-10 justify-end">{action}</div>
    </header>
  );
}
