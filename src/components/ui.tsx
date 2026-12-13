import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

type ButtonVariant = "primary" | "secondary" | "soft" | "ghost";

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-500 text-on-brand hover:bg-brand-hover disabled:opacity-50",
  secondary: "border border-control bg-card text-ink hover:bg-brand-50",
  soft: "bg-brand-100 text-brand-700 hover:bg-brand-200",
  ghost: "text-brand-600 hover:bg-brand-50",
};

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed";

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
      className={cx("bg-card border-line rounded-3xl border p-4", className)}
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
        "focus-visible:outline-brand-600 inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
        active
          ? "border-brand-500 bg-brand-500 text-on-brand"
          : "border-line bg-card text-ink hover:border-brand-300",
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
        "bg-mist text-ink-soft inline-flex items-center rounded-lg px-2 py-1 text-xs font-semibold",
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
        <span className="text-ink mb-1 block text-sm font-semibold">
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
  "w-full min-h-12 rounded-2xl border border-control bg-card px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:outline-2 focus:outline-offset-2 focus:outline-brand-600 aria-[invalid=true]:border-2 aria-[invalid=true]:border-heart";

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
      <h2 className="text-ink text-xl font-bold">{children}</h2>
      {action}
    </div>
  );
}
