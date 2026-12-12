"use client";

import { Moon, Sun } from "lucide-react";
import { setThemePref } from "@/lib/theme";
import { cx } from "./ui";

/**
 * One-tap light/dark switch. Pins the opposite of what is showing now;
 * "System" stays available in Profile → Appearance.
 * Icons swap via the `dark:` variant, so server and client markup match.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const isDark =
      root.dataset.theme === "dark" ||
      (!root.dataset.theme &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    setThemePref(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Switch between light and dark mode"
      className={cx(
        "border-line bg-card text-ink hover:bg-brand-50 focus-visible:outline-brand-600 grid size-12 shrink-0 place-items-center rounded-full border focus-visible:outline-2 focus-visible:outline-offset-2",
        className,
      )}
    >
      <Moon className="size-5 dark:hidden" aria-hidden />
      <Sun className="hidden size-5 dark:block" aria-hidden />
    </button>
  );
}
