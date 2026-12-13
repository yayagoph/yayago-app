"use client";

import { BadgeCheck, Heart, MapPin, ShieldCheck, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { repository, useFavoriteIds } from "@/data/hooks";
import {
  formatPeso,
  RATE_TYPE_LABEL,
  TRUST_BADGE_LABEL,
} from "@/domain/labels";
import {
  RATE_TYPES,
  type RateType,
  type TrustBadge,
  type Yaya,
} from "@/domain/types";
import { cx } from "./ui";

export function Rating({
  yaya,
  className,
}: {
  yaya: Yaya;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "text-ink-soft inline-flex items-center gap-1 text-xs",
        className,
      )}
    >
      <Star className="fill-star text-star size-3.5" aria-hidden />
      <span className="text-ink font-bold">{yaya.rating.toFixed(1)}</span>
      <span>· {yaya.reviewCount} reviews</span>
    </span>
  );
}

/** The rate to headline on a card: the chosen rate type if offered, otherwise the first offered. */
export function primaryRate(yaya: Yaya, prefer?: RateType) {
  const type =
    prefer && yaya.rates[prefer] !== undefined
      ? prefer
      : RATE_TYPES.find((t) => yaya.rates[t] !== undefined);
  return type ? { type, amount: yaya.rates[type]! } : undefined;
}

export function RateText({
  yaya,
  prefer,
  className,
}: {
  yaya: Yaya;
  prefer?: RateType;
  className?: string;
}) {
  const rate = primaryRate(yaya, prefer);
  if (!rate) return null;
  return (
    <span className={cx("text-ink font-bold", className)}>
      {formatPeso(rate.amount)}
      <span className="text-ink-soft text-sm font-medium">
        {RATE_TYPE_LABEL[rate.type]}
      </span>
    </span>
  );
}

export function FavoriteButton({
  yayaId,
  className,
}: {
  yayaId: string;
  className?: string;
}) {
  const favorites = useFavoriteIds();
  const active = favorites.includes(yayaId);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        repository.toggleFavorite(yayaId);
      }}
      className={cx(
        "bg-card border-line grid size-11 place-items-center rounded-full border transition-colors",
        active ? "text-heart" : "text-ink-faint hover:text-heart",
        className,
      )}
    >
      <Heart className={cx("size-4.5", active && "fill-heart")} />
    </button>
  );
}

const STRONG_BADGES: TrustBadge[] = ["valid-id", "nbi-clearance"];

/** "Verified" = valid ID + NBI clearance, the two checks parents ask about first. */
export function isVerified(yaya: Yaya) {
  return STRONG_BADGES.every((b) => yaya.badges.includes(b));
}

export function TrustBadgeList({ badges }: { badges: TrustBadge[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {badges.map((b) => (
        <li
          key={b}
          className="bg-brand-100 text-ink inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold"
        >
          {b === "valid-id" || b === "nbi-clearance" ? (
            <BadgeCheck className="text-brand-600 size-3.5" aria-hidden />
          ) : (
            <ShieldCheck className="text-brand-600 size-3.5" aria-hidden />
          )}
          {TRUST_BADGE_LABEL[b]}
        </li>
      ))}
    </ul>
  );
}

export function YayaAvatar({
  yaya,
  size,
  className,
}: {
  yaya: Yaya;
  size: number;
  className?: string;
}) {
  return (
    <Image
      src={yaya.avatar}
      alt={`Illustrated avatar of ${yaya.name}`}
      width={size}
      height={size}
      className={cx("object-cover", className)}
      unoptimized
    />
  );
}

/**
 * Yaya card from the design system: avatar, name, area and rating, badges, then
 * price and a View action. The name link stretches over the card, so the
 * favorite button stays a separate control (no button inside a link).
 */
export function YayaCard({ yaya, prefer }: { yaya: Yaya; prefer?: RateType }) {
  return (
    <article className="bg-card border-line hover:shadow-card relative flex flex-col gap-3 rounded-3xl border p-4 transition-shadow">
      <div className="flex items-center gap-3 pr-10">
        <YayaAvatar
          yaya={yaya}
          size={56}
          className="bg-brand-100 size-14 shrink-0 rounded-full"
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-ink flex items-center gap-1 text-lg leading-6 font-bold">
            <Link
              href={`/yayas/${yaya.id}`}
              className="focus-visible:after:outline-brand-600 truncate after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2"
            >
              {yaya.name}
            </Link>
            {isVerified(yaya) && (
              <BadgeCheck
                className="text-accent size-4 shrink-0"
                aria-label="Verified"
              />
            )}
          </h3>
          <p className="text-ink-soft flex items-center gap-1 text-sm">
            <MapPin className="size-3.5 shrink-0" aria-hidden />
            {yaya.area} · {yaya.yearsExperience} yrs
          </p>
        </div>
      </div>
      <Rating yaya={yaya} />
      {yaya.badges.length > 0 && (
        <TrustBadgeList badges={yaya.badges.slice(0, 2)} />
      )}
      <div className="border-line flex items-center justify-between border-t pt-3">
        <RateText yaya={yaya} prefer={prefer} className="text-xl" />
        <span
          aria-hidden
          className="bg-brand-500 text-on-brand rounded-2xl px-4 py-2 text-sm font-semibold"
        >
          View
        </span>
      </div>
      <FavoriteButton
        yayaId={yaya.id}
        className="absolute top-3 right-3 z-10"
      />
    </article>
  );
}
