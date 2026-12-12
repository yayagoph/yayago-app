import { cx } from "./ui";

/**
 * The Yaya Go logo (mark + wordmark). Two files because the wordmark ink flips
 * in dark mode; `dark:` follows the pinned or system theme.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, no resizing needed */}
      <img
        src="/brand/yayago-light.svg"
        alt="Yaya Go"
        width={46}
        height={44}
        className="h-11 w-auto dark:hidden"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/yayago-dark.svg"
        alt="Yaya Go"
        width={46}
        height={44}
        className="hidden h-11 w-auto dark:block"
      />
    </span>
  );
}
