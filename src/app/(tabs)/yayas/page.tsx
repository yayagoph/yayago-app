import type { Metadata } from "next";
import { Suspense } from "react";
import { FindYayas } from "./FindYayas";

export const metadata: Metadata = { title: "Find Yayas" };

export default function FindYayasPage() {
  return (
    <main className="pt-6 pb-10 lg:pt-8">
      <h1 className="text-ink mb-4 px-4 text-[28px] leading-[34px] font-bold">
        Find a yaya
      </h1>
      <Suspense
        fallback={<p className="text-ink-faint px-5 text-sm">Loading yayas…</p>}
      >
        <FindYayas />
      </Suspense>
    </main>
  );
}
