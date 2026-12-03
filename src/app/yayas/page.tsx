import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { FindYayas } from "./FindYayas";

export const metadata: Metadata = { title: "Find Yayas" };

export default function FindYayasPage() {
  return (
    <main className="pb-10">
      <PageHeader title="Find Yayas" fallbackHref="/" />
      <Suspense
        fallback={<p className="text-ink-faint px-5 text-sm">Loading yayas…</p>}
      >
        <FindYayas />
      </Suspense>
    </main>
  );
}
