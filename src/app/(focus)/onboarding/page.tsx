import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { OnboardingForm } from "./OnboardingForm";

export const metadata: Metadata = { title: "Family profile" };

export default function OnboardingPage() {
  return (
    <main className="pb-10">
      <PageHeader title="Family profile" fallbackHref="/" />
      <div className="px-5">
        <p className="text-ink-soft mb-5 text-sm">
          This helps yayas understand your family before accepting a booking.
          Only yayas you book can see it.
        </p>
        <Suspense>
          <OnboardingForm />
        </Suspense>
      </div>
    </main>
  );
}
