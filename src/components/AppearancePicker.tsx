"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import {
  setThemePref,
  THEME_PREFS,
  useThemePref,
  type ThemePref,
} from "@/lib/theme";
import { Card, Chip, SectionTitle } from "./ui";

const OPTIONS: Record<ThemePref, { label: string; Icon: typeof Sun }> = {
  system: { label: "System", Icon: Monitor },
  light: { label: "Light", Icon: Sun },
  dark: { label: "Dark", Icon: Moon },
};

export function AppearancePicker() {
  const pref = useThemePref();
  return (
    <Card>
      <SectionTitle>Appearance</SectionTitle>
      <div role="group" aria-label="Appearance" className="flex gap-2">
        {THEME_PREFS.map((p) => {
          const { label, Icon } = OPTIONS[p];
          return (
            <Chip
              key={p}
              active={pref === p}
              onClick={() => setThemePref(p)}
              className="flex-1 justify-center"
            >
              <Icon className="size-3.5" aria-hidden /> {label}
            </Chip>
          );
        })}
      </div>
      <p className="text-ink-faint mt-2 text-xs">
        System follows your phone&apos;s light or dark setting.
      </p>
    </Card>
  );
}
