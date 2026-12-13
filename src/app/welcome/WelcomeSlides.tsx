"use client";

import {
  Baby,
  CalendarCheck,
  CreditCard,
  HeartHandshake,
  MessageCircle,
  Phone,
  Search,
  SlidersHorizontal,
  Star,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { Button, cx } from "@/components/ui";
import { repository } from "@/data/hooks";
import { WebLanding } from "./WebLanding";

interface Slide {
  title: string;
  subtitle: string;
  items: { icon: LucideIcon; title: string; body: string }[];
}

const SLIDES: Slide[] = [
  {
    title: "Welcome 👋",
    subtitle: "Create your family profile",
    items: [
      { icon: Baby, title: "Child Profile", body: "Name, age, allergies" },
      {
        icon: Phone,
        title: "Emergency Contact",
        body: "Trusted family contact",
      },
      {
        icon: HeartHandshake,
        title: "Preferences",
        body: "Care schedule and notes",
      },
    ],
  },
  {
    title: "Find Yayas",
    subtitle: "Trusted childcare near you in Cebu",
    items: [
      {
        icon: Search,
        title: "Search Nearby",
        body: "Area, skills, availability",
      },
      { icon: Star, title: "Top Rated", body: "Verified and reviewed yayas" },
      {
        icon: SlidersHorizontal,
        title: "Filters",
        body: "NBI clearance, rates, language",
      },
    ],
  },
  {
    title: "Book & Chat",
    subtitle: "Simple and secure care",
    items: [
      {
        icon: CalendarCheck,
        title: "Booking",
        body: "One-time, stay-out or stay-in",
      },
      { icon: MessageCircle, title: "Chat", body: "Message your yaya" },
      {
        icon: CreditCard,
        title: "Payments",
        body: "Secure in-app checkout (soon)",
      },
    ],
  },
];

export function WelcomeSlides() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  const finish = (href: string) => {
    repository.markWelcomeSeen();
    router.replace(href);
  };

  return (
    <>
      <WebLanding onFinish={finish} />
      <main className="flex min-h-dvh flex-col px-6 pt-8 pb-10 lg:hidden">
        <div className="flex items-center justify-between">
          <Logo />
          {!isLast && (
            <button
              type="button"
              onClick={() => finish("/")}
              className="text-ink-soft hover:text-ink text-sm font-semibold"
            >
              Skip
            </button>
          )}
        </div>

        <section
          key={index}
          aria-live="polite"
          className="mt-12 flex-1 animate-[fade_.3s_ease-out]"
        >
          <h1 className="text-ink text-3xl font-extrabold">{slide.title}</h1>
          <p className="text-ink-soft mt-2 text-lg">{slide.subtitle}</p>
          <ul className="mt-8 space-y-4">
            {slide.items.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="bg-mist flex items-center gap-4 rounded-3xl p-5"
              >
                <span className="bg-card text-brand-600 grid size-11 shrink-0 place-items-center rounded-2xl">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="text-ink block font-semibold">{title}</span>
                  <span className="text-ink-soft block text-sm">{body}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mb-6 flex justify-center gap-2" aria-hidden>
          {SLIDES.map((_, i) => (
            <span
              key={i}
              className={cx(
                "h-2 rounded-full transition-all",
                i === index ? "bg-brand-500 w-6" : "bg-line w-2",
              )}
            />
          ))}
        </div>

        {isLast ? (
          <div className="space-y-3">
            <Button className="w-full" onClick={() => finish("/onboarding")}>
              Set up family profile
            </Button>
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => finish("/")}
            >
              Skip, browse yayas first
            </Button>
          </div>
        ) : (
          <Button className="w-full" onClick={() => setIndex(index + 1)}>
            Continue
          </Button>
        )}
      </main>
    </>
  );
}
