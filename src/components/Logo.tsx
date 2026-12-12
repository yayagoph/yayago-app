import { cx } from "./ui";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <rect width="64" height="64" rx="18" fill="#04607e" />
      <circle cx="25" cy="24" r="8" fill="#fff" />
      <circle cx="42" cy="32" r="5.5" fill="#f6d9a8" />
      <path
        d="M12 52c1-10 6-17 13-17s12 4 14 9c2-3 5-5 9-5 5 0 8 5 8 13z"
        fill="#fff"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-2", className)}>
      <LogoMark className="size-8" />
      <span className="text-brand-700 text-lg font-extrabold tracking-tight">
        Yayago
      </span>
    </span>
  );
}
