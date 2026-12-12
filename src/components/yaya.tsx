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
import { cx, Tag } from "./ui";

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
      <span className="text-ink font-semibold">{yaya.rating.toFixed(1)}</span>
      <span>({yaya.reviewCount})</span>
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
      <span className="text-ink-faint text-xs font-medium">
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
        "bg-card/90 grid size-9 place-items-center rounded-full shadow-sm transition-colors",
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
          className="bg-brand-100 text-brand-700 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold"
        >
          {b === "valid-id" || b === "nbi-clearance" ? (
            <BadgeCheck className="size-4" aria-hidden />
          ) : (
            <ShieldCheck className="size-4" aria-hidden />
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

/** Horizontal list row, as in the "Find Babysitters" mockup. */
export function YayaCard({ yaya, prefer }: { yaya: Yaya; prefer?: RateType }) {
  return (
    <Link
      href={`/yayas/${yaya.id}`}
      className="bg-card relative flex gap-3 rounded-3xl p-3 shadow-sm transition-shadow hover:shadow-md"
    >
      <YayaAvatar
        yaya={yaya}
        size={104}
        className="size-26 shrink-0 rounded-2xl"
      />
      <div className="min-w-0 flex-1 py-0.5">
        <div className="flex items-center gap-1 pr-9">
          <h3 className="text-ink truncate text-sm font-bold">{yaya.name}</h3>
          {isVerified(yaya) && (
            <BadgeCheck
              className="text-accent size-4 shrink-0"
              aria-label="Verified"
            />
          )}
        </div>
        <div className="text-ink-soft mt-0.5 flex items-center gap-1.5 text-xs">
          <Rating yaya={yaya} />
          <span aria-hidden>·</span>
          <span>{yaya.yearsExperience} yrs exp</span>
        </div>
        <div className="mt-1 flex items-center gap-2 text-sm">
          <RateText yaya={yaya} prefer={prefer} />
          <span className="text-accent inline-flex items-center gap-0.5 text-xs">
            <MapPin className="size-3.5" aria-hidden />
            {yaya.area}
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {yaya.skills.slice(0, 3).map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </div>
      <FavoriteButton yayaId={yaya.id} className="absolute top-3 right-3" />
    </Link>
  );
}

/** Vertical tile for the home "Top Rated" carousel. */
export function YayaTile({ yaya }: { yaya: Yaya }) {
  return (
    <Link
      href={`/yayas/${yaya.id}`}
      className="bg-card relative w-36 shrink-0 snap-start rounded-3xl p-2 shadow-sm"
    >
      <YayaAvatar
        yaya={yaya}
        size={128}
        className="aspect-square w-full rounded-2xl"
      />
      <FavoriteButton
        yayaId={yaya.id}
        className="absolute top-3.5 right-3.5 size-8"
      />
      <div className="px-1 pt-2 pb-1">
        <h3 className="text-ink truncate text-sm font-bold">{yaya.name}</h3>
        <Rating yaya={yaya} />
        <RateText yaya={yaya} className="mt-0.5 block text-sm" />
        <span className="text-accent mt-0.5 inline-flex items-center gap-0.5 text-xs">
          <MapPin className="size-3.5" aria-hidden />
          {yaya.area}
        </span>
      </div>
    </Link>
  );
}
