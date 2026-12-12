"use client";

import { Heart, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { Button, Chip, Select } from "@/components/ui";
import { YayaCard } from "@/components/yaya";
import { repository, useFavoriteIds } from "@/data/hooks";
import {
  countActiveFilters,
  filtersFromSearchParams,
  filtersToSearchParams,
  filterYayas,
  type YayaFilters,
  type YayaSort,
} from "@/domain/filterYayas";
import { RATE_TYPE_NAME } from "@/domain/labels";
import { CEBU_AREAS, RATE_TYPES, type CebuArea } from "@/domain/types";
import { FilterSheet } from "./FilterSheet";

const SORT_LABEL: Record<YayaSort, string> = {
  "top-rated": "Top rated",
  experience: "Most experienced",
  "price-low": "Lowest price",
};

export function FindYayas() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const favoriteIds = useFavoriteIds();
  const [sheetOpen, setSheetOpen] = useState(false);

  const filters = useMemo(
    () => filtersFromSearchParams(new URLSearchParams(searchParams.toString())),
    [searchParams],
  );
  const [query, setQuery] = useState(filters.query ?? "");

  const update = useCallback(
    (next: YayaFilters) => {
      const qs = filtersToSearchParams(next).toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router],
  );

  const results = filterYayas(repository.listYayas(), filters, favoriteIds);
  const activeCount = countActiveFilters(filters);

  return (
    <div className="px-4">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          update({ ...filters, query });
        }}
        className="border-line bg-card focus-within:outline-brand-600 flex min-h-14 items-center gap-2 rounded-full border px-4 focus-within:outline-2 focus-within:outline-offset-2 lg:max-w-2xl"
      >
        <Search className="text-ink-soft size-5" aria-hidden />
        <label className="flex-1">
          <span className="sr-only">Search yayas</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onBlur={() =>
              query !== (filters.query ?? "") && update({ ...filters, query })
            }
            placeholder="Barangay, name or skill"
            className="text-ink placeholder:text-ink-soft w-full bg-transparent text-base focus:outline-none"
          />
        </label>
      </form>

      <div className="border-control bg-card mt-3 flex min-h-12 items-center gap-2 rounded-2xl border px-4 lg:max-w-sm">
        <MapPin className="text-accent size-4.5" aria-hidden />
        <label className="flex-1">
          <span className="sr-only">Area</span>
          <select
            value={filters.area ?? ""}
            onChange={(e) =>
              update({
                ...filters,
                area: (e.target.value || undefined) as CebuArea | undefined,
              })
            }
            className="text-ink w-full bg-transparent text-base font-medium focus:outline-none"
          >
            <option value="">All of Cebu</option>
            {CEBU_AREAS.map((a) => (
              <option key={a} value={a}>
                {a}, Cebu
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 py-1">
        <Chip active={activeCount > 0} onClick={() => setSheetOpen(true)}>
          <SlidersHorizontal className="size-3.5" aria-hidden />
          Filters{activeCount > 0 && ` (${activeCount})`}
        </Chip>
        {RATE_TYPES.map((t) => (
          <Chip
            key={t}
            active={filters.rateType === t}
            onClick={() =>
              update({
                ...filters,
                rateType: filters.rateType === t ? undefined : t,
                maxRate: undefined,
              })
            }
          >
            {RATE_TYPE_NAME[t]}
          </Chip>
        ))}
        <Chip
          active={filters.favoritesOnly}
          onClick={() =>
            update({
              ...filters,
              favoritesOnly: !filters.favoritesOnly || undefined,
            })
          }
        >
          <Heart className="size-3.5" aria-hidden /> Favorites
        </Chip>
      </div>

      <div className="mt-3 mb-3 flex items-center justify-between">
        <p className="text-ink-soft text-sm" aria-live="polite">
          <span className="text-ink font-bold">{results.length}</span>{" "}
          {results.length === 1 ? "yaya" : "yayas"} found
        </p>
        <label className="text-ink-soft flex items-center gap-2 text-xs">
          Sort
          <Select
            value={filters.sort ?? "top-rated"}
            onChange={(e) =>
              update({ ...filters, sort: e.target.value as YayaSort })
            }
            className="min-h-10 w-auto rounded-full py-1.5 pr-3 pl-3 text-sm"
          >
            {Object.entries(SORT_LABEL).map(([value, label]) => (
              <option
                key={value}
                value={value}
                disabled={value === "price-low" && !filters.rateType}
              >
                {label}
                {value === "price-low" && !filters.rateType
                  ? " (pick a rate type)"
                  : ""}
              </option>
            ))}
          </Select>
        </label>
      </div>

      {results.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {results.map((y) => (
            <li key={y.id}>
              <YayaCard yaya={y} prefer={filters.rateType} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="bg-card border-line rounded-3xl border p-8 text-center">
          <p className="font-semibold">No yayas match yet</p>
          <p className="text-ink-soft mt-1 text-sm">
            {filters.favoritesOnly && favoriteIds.length === 0
              ? "Tap the ♥ on a yaya to save them here."
              : "Try removing a filter or searching a nearby area."}
          </p>
          <Button
            variant="soft"
            className="mt-4"
            onClick={() => {
              setQuery("");
              update({});
            }}
          >
            Clear all filters
          </Button>
        </div>
      )}

      <FilterSheet
        open={sheetOpen}
        initial={filters}
        onClose={() => setSheetOpen(false)}
        onApply={(f) => {
          update({ ...f, query: filters.query, sort: filters.sort });
          setSheetOpen(false);
        }}
      />
    </div>
  );
}
