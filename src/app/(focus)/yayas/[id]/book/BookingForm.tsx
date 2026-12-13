"use client";

import { ClipboardList } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { PageHeader } from "@/components/PageHeader";
import {
  Button,
  ButtonLink,
  Card,
  cx,
  Field,
  Input,
  Textarea,
} from "@/components/ui";
import { YayaAvatar, Rating } from "@/components/yaya";
import { repository, useFamilyProfile } from "@/data/hooks";
import {
  createBookingRequest,
  estimateOneTimeCost,
  MAX_NOTES_LENGTH,
  priceForBookingType,
  validateBookingDraft,
  type BookingDraft,
} from "@/domain/bookings";
import {
  BOOKING_TYPE_HINT,
  BOOKING_TYPE_LABEL,
  formatPeso,
  RATE_TYPE_LABEL,
} from "@/domain/labels";
import type { Yaya } from "@/domain/types";
import { localISODate, useToday } from "@/lib/today";

export function BookingForm({ yaya }: { yaya: Yaya }) {
  const profile = useFamilyProfile();
  const firstName = yaya.name.split(" ")[0];

  return (
    <main className="pb-10">
      <PageHeader
        title={`Book ${firstName}`}
        fallbackHref={`/yayas/${yaya.id}`}
      />
      <div className="space-y-4 px-5">
        <Card className="flex items-center gap-3">
          <YayaAvatar yaya={yaya} size={56} className="size-14 rounded-2xl" />
          <div>
            <p className="font-bold">{yaya.name}</p>
            <Rating yaya={yaya} />
          </div>
        </Card>

        {profile === undefined ? null : profile === null ? (
          <Card className="text-center">
            <ClipboardList
              className="text-brand-500 mx-auto size-8"
              aria-hidden
            />
            <h2 className="mt-2 font-bold">
              First, tell {firstName} about your family
            </h2>
            <p className="text-ink-soft mt-1 text-sm">
              Yayas need to know your children&apos;s ages, allergies and an
              emergency contact before accepting a booking. It only takes a
              minute.
            </p>
            <ButtonLink
              href={`/onboarding?next=${encodeURIComponent(`/yayas/${yaya.id}/book`)}`}
              className="mt-4 w-full"
            >
              Set up family profile
            </ButtonLink>
          </Card>
        ) : (
          <Form yaya={yaya} defaultType={profile.preferredBookingType} />
        )}
      </div>
    </main>
  );
}

