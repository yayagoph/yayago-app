"use client";

import { useSyncExternalStore } from "react";

/** Local calendar date as yyyy-mm-dd. */
export function localISODate(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const noopSubscribe = () => () => {};

/** Today's date, read on the client only (empty string while prerendering). */
export function useToday(): string {
  return useSyncExternalStore(
    noopSubscribe,
    () => localISODate(),
    () => "",
  );
}

function greetingForHour(hour: number): string {
  if (hour < 12) return "Magandang umaga";
  if (hour < 18) return "Magandang hapon";
  return "Magandang gabi";
}

/** Filipino time-of-day greeting, read on the client only ("Magandang araw" while prerendering). */
export function useGreeting(): string {
  return useSyncExternalStore(
    noopSubscribe,
    () => greetingForHour(new Date().getHours()),
    () => "Magandang araw",
  );
}
