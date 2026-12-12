"use client";

import {
  ArrowRight,
  CalendarCheck,
  Languages,
  MapPin,
  MessageCircle,
  Share2,
  UserRound,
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
        fallbackHref="/yayas"
        action={
          <div className="flex gap-2">
            <button
              type="button"
              onClick={share}
              aria-label="Share profile"
              className="bg-card text-ink grid size-9 place-items-center rounded-full shadow-sm"
            >
              <Share2 className="size-4" />
            </button>
            <FavoriteButton yayaId={yaya.id} />
          </div>
        }
      />

      <div className="space-y-4 px-5">
        <Card className="flex gap-4">
          <YayaAvatar
            yaya={yaya}
            size={128}
            className="size-32 shrink-0 rounded-2xl"
          />
          <div className="min-w-0 py-1">
            <h1 className="text-xl font-extrabold">{yaya.name}</h1>
            <Rating yaya={yaya} className="mt-1" />
            {headlineRate && (
              <p className="mt-2 text-lg font-extrabold">
                {formatPeso(yaya.rates[headlineRate]!)}
                <span className="text-ink-faint text-sm font-medium">
                  {RATE_TYPE_LABEL[headlineRate]}
                </span>
              </p>
            )}
            <p className="text-accent mt-1 inline-flex items-center gap-1 text-sm font-medium">
              <MapPin className="size-4" aria-hidden /> {yaya.area}, Cebu
            </p>
          </div>
        </Card>

        {isVerified(yaya) && (
          <p className="bg-brand-100 text-brand-700 rounded-2xl px-4 py-2.5 text-xs font-semibold">
            ✓ Verified: valid ID and NBI clearance on file (sample data)
          </p>
        )}

        <div className="grid grid-cols-2 gap-3">
          {hasRequested ? (
            <ButtonLink href={`/messages/${yaya.id}`}>
              <MessageCircle className="size-4" aria-hidden /> Chat
            </ButtonLink>
          ) : (
            <Button onClick={() => setChatHint(true)}>
              <MessageCircle className="size-4" aria-hidden /> Chat
            </Button>
          )}
          <ButtonLink href={`/yayas/${yaya.id}/book`} variant="soft">
            <CalendarCheck className="size-4" aria-hidden /> Book now
          </ButtonLink>
        </div>
        {chatHint && !hasRequested && (
          <p role="status" className="text-ink-soft -mt-1 text-center text-xs">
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
          <SectionTitle>About me</SectionTitle>
          <p className="text-ink-soft text-sm leading-relaxed">{yaya.bio}</p>
          <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
            <Stat
              icon={<CalendarCheck className="size-4" />}
              value={`${yaya.yearsExperience} yrs`}
              label="Experience"
            />
            <Stat
              icon={<UserRound className="size-4" />}
              value={String(yaya.age)}
              label="Age"
            />
            <Stat
              icon={<UserRound className="size-4" />}
              value={yaya.gender}
              label="Gender"
            />
          </dl>
        </Card>

        <Card>
          <SectionTitle>Trust checks</SectionTitle>
          <TrustBadgeList badges={yaya.badges} />
        </Card>

        <Card>
          <SectionTitle>Rates & care types</SectionTitle>
          <ul className="space-y-2">
            {RATE_TYPES.filter((t) => yaya.rates[t] !== undefined).map((t) => (
              <li key={t} className="flex justify-between text-sm">
                <span className="text-ink-soft">{RATE_TYPE_NAME[t]}</span>
                <span className="font-bold">
                  {formatPeso(yaya.rates[t]!)}
                  <span className="text-ink-faint font-medium">
                    {RATE_TYPE_LABEL[t]}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {yaya.bookingTypes.map((t) => (
              <Tag key={t} className="bg-brand-50 text-brand-700">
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

      <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md px-5 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="bg-card flex items-center justify-between rounded-3xl p-3 pl-5 shadow-lg">
          {headlineRate && (
            <p>
              <span className="block text-base font-extrabold">
                {formatPeso(yaya.rates[headlineRate]!)}
                {RATE_TYPE_LABEL[headlineRate]}
              </span>
              <span className="text-ink-faint text-xs">Starting rate</span>
            </p>
          )}
          <ButtonLink href={`/yayas/${yaya.id}/book`} className="px-6">
            Book now <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="bg-mist rounded-2xl px-2 py-3">
      <dt className="sr-only">{label}</dt>
      <dd className="flex flex-col items-center gap-0.5">
        <span className="text-brand-600" aria-hidden>
          {icon}
        </span>
        <span className="text-sm font-bold">{value}</span>
        <span className="text-ink-faint text-[11px]">{label}</span>
      </dd>
    </div>
  );
}
