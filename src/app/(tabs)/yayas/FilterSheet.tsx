"use client";

import { useState, type ReactNode } from "react";
import { Sheet } from "@/components/Sheet";
import { Button, Chip, Select } from "@/components/ui";
import type { YayaFilters } from "@/domain/filterYayas";
import {
  BOOKING_TYPE_LABEL,
  formatPeso,
  RATE_TYPE_LABEL,
  RATE_TYPE_NAME,
  TRUST_BADGE_LABEL,
} from "@/domain/labels";
import {
  BOOKING_TYPES,
  CEBU_AREAS,
  LANGUAGES,
  RATE_TYPES,
  SKILLS,
  TRUST_BADGES,
  WEEKDAYS,
  type CebuArea,
  type RateType,
} from "@/domain/types";

const PRICE_STEPS: Record<RateType, number[]> = {
  hourly: [150, 180, 200, 250],
  daily: [550, 600, 700, 900],
  monthly: [9000, 10000, 11000, 12000],
};

const EXPERIENCE_STEPS = [1, 3, 5, 10];

function toggle<T>(list: T[] | undefined, value: T): T[] {
  const current = list ?? [];
  return current.includes(value)
    ? current.filter((v) => v !== value)
    : [...current, value];
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-line border-b py-4 last:border-0">
      <legend className="mb-2.5 text-sm font-bold">{title}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

export function FilterSheet({
  open,
  initial,
  onClose,
  onApply,
}: {
  open: boolean;
  initial: YayaFilters;
  onClose: () => void;
  onApply: (filters: YayaFilters) => void;
}) {
  return (
    <Sheet open={open} title="Filters" onClose={onClose}>
      {/* Remount on open so the draft starts from the current filters. */}
      {open && <FilterForm initial={initial} onApply={onApply} />}
    </Sheet>
  );
}

function FilterForm({
  initial,
  onApply,
}: {
  initial: YayaFilters;
  onApply: (filters: YayaFilters) => void;
}) {
  const [f, setF] = useState<YayaFilters>(initial);
  const set = (patch: Partial<YayaFilters>) =>
    setF((prev) => ({ ...prev, ...patch }));

  return (
    <div>
      <Group title="Type of care">
        {BOOKING_TYPES.map((t) => (
          <Chip
            key={t}
            active={f.bookingType === t}
            onClick={() =>
              set({ bookingType: f.bookingType === t ? undefined : t })
            }
          >
            {BOOKING_TYPE_LABEL[t]}
          </Chip>
        ))}
      </Group>

      <Group title="Rate">
        {RATE_TYPES.map((t) => (
          <Chip
            key={t}
            active={f.rateType === t}
            onClick={() =>
              set({
                rateType: f.rateType === t ? undefined : t,
                maxRate: undefined,
              })
            }
          >
            {RATE_TYPE_NAME[t]}
          </Chip>
        ))}
        {f.rateType && (
          <div className="mt-1 flex w-full flex-wrap gap-2">
            {PRICE_STEPS[f.rateType].map((max) => (
              <Chip
                key={max}
                active={f.maxRate === max}
                onClick={() =>
                  set({ maxRate: f.maxRate === max ? undefined : max })
                }
              >
                Up to {formatPeso(max)}
                {RATE_TYPE_LABEL[f.rateType!]}
              </Chip>
            ))}
          </div>
        )}
      </Group>

      <fieldset className="border-line border-b py-4">
        <legend className="mb-2.5 text-sm font-bold">Area</legend>
        <Select
          value={f.area ?? ""}
          onChange={(e) =>
            set({ area: (e.target.value || undefined) as CebuArea | undefined })
          }
        >
          <option value="">All of Cebu</option>
          {CEBU_AREAS.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </Select>
      </fieldset>

      <Group title="Experience">
        {EXPERIENCE_STEPS.map((years) => (
          <Chip
            key={years}
            active={f.minExperience === years}
            onClick={() =>
              set({
                minExperience: f.minExperience === years ? undefined : years,
              })
            }
          >
            {years}+ yrs
          </Chip>
        ))}
      </Group>

      <Group title="Available on">
        {WEEKDAYS.map((d) => (
          <Chip
            key={d}
            active={f.days?.includes(d)}
            onClick={() => set({ days: toggle(f.days, d) })}
          >
            {d}
          </Chip>
        ))}
      </Group>

      <Group title="Speaks">
        {LANGUAGES.map((l) => (
          <Chip
            key={l}
            active={f.languages?.includes(l)}
            onClick={() => set({ languages: toggle(f.languages, l) })}
          >
            {l}
          </Chip>
        ))}
      </Group>

      <Group title="Trust checks">
        {TRUST_BADGES.map((b) => (
          <Chip
            key={b}
            active={f.badges?.includes(b)}
            onClick={() => set({ badges: toggle(f.badges, b) })}
          >
            {TRUST_BADGE_LABEL[b]}
          </Chip>
        ))}
      </Group>

      <Group title="Skills">
        {SKILLS.map((s) => (
          <Chip
            key={s}
            active={f.skills?.includes(s)}
            onClick={() => set({ skills: toggle(f.skills, s) })}
          >
            {s}
          </Chip>
        ))}
      </Group>

      <div className="border-line bg-surface sticky bottom-0 -mx-5 flex gap-3 border-t px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <Button variant="soft" className="flex-1" onClick={() => setF({})}>
          Clear
        </Button>
        <Button className="flex-[2]" onClick={() => onApply(f)}>
          Show yayas
        </Button>
      </div>
    </div>
  );
}