function Form({
  yaya,
  defaultType,
}: {
  yaya: Yaya;
  defaultType: BookingDraft["type"];
}) {
  const router = useRouter();
  const today = useToday();
  const [draft, setDraft] = useState<BookingDraft>({
    type: yaya.bookingTypes.includes(defaultType)
      ? defaultType
      : yaya.bookingTypes[0],
    startDate: "",
    startTime: "09:00",
    endTime: "13:00",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const errors = submitted
    ? validateBookingDraft(draft, yaya, today || localISODate())
    : {};
  const set = (patch: Partial<BookingDraft>) =>
    setDraft((d) => ({ ...d, ...patch }));

  const price = priceForBookingType(yaya, draft.type);
  const estimate =
    draft.type === "one-time" && draft.startTime && draft.endTime
      ? estimateOneTimeCost(yaya, draft.startTime, draft.endTime)
      : undefined;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (
      Object.keys(validateBookingDraft(draft, yaya, localISODate())).length > 0
    )
      return;
    const request = createBookingRequest(draft, yaya.id, {
      id: crypto.randomUUID(),
      now: new Date().toISOString(),
    });
    repository.addBooking(request);
    router.push(`/bookings?new=${request.id}`);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-6 pb-32">
      <section className="space-y-2">
        <h2 className="mb-3 text-xl font-bold">Type of care</h2>
        {yaya.bookingTypes.map((t) => {
          const p = priceForBookingType(yaya, t);
          return (
            <label
              key={t}
              className={cx(
                "bg-card has-focus-visible:outline-brand-600 flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border p-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2",
                draft.type === t
                  ? "border-brand-500 bg-brand-100"
                  : "border-line",
              )}
            >
              <input
                type="radio"
                name="type"
                className="accent-brand-600 size-4"
                checked={draft.type === t}
                onChange={() => set({ type: t })}
              />
              <span className="flex-1">
                <span className="block text-sm font-semibold">
                  {BOOKING_TYPE_LABEL[t]}
                </span>
                <span className="text-ink-soft block text-xs">
                  {BOOKING_TYPE_HINT[t]}
                </span>
              </span>
              {p && (
                <span className="text-sm font-bold">
                  {formatPeso(p.amount)}
                  <span className="text-ink-soft text-xs font-medium">
                    {RATE_TYPE_LABEL[p.rateType]}
                  </span>
                </span>
              )}
            </label>
          );
        })}
        {errors.type && (
          <p className="text-heart text-xs font-medium">{errors.type}</p>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">
          {draft.type === "one-time" ? "Pick a day" : "Pick a start day"}
        </h2>
        <DayPicker
          today={today}
          value={draft.startDate}
          onChange={(startDate) => set({ startDate })}
        />
        <Field label="Or choose another date" error={errors.startDate}>
          <Input
            type="date"
            min={today || undefined}
            value={draft.startDate}
            onChange={(e) => set({ startDate: e.target.value })}
          />
        </Field>
        {draft.type === "one-time" && (
          <div className="grid grid-cols-2 gap-3">
            <Field label="From" error={errors.startTime}>
              <Input
                type="time"
                value={draft.startTime}
                onChange={(e) => set({ startTime: e.target.value })}
              />
            </Field>
            <Field label="To" error={errors.endTime}>
              <Input
                type="time"
                value={draft.endTime}
                onChange={(e) => set({ endTime: e.target.value })}
              />
            </Field>
          </div>
        )}
        <Field
          label="Notes for the yaya"
          error={errors.notes}
          hint={`${draft.notes.length}/${MAX_NOTES_LENGTH}`}
        >
          <Textarea
            value={draft.notes}
            onChange={(e) => set({ notes: e.target.value })}
            placeholder="e.g. 2 kids, nap at 1pm, please bring a valid ID on the first day"
          />
        </Field>
      </section>

      <Card className="text-sm leading-5">
        <div className="text-ink-soft flex justify-between py-1">
          <span>Rate</span>
          <span>
            {price
              ? `${formatPeso(price.amount)}${RATE_TYPE_LABEL[price.rateType]}`
              : "Ask the yaya"}
          </span>
        </div>
        <div className="border-line mt-2 flex justify-between border-t pt-3 text-base font-bold">
          <span>{estimate !== undefined ? "Estimated total" : "Total"}</span>
          <span>
            {estimate !== undefined ? formatPeso(estimate) : "Set with yaya"}
          </span>
        </div>
        <p className="text-ink-soft mt-2 text-xs">
          No payment yet. You&apos;ll pay once the yaya accepts.
        </p>
      </Card>

      <div className="frame bg-card shadow-sheet fixed inset-x-0 bottom-0 z-30 px-4 pt-4 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:rounded-t-3xl">
        <Button type="submit" className="w-full">
          Send booking request
        </Button>
      </div>
    </form>
  );
}

/** The next 8 days as tap targets; the date input below covers anything further out. */
function DayPicker({
  today,
  value,
  onChange,
}: {
  today: string;
  value: string;
  onChange: (iso: string) => void;
}) {
  if (!today) return null;
  const start = new Date(`${today}T00:00:00`);
  const days = Array.from({ length: 8 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
  return (
    <div
      role="group"
      aria-label="Next 8 days"
      className="grid grid-cols-4 gap-2"
    >
      {days.map((d) => {
        const iso = localISODate(d);
        const active = value === iso;
        return (
          <button
            key={iso}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(iso)}
            className={cx(
              "focus-visible:outline-brand-600 flex min-h-16 flex-col items-center justify-center rounded-2xl border text-xs focus-visible:outline-2 focus-visible:outline-offset-2",
              active
                ? "border-brand-500 bg-brand-500 text-on-brand"
                : "border-line bg-card text-ink-soft",
            )}
          >
            {d.toLocaleDateString("en-PH", { weekday: "short" })}
            <b
              className={cx(
                "text-xl leading-[26px]",
                active ? "text-on-brand" : "text-ink",
              )}
            >
              {d.getDate()}
            </b>
          </button>
        );
      })}
    </div>
  );
}
