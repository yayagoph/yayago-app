import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

type ButtonVariant = "primary" | "soft" | "ghost";

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-500 text-on-brand hover:bg-brand-600 active:bg-brand-700 disabled:bg-brand-300",
  soft: "bg-brand-100 text-brand-700 hover:bg-brand-200",
  ghost: "text-brand-600 hover:bg-brand-50",
};

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed";

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return (
    <button
      className={cx(buttonBase, buttonStyles[variant], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return (
    <Link
      className={cx(buttonBase, buttonStyles[variant], className)}
      {...props}
    />
  );
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cx("bg-card rounded-3xl p-4 shadow-sm", className)}
      {...props}
    />
  );
}

export function Chip({
  active,
  className,
  ...props
}: ComponentProps<"button"> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cx(
        "inline-flex shrink-0 items-center gap-1 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
        active
          ? "border-brand-500 bg-brand-500 text-on-brand"
          : "border-line bg-card text-ink-soft hover:border-brand-300",
        className,
      )}
      {...props}
    />
  );
}

export function Tag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "bg-mist text-ink-soft inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  // Hint and error sit outside the <label> so they don't become part of the input's name.
  return (
    <div>
      <label className="block">
        <span className="text-ink mb-1.5 block text-sm font-semibold">
          {label}
        </span>
        {children}
      </label>
      {hint && !error && <p className="text-ink-faint mt-1 text-xs">{hint}</p>}
      {error && (
        <p role="alert" className="text-heart mt-1 text-xs font-medium">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputClass =
  "w-full rounded-2xl border border-line bg-card px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200";

export function Input(props: ComponentProps<"input">) {
  return <input {...props} className={cx(inputClass, props.className)} />;
}

export function Textarea(props: ComponentProps<"textarea">) {
  return (
    <textarea
      rows={3}
      {...props}
      className={cx(inputClass, "resize-none", props.className)}
    />
  );
}

export function Select(props: ComponentProps<"select">) {
  return (
    <select
      {...props}
      className={cx(inputClass, "appearance-none", props.className)}
    />
  );
}

export function SectionTitle({
  children,
  action,
}: {
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-ink text-base font-bold">{children}</h2>
      {action}
    </div>
  );
}
