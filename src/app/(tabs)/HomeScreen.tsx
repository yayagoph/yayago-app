"use client";

import { Bell, ChevronRight, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Logo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Chip, SectionTitle } from "@/components/ui";
import { YayaCard } from "@/components/yaya";
import { repository, useFamilyProfile, useWelcomeSeen } from "@/data/hooks";
import {
  filterYayas,
  filtersToSearchParams,
  type YayaFilters,
} from "@/domain/filterYayas";
import { useGreeting } from "@/lib/today";

const findHref = (filters: YayaFilters) => {
  const qs = filtersToSearchParams(filters).toString();
  return qs ? `/yayas?${qs}` : "/yayas";
};

const QUICK_FILTERS: { label: string; filters: YayaFilters }[] = [
  { label: "Stay-out", filters: { bookingType: "stay-out" } },
  { label: "Stay-in", filters: { bookingType: "stay-in" } },
  { label: "Weekends", filters: { days: ["Sat", "Sun"] } },
  { label: "One-time", filters: { bookingType: "one-time" } },
  { label: "Favorites", filters: { favoritesOnly: true } },
];

export function HomeScreen() {
  const router = useRouter();
  const welcomeSeen = useWelcomeSeen();
  const profile = useFamilyProfile();
  const greeting = useGreeting();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (welcomeSeen === false) router.replace("/welcome");
  }, [welcomeSeen, router]);

  // "Near you" = the family's area first, then everyone else by rating.
  const area = profile?.area;
  const all = filterYayas(repository.listYayas(), {});
  const nearby = [
    ...all.filter((y) => y.area === area),
    ...all.filter((y) => y.area !== area),
  ].slice(0, 6);

  const search = (e: FormEvent) => {
    e.preventDefault();
    router.push(findHref({ query }));
  };

  return (
    <main className="px-4 pt-4 lg:pt-8">
      <header className="flex items-center justify-between lg:hidden">
        <Logo />
        <div className="flex gap-2">
          <ThemeToggle />
          <Link
            href="/bookings"
            aria-label="Notifications"
            className="border-line bg-card text-ink relative grid size-12 place-items-center rounded-full border"
          >
            <Bell className="size-5" aria-hidden />
          </Link>
        </div>
      </header>

      <div className="mt-4 lg:mt-0">
        <p className="text-ink-soft text-sm">{greeting}</p>
        <h1 className="text-ink text-[28px] leading-[34px] font-bold">
          {profile ? `Hi, ${profile.parentName}` : "Hi there"}
        </h1>
      </div>

      <form
        onSubmit={search}
        role="search"
        className="border-line bg-card text-ink-soft focus-within:outline-brand-600 mt-4 flex min-h-14 items-center gap-2 rounded-full border py-1 pr-2 pl-4 focus-within:outline-2 focus-within:outline-offset-2 lg:max-w-2xl"
      >
        <Search className="size-5 shrink-0" aria-hidden />
        <label htmlFor="home-search" className="sr-only">
          Search yayas
        </label>
        <input
          id="home-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Barangay or yaya name"
          className="text-ink placeholder:text-ink-soft min-w-0 flex-1 bg-transparent text-base focus:outline-none"
        />
        <button
          type="submit"
          className="bg-brand-500 text-on-brand hover:bg-brand-hover min-h-10 rounded-full px-4 text-sm font-semibold"
        >
          Go
        </button>
      </form>

      <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4">
        {QUICK_FILTERS.map(({ label, filters }) => (
          <Chip key={label} onClick={() => router.push(findHref(filters))}>
            {label}
          </Chip>
        ))}
      </div>

      {profile === null && (
        <Link
          href="/onboarding"
          className="bg-brand-100 text-ink mt-6 flex items-center justify-between gap-3 rounded-2xl p-4 text-sm"
        >
          <span>
            <b className="block">Set up your family profile</b>
            Add your kids and an emergency contact before you book.
          </span>
          <ChevronRight className="size-5 shrink-0" aria-hidden />
        </Link>
      )}

      <section className="bg-mango text-indigo relative mt-6 overflow-hidden rounded-3xl p-6">
        <span
          aria-hidden
          className="bg-lilac absolute -top-6 -right-6 size-28 rounded-full"
        />
        <span
          aria-hidden
          className="bg-brand-500 absolute right-10 -bottom-8 size-16 rounded-full"
        />
        <h2 className="relative max-w-[220px] text-xl leading-[26px] font-extrabold lg:max-w-none">
          Every yaya is verified
        </h2>
        <p className="relative mt-1 max-w-[220px] text-sm leading-5 lg:max-w-md">
          ID, NBI and barangay clearances checked before she joins. (Sample
          profiles in this preview.)
        </p>
      </section>

      <section className="mt-6">
        <SectionTitle
          action={
            <Link
              href={area ? findHref({ area }) : "/yayas"}
              className="text-brand-600 text-sm font-semibold"
            >
              See all
            </Link>
          }
        >
          {area ? "Near you" : "Top rated"}
        </SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {nearby.map((y) => (
            <li key={y.id}>
              <YayaCard yaya={y} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
