"use client";

import {
  CalendarDays,
  Home,
  MessageCircle,
  Search,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { cx } from "./ui";

const TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/yayas", label: "Search", icon: Search },
  { href: "/bookings", label: "Bookings", icon: CalendarDays },
  { href: "/messages", label: "Messages", icon: MessageCircle },
  { href: "/profile", label: "Profile", icon: UserRound },
] as const;

function useActive() {
  const pathname = usePathname();
  return (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Phones and tablets: bottom nav with an Aqua Splash pill on the current tab. */
export function TabBar() {
  const isActive = useActive();
  return (
    <nav
      aria-label="Main"
      className="border-line bg-card fixed inset-x-0 bottom-0 z-30 border-t pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="frame grid grid-cols-5">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = isActive(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "flex min-h-[72px] flex-col items-center justify-center gap-1 text-xs",
                  active ? "text-ink font-bold" : "text-ink-soft font-medium",
                )}
              >
                <span
                  className={cx(
                    "grid h-8 w-14 place-items-center rounded-full",
                    active && "bg-brand-500 text-on-brand",
                  )}
                >
                  <Icon className="size-[22px]" aria-hidden />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Desktop (>=1024px): top header instead of the bottom nav. */
export function TopNav() {
  const isActive = useActive();
  return (
    <header className="border-line bg-card sticky top-0 z-30 hidden border-b lg:block">
      <div className="frame-wide flex h-[72px] items-center gap-6 px-8">
        <Link href="/" aria-label="Yaya Go home">
          <Logo className="[&_img]:h-12" />
        </Link>
        <nav aria-label="Main" className="flex flex-1 gap-2">
          {TABS.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "rounded-full px-4 py-2 text-sm font-semibold",
                  active
                    ? "bg-brand-500 text-on-brand"
                    : "text-ink-soft hover:text-ink",
                )}
              >
                {label === "Search" ? "Find a yaya" : label}
              </Link>
            );
          })}
        </nav>
        <ThemeToggle className="size-11" />
      </div>
    </header>
  );
}
