"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FamilyProfileForm } from "@/components/FamilyProfileForm";
import { repository, useFamilyProfile } from "@/data/hooks";

/** Only allow returning to in-app paths. */
function safeNext(value: string | null): string {
  return value && value.startsWith("/") && !value.startsWith("//")
    ? value
    : "/";
}

export function OnboardingForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const profile = useFamilyProfile();

  if (profile === undefined) return null; // waiting for local data

  return (
    <FamilyProfileForm
      initial={profile}
      submitLabel="Save and continue"
      onSave={(p) => {
        repository.saveFamilyProfile(p);
        repository.markWelcomeSeen();
        router.replace(next);
      }}
    />
  );
}
