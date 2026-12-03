import {
  BOOKING_TYPES,
  CEBU_AREAS,
  LANGUAGES,
  RATE_TYPES,
  SKILLS,
  TRUST_BADGES,
  WEEKDAYS,
  type BookingType,
  type CebuArea,
  type Language,
  type RateType,
  type Skill,
  type TrustBadge,
  type Weekday,
  type Yaya,
} from "./types";

export const SORT_OPTIONS = ["top-rated", "experience", "price-low"] as const;
export type YayaSort = (typeof SORT_OPTIONS)[number];

export interface YayaFilters {
  query?: string;
  area?: CebuArea;
  /** Only yayas who offer this rate type. Also selects which rate `maxRate` and price sort use. */
  rateType?: RateType;
  maxRate?: number;
  minExperience?: number;
  /** Yaya must be available on every listed day. */
  days?: Weekday[];
  /** Yaya must speak at least one listed language. */
  languages?: Language[];
  /** Yaya must hold every listed badge. */
  badges?: TrustBadge[];
  /** Yaya must have every listed skill. */
  skills?: Skill[];
  bookingType?: BookingType;
  favoritesOnly?: boolean;
  sort?: YayaSort;
}

export function filterYayas(
  yayas: readonly Yaya[],
  filters: YayaFilters,
  favoriteIds: readonly string[] = [],
): Yaya[] {
  const query = filters.query?.trim().toLowerCase();
  const { rateType } = filters;

  const matches = yayas.filter((y) => {
    if (query) {
      const haystack = [y.name, y.area, y.bio, ...y.skills]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (filters.area && y.area !== filters.area) return false;
    if (rateType) {
      const rate = y.rates[rateType];
      if (rate === undefined) return false;
      if (filters.maxRate !== undefined && rate > filters.maxRate) return false;
    }
    if (
      filters.minExperience !== undefined &&
      y.yearsExperience < filters.minExperience
    )
      return false;
    if (filters.days?.some((d) => !y.availableDays.includes(d))) return false;
    if (
      filters.languages?.length &&
      !filters.languages.some((l) => y.languages.includes(l))
    )
      return false;
    if (filters.badges?.some((b) => !y.badges.includes(b))) return false;
    if (filters.skills?.some((s) => !y.skills.includes(s))) return false;
    if (filters.bookingType && !y.bookingTypes.includes(filters.bookingType))
      return false;
    if (filters.favoritesOnly && !favoriteIds.includes(y.id)) return false;
    return true;
  });

  return matches.sort(comparator(filters.sort ?? "top-rated", rateType));
}

function comparator(sort: YayaSort, rateType: RateType | undefined) {
  const byRating = (a: Yaya, b: Yaya) =>
    b.rating - a.rating || b.reviewCount - a.reviewCount;
  switch (sort) {
    case "experience":
      return (a: Yaya, b: Yaya) =>
        b.yearsExperience - a.yearsExperience || byRating(a, b);
    case "price-low":
      if (!rateType) return byRating;
      return (a: Yaya, b: Yaya) =>
        (a.rates[rateType] ?? Infinity) - (b.rates[rateType] ?? Infinity) ||
        byRating(a, b);
    case "top-rated":
      return byRating;
  }
}

/** Number of filters set from the filter sheet (search text and sort are not counted). */
export function countActiveFilters(f: YayaFilters): number {
  return [
    f.area,
    f.rateType,
    f.maxRate,
    f.minExperience,
    f.days?.length,
    f.languages?.length,
    f.badges?.length,
    f.skills?.length,
    f.bookingType,
    f.favoritesOnly,
  ].filter(Boolean).length;
}

function oneOf<T extends string>(
  allowed: readonly T[],
  value: string | null,
): T | undefined {
  return value !== null && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : undefined;
}

function listOf<T extends string>(
  allowed: readonly T[],
  value: string | null,
): T[] {
  if (!value) return [];
  return value
    .split(",")
    .filter((v): v is T => (allowed as readonly string[]).includes(v));
}

function positiveNumber(value: string | null): number | undefined {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

export function filtersFromSearchParams(params: URLSearchParams): YayaFilters {
  return {
    query: params.get("q") ?? undefined,
    area: oneOf(CEBU_AREAS, params.get("area")),
    rateType: oneOf(RATE_TYPES, params.get("rate")),
    maxRate: positiveNumber(params.get("max")),
    minExperience: positiveNumber(params.get("exp")),
    days: listOf(WEEKDAYS, params.get("days")),
    languages: listOf(LANGUAGES, params.get("lang")),
    badges: listOf(TRUST_BADGES, params.get("badges")),
    skills: listOf(SKILLS, params.get("skills")),
    bookingType: oneOf(BOOKING_TYPES, params.get("type")),
    favoritesOnly: params.get("fav") === "1" || undefined,
    sort: oneOf(SORT_OPTIONS, params.get("sort")),
  };
}

export function filtersToSearchParams(f: YayaFilters): URLSearchParams {
  const params = new URLSearchParams();
  const set = (key: string, value: string | number | undefined) => {
    if (value !== undefined && value !== "") params.set(key, String(value));
  };
  set("q", f.query?.trim());
  set("area", f.area);
  set("rate", f.rateType);
  set("max", f.maxRate);
  set("exp", f.minExperience);
  set("days", f.days?.join(","));
  set("lang", f.languages?.join(","));
  set("badges", f.badges?.join(","));
  set("skills", f.skills?.join(","));
  set("type", f.bookingType);
  if (f.favoritesOnly) params.set("fav", "1");
  if (f.sort && f.sort !== "top-rated") params.set("sort", f.sort);
  return params;
}
