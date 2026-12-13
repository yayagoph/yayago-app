"use client";

import {
  BadgeCheck,
  Languages,
  MapPin,
  MessageCircle,
  Share2,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AvailabilityGrid } from "@/components/AvailabilityGrid";
import { PageHeader } from "@/components/PageHeader";
import { Button, ButtonLink, Card, SectionTitle, Tag } from "@/components/ui";
import {
  FavoriteButton,
  isVerified,
  Rating,
  TrustBadgeList,
  YayaAvatar,
} from "@/components/yaya";
import { useBookings } from "@/data/hooks";
import {
  BOOKING_TYPE_LABEL,
  formatPeso,
  RATE_TYPE_LABEL,
  RATE_TYPE_NAME,
} from "@/domain/labels";
import { RATE_TYPES, type Yaya } from "@/domain/types";

export function YayaProfile({ yaya }: { yaya: Yaya }) {
  const bookings = useBookings();
  const hasRequested = bookings?.some((b) => b.yayaId === yaya.id) ?? false;
  const [chatHint, setChatHint] = useState(false);
  const firstName = yaya.name.split(" ")[0];
  const headlineRate = RATE_TYPES.find((t) => yaya.rates[t] !== undefined);

  const share = async () => {
    const data = { title: `${yaya.name} on Yayago`, url: window.location.href };
    if (navigator.share) await navigator.share(data).catch(() => {});
    else await navigator.clipboard?.writeText(data.url);
  };

  return (
    <main className="pb-32">
      <PageHeader
        title="Profile"
        fallbackHref="/yayas"
        action={
          <>
            <button
              type="button"
              onClick={share}
              aria-label="Share profile"
              className="border-line bg-card text-ink grid size-11 place-items-center rounded-full border"
            >
              <Share2 className="size-4" aria-hidden />
            </button>
            <FavoriteButton yayaId={yaya.id} />
          </>
        }
      />

      <div className="flex flex-col items-center gap-2 px-4 pt-4 pb-6 text-center">
        <YayaAvatar
          yaya={yaya}
          size={96}
          className="bg-brand-500 size-24 rounded-full"
        />
        <h1 className="mt-2 flex items-center gap-1.5 text-[28px] leading-[34px] font-bold">
          {yaya.name}
          {isVerified(yaya) && (
            <BadgeCheck className="text-accent size-6" aria-label="Verified" />
          )}
        </h1>
        <p className="text-ink-soft inline-flex items-center gap-1 text-sm">
          <MapPin className="size-4" aria-hidden /> {yaya.area}, Cebu
        </p>
        <Rating yaya={yaya} />
        <div className="mt-1 flex justify-center [&_ul]:justify-center">
          <TrustBadgeList badges={yaya.badges} />
        </div>
      </div>

      <div className="space-y-4 px-4">
        <dl className="bg-card border-line divide-line grid grid-cols-3 divide-x rounded-3xl border text-center">
          <Stat value={`${yaya.yearsExperience} yrs`} label="Experience" />
          <Stat value={String(yaya.age)} label="Age" />
          <Stat value={String(yaya.reviewCount)} label="Reviews" />
        </dl>

        <section className="pt-2">
          <h2 className="mb-2 text-xl font-bold">About {firstName}</h2>
          <p className="text-ink-soft text-base leading-6">{yaya.bio}</p>
        </section>

        {hasRequested ? (
          <ButtonLink
            href={`/messages/${yaya.id}`}
            variant="secondary"
            className="w-full"
          >
            <MessageCircle className="size-4" aria-hidden /> Message {firstName}
          </ButtonLink>
        ) : (
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => setChatHint(true)}
          >
            <MessageCircle className="size-4" aria-hidden /> Message {firstName}
          </Button>
        )}
        {chatHint && !hasRequested && (
          <p role="status" className="text-ink-soft -mt-1 text-center text-sm">
            Chat opens once you send {firstName} a booking request.{" "}
            <Link
              href={`/yayas/${yaya.id}/book`}
              className="text-brand-600 font-semibold underline"
            >
              Request now
            </Link>
          </p>
        )}

        <Card>
          <SectionTitle>Rates & care types</SectionTitle>
          <ul className="space-y-2">
            {RATE_TYPES.filter((t) => yaya.rates[t] !== undefined).map((t) => (
              <li key={t} className="flex justify-between text-base">
                <span className="text-ink-soft">{RATE_TYPE_NAME[t]}</span>
                <span className="font-bold">
                  {formatPeso(yaya.rates[t]!)}
                  <span className="text-ink-soft text-sm font-medium">
                    {RATE_TYPE_LABEL[t]}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {yaya.bookingTypes.map((t) => (
              <Tag key={t} className="bg-brand-100 text-ink">
                {BOOKING_TYPE_LABEL[t]}
              </Tag>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle>Skills</SectionTitle>
          <div className="flex flex-wrap gap-1.5">
            {yaya.skills.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
          <p className="text-ink-soft mt-3 inline-flex items-center gap-1.5 text-sm">
            <Languages className="size-4" aria-hidden /> Speaks{" "}
            {yaya.languages.join(", ")}
          </p>
        </Card>

        <Card>
          <SectionTitle>Availability</SectionTitle>
          <AvailabilityGrid days={yaya.availableDays} hours={yaya.hours} />
        </Card>
      </div>

      <div className="frame bg-card shadow-sheet fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-4 px-4 pt-4 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:rounded-t-3xl">
        {headlineRate && (
          <p className="text-xl font-bold">
            {formatPeso(yaya.rates[headlineRate]!)}
            <span className="text-ink-soft text-sm font-medium">
              {RATE_TYPE_LABEL[headlineRate]}
            </span>
          </p>
        )}
        <ButtonLink href={`/yayas/${yaya.id}/book`}>
          Book {firstName}
        </ButtonLink>
      </div>
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse items-center px-2 py-4">
      <dt className="text-ink-soft text-xs">{label}</dt>
      <dd className="text-xl leading-[26px] font-bold">{value}</dd>
    </div>
  );
}
