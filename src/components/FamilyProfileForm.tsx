"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  emptyFamilyProfile,
  normalizePhone,
  validateFamilyProfile,
} from "@/domain/familyProfile";
import { BOOKING_TYPE_HINT, BOOKING_TYPE_LABEL } from "@/domain/labels";
import {
  BOOKING_TYPES,
  CEBU_AREAS,
  type CebuArea,
  type Child,
  type FamilyProfile,
} from "@/domain/types";
import { Button, Card, cx, Field, Input, Select, Textarea } from "./ui";

export function FamilyProfileForm({
  initial,
  submitLabel,
  onSave,
}: {
  initial?: FamilyProfile | null;
  submitLabel: string;
  onSave: (profile: FamilyProfile) => void;
}) {
  const [profile, setProfile] = useState<FamilyProfile>(
    initial ?? emptyFamilyProfile(),
  );
  const [submitted, setSubmitted] = useState(false);
  const errors = submitted ? validateFamilyProfile(profile) : {};

  const set = <K extends keyof FamilyProfile>(
    key: K,
    value: FamilyProfile[K],
  ) => setProfile((p) => ({ ...p, [key]: value }));
  const setChild = (index: number, patch: Partial<Child>) =>
    set(
      "children",
      profile.children.map((c, i) => (i === index ? { ...c, ...patch } : c)),
    );
  const setContact = (patch: Partial<FamilyProfile["emergencyContact"]>) =>
    set("emergencyContact", { ...profile.emergencyContact, ...patch });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(validateFamilyProfile(profile)).length > 0) return;
    onSave({
      ...profile,
      parentName: profile.parentName.trim(),
      emergencyContact: {
        ...profile.emergencyContact,
        phone: normalizePhone(profile.emergencyContact.phone)!,
      },
    });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <Card className="space-y-4">
        <h2 className="font-bold">About you</h2>
        <Field label="Your name" error={errors.parentName}>
          <Input
            value={profile.parentName}
            onChange={(e) => set("parentName", e.target.value)}
            placeholder="e.g. Sarah"
            autoComplete="given-name"
          />
        </Field>
        <Field label="Your area in Cebu" hint="We show yayas near you first.">
          <Select
            value={profile.area}
            onChange={(e) => set("area", e.target.value as CebuArea)}
          >
            {CEBU_AREAS.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </Select>
        </Field>
      </Card>

      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">Children</h2>
          <Button
            type="button"
            variant="soft"
            className="px-3 py-1.5 text-xs"
            onClick={() =>
              set("children", [
                ...profile.children,
                { name: "", age: 1, allergies: "" },
              ])
            }
          >
            <Plus className="size-4" aria-hidden /> Add child
          </Button>
        </div>
        {errors.children && (
          <p className="text-heart text-xs font-medium">{errors.children}</p>
        )}
        {profile.children.map((child, i) => (
          <fieldset key={i} className="bg-mist space-y-3 rounded-2xl p-3">
            <div className="flex items-center justify-between">
              <legend className="text-ink-soft text-sm font-semibold">
                Child {i + 1}
              </legend>
              {profile.children.length > 1 && (
                <button
                  type="button"
                  aria-label={`Remove child ${i + 1}`}
                  onClick={() =>
                    set(
                      "children",
                      profile.children.filter((_, j) => j !== i),
                    )
                  }
                  className="text-ink-faint hover:text-heart"
                >
                  <Trash2 className="size-4" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-[1fr_6rem] gap-3">
              <Field label="Name or nickname" error={errors[`child-${i}-name`]}>
                <Input
                  value={child.name}
                  onChange={(e) => setChild(i, { name: e.target.value })}
                />
              </Field>
              <Field label="Age" error={errors[`child-${i}-age`]}>
                <Input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={17}
                  value={Number.isNaN(child.age) ? "" : child.age}
                  onChange={(e) => setChild(i, { age: e.target.valueAsNumber })}
                />
              </Field>
            </div>
            <Field label="Allergies or medical notes">
              <Input
                value={child.allergies}
                onChange={(e) => setChild(i, { allergies: e.target.value })}
                placeholder="e.g. Peanuts, asthma (optional)"
              />
            </Field>
          </fieldset>
        ))}
      </Card>

      <Card className="space-y-4">
        <h2 className="font-bold">Emergency contact</h2>
        <Field label="Name" error={errors.emergencyName}>
          <Input
            value={profile.emergencyContact.name}
            onChange={(e) => setContact({ name: e.target.value })}
          />
        </Field>
        <Field label="Relationship">
          <Input
            value={profile.emergencyContact.relationship}
            onChange={(e) => setContact({ relationship: e.target.value })}
            placeholder="e.g. Grandmother"
          />
        </Field>
        <Field label="Mobile number" error={errors.emergencyPhone}>
          <Input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={profile.emergencyContact.phone}
            onChange={(e) => setContact({ phone: e.target.value })}
            placeholder="0917 123 4567"
          />
        </Field>
      </Card>

      <Card className="space-y-4">
        <h2 className="font-bold">Care preferences</h2>
        <div
          role="radiogroup"
          aria-label="What kind of help do you need?"
          className="space-y-2"
        >
          <span className="mb-1.5 block text-sm font-semibold">
            What kind of help do you need?
          </span>
          {BOOKING_TYPES.map((t) => (
            <label
              key={t}
              className={cx(
                "flex cursor-pointer items-center gap-3 rounded-2xl border p-3",
                profile.preferredBookingType === t
                  ? "border-brand-500 bg-brand-100"
                  : "border-line",
              )}
            >
              <input
                type="radio"
                name="preferredBookingType"
                className="accent-brand-500"
                checked={profile.preferredBookingType === t}
                onChange={() => set("preferredBookingType", t)}
              />
              <span>
                <span className="block text-sm font-semibold">
                  {BOOKING_TYPE_LABEL[t]}
                </span>
                <span className="text-ink-faint block text-xs">
                  {BOOKING_TYPE_HINT[t]}
                </span>
              </span>
            </label>
          ))}
        </div>
        <Field label="Schedule needs">
          <Textarea
            value={profile.scheduleNotes}
            onChange={(e) => set("scheduleNotes", e.target.value)}
            placeholder="e.g. Weekdays 7am–6pm, school pickup at 3pm"
          />
        </Field>
        <Field label="Special care needs or preferred skills">
          <Textarea
            value={profile.specialNeeds}
            onChange={(e) => set("specialNeeds", e.target.value)}
            placeholder="e.g. Speaks English with the kids, can cook, CPR trained"
          />
        </Field>
      </Card>

      <Button type="submit" className="w-full">
        {submitLabel}
      </Button>
    </form>
  );
}
