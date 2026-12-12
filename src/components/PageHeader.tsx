"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

export function BackButton({ fallbackHref = "/" }: { fallbackHref?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() =>
        window.history.length > 1 ? router.back() : router.push(fallbackHref)
      }
      className="text-brand-600 hover:bg-brand-50 flex min-h-12 items-center gap-0.5 rounded-2xl pr-3 pl-1 text-sm font-semibold"
    >
      <ChevronLeft className="size-5" aria-hidden />
      Back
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
    <header className="bg-surface/90 sticky top-0 z-20 grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-2 pt-4 pb-2 backdrop-blur">
      <div>
        <BackButton fallbackHref={fallbackHref} />
      </div>
      <h1 className="text-ink text-center text-base font-bold">{title}</h1>
      <div className="flex justify-end gap-1 pr-2">{action}</div>
    </header>
  );
}
