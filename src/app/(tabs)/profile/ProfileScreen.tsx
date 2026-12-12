"use client";

import { Baby, MapPin, Pencil, Phone, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AppearancePicker } from "@/components/AppearancePicker";
import { FamilyProfileForm } from "@/components/FamilyProfileForm";
import { Button, ButtonLink, Card, SectionTitle } from "@/components/ui";
import { repository, useFamilyProfile } from "@/data/hooks";
import { BOOKING_TYPE_LABEL } from "@/domain/labels";

export function ProfileScreen() {
  const router = useRouter();
  const profile = useFamilyProfile();
  const [editing, setEditing] = useState(false);

  const resetDemo = () => {
    if (
      !window.confirm(
        "Clear your family profile, favorites and bookings from this device?",
      )
    )
      return;
    repository.reset();
    router.replace("/welcome");
  };

  return (
    <main className="px-5 pt-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold">Profile</h1>
        {profile && !editing && (
          <Button
            variant="soft"
            className="px-4 py-2 text-xs"
            onClick={() => setEditing(true)}
          >
            <Pencil className="size-3.5" aria-hidden /> Edit
          </Button>
        )}
      </div>

      {profile === undefined ? null : profile === null ? (
        <Card className="p-6 text-center">
          <p className="font-bold">No family profile yet</p>
          <p className="text-ink-soft mt-1 text-sm">
            Add your kids and an emergency contact so yayas can accept your
            bookings.
          </p>
          <ButtonLink href="/onboarding?next=/profile" className="mt-4">
            Set up family profile
          </ButtonLink>
        </Card>
      ) : editing ? (
        <FamilyProfileForm
          initial={profile}
          submitLabel="Save changes"
          onSave={(p) => {
            repository.saveFamilyProfile(p);
            setEditing(false);
          }}
        />
      ) : (
        <div className="space-y-4">
          <Card>
            <p className="text-xl font-extrabold">{profile.parentName}</p>
            <p className="text-accent mt-1 inline-flex items-center gap-1 text-sm">
              <MapPin className="size-4" aria-hidden /> {profile.area}, Cebu
            </p>
            <p className="text-ink-soft mt-2 text-sm">
              Looking for:{" "}
              <span className="text-ink font-semibold">
                {BOOKING_TYPE_LABEL[profile.preferredBookingType]}
              </span>
            </p>
          </Card>

          <Card>
            <SectionTitle>Children</SectionTitle>
            <ul className="space-y-2">
              {profile.children.map((c, i) => (
                <li
                  key={i}
                  className="bg-mist flex items-start gap-3 rounded-2xl p-3"
                >
                  <Baby className="text-brand-600 mt-0.5 size-5" aria-hidden />
                  <div>
                    <p className="text-sm font-semibold">
                      {c.name}, {c.age} {c.age === 1 ? "yr" : "yrs"}
                    </p>
                    {c.allergies && (
                      <p className="text-ink-soft text-xs">
                        Notes: {c.allergies}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <SectionTitle>Emergency contact</SectionTitle>
            <p className="text-sm font-semibold">
              {profile.emergencyContact.name}
              {profile.emergencyContact.relationship && (
                <span className="text-ink-soft font-normal">
                  {" "}
                  · {profile.emergencyContact.relationship}
                </span>
              )}
            </p>
            <a
              href={`tel:${profile.emergencyContact.phone}`}
              className="text-accent mt-1 inline-flex items-center gap-1 text-sm"
            >
              <Phone className="size-4" aria-hidden />{" "}
              {profile.emergencyContact.phone}
            </a>
          </Card>

          {(profile.scheduleNotes || profile.specialNeeds) && (
            <Card className="space-y-2 text-sm">
              <SectionTitle>Preferences</SectionTitle>
              {profile.scheduleNotes && (
                <p className="text-ink-soft">🗓 {profile.scheduleNotes}</p>
              )}
              {profile.specialNeeds && (
                <p className="text-ink-soft">💚 {profile.specialNeeds}</p>
              )}
            </Card>
          )}
        </div>
      )}

      <div className="mt-4">
        <AppearancePicker />
      </div>

      <div className="border-line mt-8 border-t pt-4 pb-4 text-center">
        <button
          type="button"
          onClick={resetDemo}
          className="text-ink-faint hover:text-heart inline-flex items-center gap-1.5 text-xs font-medium"
        >
          <RotateCcw className="size-3.5" aria-hidden /> Reset demo data
        </button>
        <p className="text-ink-faint mt-2 text-[11px]">
          Yayago preview · data is stored only on this device
        </p>
      </div>
    </main>
  );
}
