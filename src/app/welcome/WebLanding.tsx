"use client";

import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui";
import { YayaCard } from "@/components/yaya";
import { repository } from "@/data/hooks";
import { filterYayas, filtersToSearchParams } from "@/domain/filterYayas";
import { CEBU_AREAS, type CebuArea } from "@/domain/types";

const STEPS = [
  {
    n: 1,
    tone: "bg-brand-500",
    title: "Tell us about your family",
    body: "Children's ages, allergies and an emergency contact. Done once.",
  },
  {
    n: 2,
    tone: "bg-mango",
    title: "Compare verified yayas",
    body: "Filter by area, rates, experience, language and clearances.",
  },
  {
    n: 3,
    tone: "bg-lilac",
    title: "Book and chat",
    body: "Send a request. Chat opens once the yaya accepts.",
  },
];

/** Desktop (lg+) landing for /welcome, per the "Web: Landing" mockup. */
export function WebLanding({ onFinish }: { onFinish: (href: string) => void }) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");
  const top = filterYayas(repository.listYayas(), {}).slice(0, 3);

  const search = (e: FormEvent) => {
    e.preventDefault();
    const qs = filtersToSearchParams({
      query: query.trim() || undefined,
      area: (area || undefined) as CebuArea | undefined,
    }).toString();
    onFinish(qs ? `/yayas?${qs}` : "/yayas");
  };

  return (
    <div className="hidden lg:block">
      <header className="border-line bg-surface/90 sticky top-0 z-30 border-b backdrop-blur">
        <div className="mx-auto flex max-w-[75rem] items-center gap-6 px-8 py-3 [&_img]:h-13">
          <Logo />
          <nav
            aria-label="Main"
            className="flex flex-1 gap-1 text-sm font-semibold"
          >
            <button
              type="button"
              onClick={() => onFinish("/yayas")}
              className="bg-brand-100 text-ink rounded-full px-4 py-2.5"
            >
              Find a yaya
            </button>
            <a
              href="#how"
              className="text-ink-soft hover:text-ink rounded-full px-4 py-2.5"
            >
              How it works
            </a>
          </nav>
          <Button variant="secondary" onClick={() => onFinish("/")}>
            Browse first
          </Button>
          <Button onClick={() => onFinish("/onboarding")}>Get started</Button>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-[75rem] grid-cols-[1.1fr_1fr] items-center gap-16 px-8 py-20">
          <div>
            <p className="bg-brand-100 text-ink inline-block rounded-lg px-3 py-1 text-xs font-semibold">
              Now in Cebu City, Mandaue and Lapu-Lapu
            </p>
            <h1 className="mt-5 text-[56px] leading-[60px] font-extrabold tracking-tight">
              Find a yaya you can trust.
            </h1>
            <p className="text-ink-soft mt-5 max-w-xl text-lg leading-7">
              Compare verified yayas by area, experience and rates. Check their
              clearances before you book.
            </p>
            <form
              role="search"
              onSubmit={search}
              className="bg-card border-line mt-8 flex max-w-xl items-center gap-2 rounded-full border p-2 pl-5"
            >
              <Search className="text-ink-soft size-5 shrink-0" aria-hidden />
              <label className="sr-only" htmlFor="landing-q">
                Search yayas
              </label>
              <input
                id="landing-q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Name or skill"
                className="min-w-0 flex-1 bg-transparent py-2 outline-none"
              />
              <label className="sr-only" htmlFor="landing-area">
                Area
              </label>
              <select
                id="landing-area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="border-line text-ink border-l bg-transparent px-3 py-2 text-sm"
              >
                <option value="">Any area</option>
                {CEBU_AREAS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
              <Button type="submit" className="rounded-full">
                Search
              </Button>
            </form>
            <p className="text-ink-soft mt-4 text-sm">
              Sample profiles in this preview.
            </p>
          </div>
          <div aria-hidden className="relative h-[420px]">
            <div className="bg-brand-500 absolute inset-y-0 right-0 left-12 rounded-[40px]" />
            <div className="bg-mango absolute top-10 left-0 size-40 rounded-full" />
            <div className="bg-lilac absolute right-10 bottom-10 size-28 rounded-3xl" />
            <div className="bg-card border-line absolute bottom-16 left-20 w-64 rounded-3xl border p-4">
              <p className="text-ink font-bold">Every yaya is verified</p>
              <p className="text-ink-soft mt-1 text-sm">
                Valid ID, NBI and Barangay clearance badges on every profile.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[75rem] px-8 pb-20">
          <div className="flex items-end justify-between">
            <h2 className="text-[28px] leading-[34px] font-bold">
              Yayas near you
            </h2>
            <button
              type="button"
              onClick={() => onFinish("/yayas")}
              className="text-brand-600 text-sm font-semibold hover:underline"
            >
              See all yayas
            </button>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-6">
            {top.map((y) => (
              <YayaCard key={y.id} yaya={y} />
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-[75rem] px-8 pb-20">
          <h2 className="text-[28px] leading-[34px] font-bold">
            How Yayago works
          </h2>
          <ol className="mt-6 grid grid-cols-3 gap-6">
            {STEPS.map((s) => (
              <li
                key={s.n}
                className="bg-card border-line rounded-3xl border p-6"
              >
                <span
                  className={`${s.tone} text-on-brand grid size-12 place-items-center rounded-2xl text-xl font-extrabold`}
                >
                  {s.n}
                </span>
                <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                <p className="text-ink-soft mt-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto max-w-[75rem] px-8 pb-20">
          <div className="bg-indigo flex items-center justify-between rounded-3xl px-12 py-12">
            <div>
              <h2 className="text-[28px] leading-[34px] font-bold text-[#eef0fa]">
                Ready when you are
              </h2>
              <p className="mt-2 text-[#b3b7d6]">
                Set up your family profile in about a minute.
              </p>
            </div>
            <Button onClick={() => onFinish("/onboarding")}>Get started</Button>
          </div>
        </section>
      </main>

      <footer className="border-line text-ink-soft border-t py-8 text-center text-sm">
        © 2027 Yayago · Cebu, Philippines
      </footer>
    </div>
  );
}
