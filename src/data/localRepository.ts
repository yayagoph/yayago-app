import type { BookingRequest, FamilyProfile } from "@/domain/types";
import type { YayagoRepository } from "./repository";
import { findYaya, SAMPLE_YAYAS } from "./sampleYayas";

const KEYS = {
  profile: "yayago.familyProfile",
  welcome: "yayago.welcomeSeen",
  favorites: "yayago.favorites",
  bookings: "yayago.bookings",
} as const;

const listeners = new Set<() => void>();
// Parsed values cached by raw string so repeated reads return the same reference
// (required by useSyncExternalStore).
const cache = new Map<string, { raw: string | null; value: unknown }>();

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const raw = window.localStorage.getItem(key);
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value: T = fallback;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = fallback;
    }
  }
  cache.set(key, { raw, value });
  return value;
}

function write(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
  emit();
}

function emit() {
  listeners.forEach((l) => l());
}

const EMPTY: never[] = [];

export const localRepository: YayagoRepository = {
  listYayas: () => SAMPLE_YAYAS,
  getYaya: findYaya,

  getFamilyProfile: () => read<FamilyProfile | null>(KEYS.profile, null),
  saveFamilyProfile: (profile) => write(KEYS.profile, profile),

  hasSeenWelcome: () => read<boolean>(KEYS.welcome, false),
  markWelcomeSeen: () => write(KEYS.welcome, true),

  getFavoriteIds: () => read<string[]>(KEYS.favorites, EMPTY),
  toggleFavorite(yayaId) {
    const current = this.getFavoriteIds();
    write(
      KEYS.favorites,
      current.includes(yayaId)
        ? current.filter((id) => id !== yayaId)
        : [...current, yayaId],
    );
  },

  getBookings: () => read<BookingRequest[]>(KEYS.bookings, EMPTY),
  addBooking(booking) {
    write(KEYS.bookings, [booking, ...this.getBookings()]);
  },
  setBookingStatus(id, status) {
    write(
      KEYS.bookings,
      this.getBookings().map((b) => (b.id === id ? { ...b, status } : b)),
    );
  },

  reset() {
    Object.values(KEYS).forEach((k) => window.localStorage.removeItem(k));
    emit();
  },

  subscribe(listener) {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key.startsWith("yayago.")) listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
};
