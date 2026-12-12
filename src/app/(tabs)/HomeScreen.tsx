"use client";

import {
  Bell,
  CalendarPlus,
  ChevronRight,
  Heart,
  MapPin,
  Search,
  ShieldCheck,
  Star,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Logo } from "@/components/Logo";
import { Card, SectionTitle } from "@/components/ui";
import { YayaTile } from "@/components/yaya";
import { repository, useFamilyProfile, useWelcomeSeen } from "@/data/hooks";
import {
  filterYayas,
  filtersToSearchParams,
  type YayaFilters,
} from "@/domain/filterYayas";
import { TRUST_BADGE_LABEL } from "@/domain/labels";
import { TRUST_BADGES } from "@/domain/types";

const findHref = (filters: YayaFilters) => {
  const qs = filtersToSearchParams(filters).toString();
  return qs ? `/yayas?${qs}` : "/yayas";
};

export function HomeScreen() {
  const router = useRouter();
  const welcomeSeen = useWelcomeSeen();
  const profile = useFamilyProfile();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (welcomeSeen === false) router.replace("/welcome");
  }, [welcomeSeen, router]);

  const topRated = filterYayas(repository.listYayas(), {}).slice(0, 6);

  const quickActions = [
    {
      label: "Near me",
      icon: MapPin,
      href: findHref({ area: profile?.area ?? "Lahug" }),
    },
    {
      label: "Book now",
      icon: CalendarPlus,
      href: findHref({ bookingType: profile?.preferredBookingType }),
    },
    { label: "Top rated", icon: Star, href: findHref({ sort: "top-rated" }) },
    {
      label: "Favorites",
      icon: Heart,
      href: findHref({ favoritesOnly: true }),
    },
  ];

  const search = (e: FormEvent) => {
    e.preventDefault();
    router.push(findHref({ query }));
  };

  return (
    <main className="px-5 pt-5">
      <header className="flex items-center justify-between">
        <Logo />
        <Link
          href="/bookings"
          aria-label="Notifications"
          className="bg-card relative grid size-10 place-items-center rounded-full shadow-sm"
        >
          <Bell className="text-ink size-5" />
          <span className="absolute top-2 right-2.5 size-2 rounded-full bg-[#e8833a]" />
        </Link>
      </header>

      <section className="bg-brand-100 relative mt-5 overflow-hidden rounded-3xl p-5">
        <h1 className="text-ink text-2xl font-extrabold">
          {profile ? `Hi, ${profile.parentName}!` : "Hi there!"}{" "}
          <span aria-hidden>👋</span>
        </h1>
        <p className="text-brand-700 mt-1 max-w-[60%] text-sm font-medium">
          Find a trusted yaya for your little one
        </p>
        <HeroArt className="absolute -right-2 -bottom-2 h-32" />
        {profile === null && (
          <Link
            href="/onboarding"
            className="bg-card text-brand-700 relative mt-4 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm"
          >
            Set up family profile <ChevronRight className="size-3.5" />
          </Link>
        )}
      </section>

      <Card className="relative mt-4">
        <h2 className="mb-3 text-sm font-bold">Find a yaya</h2>
        <form onSubmit={search} role="search">
          <label className="bg-mist flex items-center gap-2 rounded-2xl px-4 py-3">
            <span className="sr-only">Search yayas</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by area, name or skill…"
              className="placeholder:text-ink-faint flex-1 bg-transparent text-sm focus:outline-none"
            />
            <button type="submit" aria-label="Search">
              <Search className="text-ink-soft size-4.5" />
            </button>
          </label>
        </form>
        <ul className="mt-4 grid grid-cols-4 gap-2">
          {quickActions.map(({ label, icon: Icon, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="text-ink-soft flex flex-col items-center gap-1.5 text-[11px] font-medium"
              >
                <span className="border-line bg-card text-brand-600 grid size-12 place-items-center rounded-2xl border">
                  <Icon className="size-5" aria-hidden />
                </span>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Card>

      <section className="mt-6">
        <SectionTitle
          action={
            <Link
              href="/yayas"
              className="text-brand-600 text-xs font-semibold"
            >
              See all
            </Link>
          }
        >
          Top Rated Yayas
        </SectionTitle>
        <div className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2">
          {topRated.map((y) => (
            <YayaTile key={y.id} yaya={y} />
          ))}
        </div>
      </section>

      <details className="group bg-card mt-4 mb-4 rounded-3xl p-4 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center gap-3">
          <span className="bg-brand-100 text-brand-600 grid size-11 shrink-0 place-items-center rounded-2xl">
            <ShieldCheck className="size-5" aria-hidden />
          </span>
          <span className="flex-1">
            <span className="block text-sm font-bold">
              Safety you can trust
            </span>
            <span className="text-ink-soft block text-xs">
              See which checks each yaya has passed
            </span>
          </span>
          <ChevronRight className="text-ink-faint size-4 transition-transform group-open:rotate-90" />
        </summary>
        <ul className="text-ink-soft mt-3 space-y-1.5 pl-14 text-xs">
          {TRUST_BADGES.map((b) => (
            <li key={b}>• {TRUST_BADGE_LABEL[b]}</li>
          ))}
          <li className="text-ink-faint pt-1">
            Badges in this preview are sample data. Real document checks are
            coming soon.
          </li>
        </ul>
      </details>
    </main>
  );
}

function HeroArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 130" aria-hidden className={className}>
      <circle cx="110" cy="80" r="60" fill="#b8f2fd" />
      <path d="M60 130c4-34 22-52 46-52s42 18 46 52z" fill="#0091c1" />
      <circle cx="106" cy="52" r="20" fill="#c68642" />
      <path
        d="M86 50c0-16 10-24 20-24s22 8 22 24c-6-8-14-10-22-10s-14 2-20 10z"
        fill="#2b2118"
      />
      <path d="M40 112c2-16 10-24 22-24s20 8 22 24z" fill="#f4c95d" />
      <circle cx="62" cy="74" r="13" fill="#d1a074" />
      <circle cx="58" cy="73" r="1.8" fill="#2a211c" />
      <circle cx="66" cy="73" r="1.8" fill="#2a211c" />
      <path
        d="M58 79q4 3 8 0"
        stroke="#2a211c"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="100" cy="51" r="2" fill="#2a211c" />
      <circle cx="112" cy="51" r="2" fill="#2a211c" />
      <path
        d="M100 59q6 4 12 0"
        stroke="#2a211c"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
