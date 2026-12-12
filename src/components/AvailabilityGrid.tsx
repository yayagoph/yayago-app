import { Check, X } from "lucide-react";
import { WEEKDAYS, type Weekday } from "@/domain/types";
import { cx } from "./ui";

export function AvailabilityGrid({
  days,
  hours,
}: {
  days: Weekday[];
  hours: string;
}) {
  return (
    <div>
      <ul className="grid grid-cols-7 gap-1.5">
        {WEEKDAYS.map((d) => {
          const available = days.includes(d);
          return (
            <li key={d} className="flex flex-col items-center gap-1.5">
              <span className="text-ink-soft text-[11px] font-semibold">
                {d}
              </span>
              <span
                className={cx(
                  "grid size-8 place-items-center rounded-xl",
                  available
                    ? "bg-brand-100 text-brand-600"
                    : "bg-heart/10 text-heart",
                )}
              >
                {available ? (
                  <Check className="size-4" aria-label="Available" />
                ) : (
                  <X className="size-4" aria-label="Not available" />
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="text-ink mt-3 text-sm font-bold">{hours}</p>
    </div>
  );
}
